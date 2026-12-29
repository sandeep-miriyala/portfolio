import { useId } from "react";

// "SM" monogram in the YuktAI style: white letters on a deep indigo → violet tile.
// Exported so other components (the hero's large background mark) can reuse the same letterform
// without duplicating the path data.
export const SM_PATH = "M18.37 42.06Q16.84 42.06 15.46 41.88Q14.07 41.69 12.9 41.38Q11.73 41.07 10.83 40.76L10.29 35.6Q11.76 36.21 13.81 36.75Q15.85 37.28 18.07 37.28Q19.99 37.28 20.74 36.97Q21.48 36.66 21.48 35.91V35.85Q21.48 35.34 21.12 35.04Q20.76 34.74 19.89 34.5Q19.02 34.26 17.52 33.96Q15.06 33.47 13.4 32.78Q11.74 32.09 10.92 30.92Q10.09 29.75 10.09 27.83V27.66Q10.09 24.81 12.19 23.37Q14.28 21.93 18.36 21.93Q20.83 21.93 22.64 22.32Q24.45 22.7 25.78 23.25L26.35 28.01Q24.81 27.36 22.96 26.97Q21.12 26.58 19.14 26.58Q17.82 26.58 17.12 26.73Q16.42 26.87 16.18 27.15Q15.93 27.42 15.93 27.81V27.84Q15.93 28.28 16.23 28.58Q16.53 28.88 17.39 29.16Q18.25 29.43 19.9 29.76Q22.32 30.21 23.98 30.84Q25.65 31.47 26.5 32.59Q27.34 33.71 27.34 35.67V35.87Q27.34 39.03 25.15 40.55Q22.95 42.06 18.37 42.06Z M29.79 41.58 30.57 22.41H38.49L41.71 33.26H41.98L45.24 22.41H53.13L53.91 41.58H48.33L48.15 35.25L47.98 28.59H47.71L44.46 39.3H39.25L35.97 28.59H35.68L35.53 35.27L35.38 41.58Z";
const SM = SM_PATH;

export default function Logo({ size = 38, label }: { size?: number; label?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="logo"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <defs>
        <linearGradient id={`sm${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15162B" />
          <stop offset="1" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#sm${id})`} />
      <path d={SM} fill="#fff" />
    </svg>
  );
}
