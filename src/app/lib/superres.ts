import { loadPixels } from './image';

/**
 * Rendu WebGL2 d'une image Sentinel-2 à résolution variable.
 *
 * Les textures font 9,375 m par pixel, donc un bloc de 32 px couvre 300 m
 * (la résolution de Sentinel-3). Chaque niveau de mipmap est la moyenne exacte
 * de blocs de 2, 4, 8, 16 puis 32 px : il suffit de lire le bon niveau pour
 * afficher la scène à 300, 150, 75, 37, 19 ou 10 m.
 */
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D ir, rgb;
uniform vec2 view, size, origin;  // toile (px), image (px), décalage (px image)
uniform float scale;              // px image par px de toile
uniform float front, band;        // position des deux fronts, en largeurs de toile
out vec4 color;

const vec2 AXE = vec2(.970, .242); // inclinaison d'une orbite descendante

float hash(vec2 c){ return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }
float dist(vec2 c){ return dot((c - origin) / (scale * view.x), AXE); }

void main(){
  vec2 p = origin + vec2(gl_FragCoord.x, view.y - gl_FragCoord.y) * scale;
  p = clamp(p, vec2(0.), size - 1.);
  int niveau = 5;
  float bord = 0.;
  for (int l = 5; l >= 1; l--) {
    float t = exp2(float(l));
    vec2 c = floor(p / t);
    float d = front - dist((c + .5) * t) - float(5 - l) * .032 - hash(c + float(l) * 17.) * .05;
    if (d < 0.) { bord = smoothstep(-.03, 0., d) * step(2.5, float(l)) * step(float(l), 4.5); break; }
    niveau = l - 1;
  }
  vec2 b = floor(p / 32.);
  bool naturel = band - dist((b + .5) * 32.) - hash(b) * .08 > 0.;
  vec3 a;
  if (niveau == 0) {
    float lod = max(0., log2(scale));
    vec2 uv = p / size;
    a = naturel ? textureLod(rgb, uv, lod).rgb : textureLod(ir, uv, lod).rgb;
  } else {
    ivec2 cell = min(ivec2(p) >> niveau, textureSize(ir, niveau) - 1);
    a = naturel ? texelFetch(rgb, cell, niveau).rgb : texelFetch(ir, cell, niveau).rgb;
    a *= 1. + bord * .28;
  }
  color = vec4(a, 1.);
}`;

export interface SuperRes {
  /** 0 = tout à 300 m, 1 = tout à 10 m */
  setFront(value: number, instant?: boolean): void;
  setNatural(on: boolean): Promise<void>;
  /** Convertit une position dans la toile (0..1) en valeur de front */
  frontAt(x: number, y: number): number;
  destroy(): void;
}

// Le front doit dépasser les bords de l'image pour que 0 et 1 soient des états complets.
const MARGE = 0.24;

export async function createSuperRes(
  canvas: HTMLCanvasElement,
  sources: { ir: string; rgb: string },
  /** Cadrage, comme background-position : part de l'image qui déborde, en x et en y */
  focus: (width: number, height: number) => { x: number; y: number },
  calm: boolean,
): Promise<SuperRes> {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) throw new Error('WebGL2 indisponible');

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(
    ['ir', 'rgb', 'view', 'size', 'origin', 'scale', 'front', 'band'].map((n) => [n, gl.getUniformLocation(program, n)]),
  );

  const upload = (unit: number, image: ImageBitmap) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };

  const ir = await loadPixels(sources.ir);
  upload(0, ir);
  upload(1, ir);
  const size = { x: ir.width, y: ir.height };
  gl.uniform1i(u.ir, 0);
  gl.uniform1i(u.rgb, 1);
  gl.uniform2f(u.size, size.x, size.y);

  const now = { front: 0, band: 0 };
  const goal = { front: 0, band: 0 };
  let raf = 0;
  let last = 0;
  let ratio = 1;
  let dead = false;
  let rgbLoaded: Promise<void> | null = null;

  const toFront = (v: number) => v * (0.97 + 0.242 * ratio + MARGE);
  const draw = () => {
    gl.uniform1f(u.front, toFront(now.front));
    gl.uniform1f(u.band, toFront(now.band));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (time: number) => {
    const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
    last = time;
    let moving = false;
    for (const key of ['front', 'band'] as const) {
      const gap = goal[key] - now[key];
      if (Math.abs(gap) < 0.0008) now[key] = goal[key];
      else {
        // Rapproche en douceur, avec une vitesse plafonnée pour laisser voir le balayage.
        const step = gap * (1 - Math.exp(-dt * 7));
        now[key] += Math.sign(step) * Math.min(Math.abs(step), dt * 0.85);
        moving = true;
      }
    }
    draw();
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (calm) {
      Object.assign(now, goal);
      draw();
    } else if (!raf && !dead) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(box.width * dpr);
    canvas.height = Math.round(box.height * dpr);
    ratio = canvas.height / canvas.width;
    const scale = Math.min(size.x / canvas.width, size.y / canvas.height);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.view, canvas.width, canvas.height);
    gl.uniform1f(u.scale, scale);
    const { x, y } = focus(box.width, box.height);
    gl.uniform2f(u.origin, (size.x - canvas.width * scale) * x, (size.y - canvas.height * scale) * y);
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    setFront(value, instant) {
      goal.front = value;
      if (instant) now.front = value;
      wake();
    },
    async setNatural(on) {
      if (on) {
        rgbLoaded ??= loadPixels(sources.rgb).then((image) => upload(1, image));
        await rgbLoaded;
      }
      if (dead) return;
      goal.band = on ? 1 : 0;
      wake();
    },
    frontAt: (x, y) => Math.min(1, Math.max(0, (x * 0.97 + y * 0.242 * ratio + 0.1) / (0.97 + 0.242 * ratio + MARGE))),
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
    },
  };
}
