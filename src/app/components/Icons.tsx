import type { SVGProps } from 'react';

const Icon = ({ children, ...props }: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const Arrow = () => <Icon><path d="M7 17 17 7M9 7h8v8" /></Icon>;
export const Down = () => <Icon><path d="M12 4v12m-5-5 5 5 5-5M5 20h14" /></Icon>;
export const Go = () => <Icon><path d="M12 4v15m-6-6 6 6 6-6" /></Icon>;
export const Check = () => <Icon><path d="m5 12.5 4.5 4.5L19 7.5" /></Icon>;
export const Cross = () => <Icon><path d="M6 6l12 12M18 6 6 18" /></Icon>;
export const Heart = () => <Icon><path d="M12 20S4 15.2 4 9.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.400C20 15.2 12 20 12 20Z" fill="currentColor" stroke="none" /></Icon>;
export const Copy = () => <Icon><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" /></Icon>;
export const Moon = () => <Icon><path d="M20 14.500A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.500Z" /></Icon>;
export const Sun = () => <Icon><circle cx="12" cy="12" r="4" /><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.400M18.4 5.6 17 7M7 17l-1.4 1.4" /></Icon>;
export const Replay = () => <Icon><path d="M4 12a8 8 0 1 0 2.6-5.900M4 4v4.500h4.5" /></Icon>;
