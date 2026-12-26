/**
 * Décomposition de Tucker (HOSVD) d'une image n × n × 3 :
 *   X ≈ G ×₁ U ×₂ V ×₃ W
 * U, V, W : vecteurs propres des matrices de Gram de chaque mode ; G : le cœur.
 */
export interface Tucker {
  n: number;
  x: Float32Array;
  u: Float32Array; // n × n, un facteur par colonne
  v: Float32Array;
  w: Float32Array; // 3 × 3
  g: Float32Array; // n × n × 3
  order: Uint32Array; // indices du cœur, du plus grand au plus petit en valeur absolue
  norm: number;
}

/** Valeurs propres d'une matrice symétrique, méthode de Jacobi cyclique. Colonnes triées. */
function eigen(a: Float64Array, n: number): Float32Array {
  const q = new Float64Array(n * n);
  for (let i = 0; i < n; i++) q[i * n + i] = 1;
  let trace = 0;
  for (let i = 0; i < n; i++) trace += a[i * n + i];
  for (let sweep = 0; sweep < 12; sweep++) {
    let off = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += a[i * n + j] ** 2;
    if (Math.sqrt(off) < trace * 1e-7) break;
    for (let i = 0; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        const aij = a[i * n + j];
        if (Math.abs(aij) < trace * 1e-10) continue;
        const theta = (a[j * n + j] - a[i * n + i]) / (2 * aij);
        const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const x = a[k * n + i];
          const y = a[k * n + j];
          a[k * n + i] = c * x - s * y;
          a[k * n + j] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const x = a[i * n + k];
          const y = a[j * n + k];
          a[i * n + k] = c * x - s * y;
          a[j * n + k] = s * x + c * y;
          // q est stockée transposée : une ligne par vecteur propre, plus rapide à parcourir
          const e = q[i * n + k];
          const f = q[j * n + k];
          q[i * n + k] = c * e - s * f;
          q[j * n + k] = s * e + c * f;
        }
      }
    }
  }
  const rank = Array.from({ length: n }, (_, i) => i).sort((i, j) => a[j * n + j] - a[i * n + i]);
  const out = new Float32Array(n * n);
  rank.forEach((from, to) => {
    for (let k = 0; k < n; k++) out[k * n + to] = q[from * n + k];
  });
  return out;
}

export function decompose(x: Float32Array, n: number): Tucker {
  const gu = new Float64Array(n * n);
  const gv = new Float64Array(n * n);
  const gw = new Float64Array(9);
  for (let i = 0; i < n; i++)
    for (let j = i; j < n; j++) {
      let a = 0;
      let b = 0;
      for (let k = 0; k < n; k++)
        for (let c = 0; c < 3; c++) {
          a += x[(i * n + k) * 3 + c] * x[(j * n + k) * 3 + c];
          b += x[(k * n + i) * 3 + c] * x[(k * n + j) * 3 + c];
        }
      gu[i * n + j] = gu[j * n + i] = a;
      gv[i * n + j] = gv[j * n + i] = b;
    }
  let norm = 0;
  for (let i = 0; i < n * n; i++)
    for (let a = 0; a < 3; a++) {
      norm += x[i * 3 + a] ** 2;
      for (let b = 0; b < 3; b++) gw[a * 3 + b] += x[i * 3 + a] * x[i * 3 + b];
    }
  const u = eigen(gu, n);
  const v = eigen(gv, n);
  const w = eigen(gw, 3);

  // G = X ×₁ Uᵀ ×₂ Vᵀ ×₃ Wᵀ
  const t1 = new Float32Array(n * n * 3);
  for (let i = 0; i < n; i++)
    for (let r = 0; r < n; r++) {
      const f = u[i * n + r];
      for (let k = 0; k < n * 3; k++) t1[r * n * 3 + k] += f * x[i * n * 3 + k];
    }
  const t2 = new Float32Array(n * n * 3);
  for (let r = 0; r < n; r++)
    for (let j = 0; j < n; j++)
      for (let s = 0; s < n; s++) {
        const f = v[j * n + s];
        for (let c = 0; c < 3; c++) t2[(r * n + s) * 3 + c] += f * t1[(r * n + j) * 3 + c];
      }
  const g = new Float32Array(n * n * 3);
  for (let i = 0; i < n * n; i++)
    for (let c = 0; c < 3; c++)
      for (let d = 0; d < 3; d++) g[i * 3 + d] += t2[i * 3 + c] * w[c * 3 + d];

  const size = Float32Array.from(g, Math.abs);
  const order = Uint32Array.from({ length: g.length }, (_, i) => i).sort((a, b) => size[b] - size[a]);
  return { n, x, u, v, w, g, order, norm: Math.sqrt(norm) };
}

/** Reconstruit l'image au rang (r, r, 3) en gardant une part des coefficients du cœur. */
export function rebuild(t: Tucker, r: number, keep: number) {
  const { n, u, v, w, g, order, x } = t;
  const core = new Float32Array(r * r * 3);
  const target = Math.max(1, Math.round(r * r * 3 * keep));
  let kept = 0;
  for (let k = 0; k < order.length && kept < target; k++) {
    const id = order[k];
    const c = id % 3;
    const cell = (id - c) / 3;
    const col = cell % n;
    const row = (cell - col) / n;
    if (row < r && col < r) {
      core[(row * r + col) * 3 + c] = g[id];
      kept++;
    }
  }
  // Cœur ×₃ W, puis ×₂ V, puis ×₁ U
  const a = new Float32Array(r * r * 3);
  for (let i = 0; i < r * r; i++)
    for (let c = 0; c < 3; c++) a[i * 3 + c] = core[i * 3] * w[c * 3] + core[i * 3 + 1] * w[c * 3 + 1] + core[i * 3 + 2] * w[c * 3 + 2];
  const b = new Float32Array(r * n * 3);
  for (let row = 0; row < r; row++)
    for (let j = 0; j < n; j++) {
      let s0 = 0, s1 = 0, s2 = 0;
      for (let s = 0; s < r; s++) {
        const f = v[j * n + s];
        const o = (row * r + s) * 3;
        s0 += f * a[o]; s1 += f * a[o + 1]; s2 += f * a[o + 2];
      }
      const o = (row * n + j) * 3;
      b[o] = s0; b[o + 1] = s1; b[o + 2] = s2;
    }
  const out = new Float32Array(n * n * 3);
  for (let i = 0; i < n; i++)
    for (let row = 0; row < r; row++) {
      const f = u[i * n + row];
      const from = row * n * 3;
      const to = i * n * 3;
      for (let k = 0; k < n * 3; k++) out[to + k] += f * b[from + k];
    }
  let err = 0;
  for (let k = 0; k < out.length; k++) err += (out[k] - x[k]) ** 2;
  return { image: out, core, kept, error: Math.sqrt(err) / t.norm, weight: (2 * n * r + 9 + kept) / (n * n * 3) };
}
