import { useEffect, useRef } from 'react';
import { asset } from '../data';
import { calmMotion, useSeen } from '../lib/hooks';

const STEPS = [20, 40, 80, 160, 320, 640];

/** Vue Sentinel-2 d'un lieu, qui gagne en résolution quand elle entre à l'écran. */
export function Tile({ name, label }: { name: string; label: string }) {
  const [ref, seen] = useSeen<HTMLCanvasElement>();
  const image = useRef<HTMLImageElement>();

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext('2d')!;
    const small = document.createElement('canvas');
    const paint = (step: number) => {
      const size = STEPS[step];
      small.width = small.height = size;
      small.getContext('2d')!.drawImage(image.current!, 0, 0, size, size);
      context.imageSmoothingEnabled = false;
      context.drawImage(small, 0, 0, 640, 640);
    };
    let timer = 0;
    const play = (step: number) => {
      paint(step);
      if (step < STEPS.length - 1) timer = window.setTimeout(play, 170, step + 1);
    };
    const start = () => (!seen ? paint(1) : calmMotion() ? paint(STEPS.length - 1) : play(1));
    if (image.current?.complete) start();
    else {
      const loading = (image.current = new Image());
      loading.onload = start;
      loading.src = asset(`sat/${name}.webp`);
    }
    return () => {
      clearTimeout(timer);
      if (image.current) image.current.onload = null;
      if (!image.current?.complete) image.current = undefined;
    };
  }, [name, ref, seen]);

  return <canvas ref={ref} width={640} height={640} role="img" aria-label={label} />;
}
