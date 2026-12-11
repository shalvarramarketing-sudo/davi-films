const I = ({ d, size = 20, fill = 'none', sw = 1.8, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
)
export const Play = (p) => <I {...p} fill="currentColor" sw={0} d="M7 4.5v15l13-7.5z" />
export const Pause = (p) => <I {...p} fill="currentColor" sw={0} d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" />
export const Close = (p) => <I {...p} d="M5 5l14 14M19 5L5 19" />
export const Prev = (p) => <I {...p} d="M15 5l-7 7 7 7" />
export const Next = (p) => <I {...p} d="M9 5l7 7-7 7" />
export const Expand = (p) => <I {...p} d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
export const Shrink = (p) => <I {...p} d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
export const Volume = (p) => <I {...p} d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
export const Muted = (p) => <I {...p} d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5" />
export const Share = (p) => <I {...p} d="M12 15V3.5M7.5 8L12 3.5 16.5 8M5 12.5V20h14v-7.5" />
export const Menu = (p) => <I {...p} d="M4 8h16M4 16h16" />
export const Plus = (p) => <I {...p} d="M12 5v14M5 12h14" />
export const Minus = (p) => <I {...p} d="M5 12h14" />
export const Arrow = (p) => <I {...p} d="M5 12h14M13 6l6 6-6 6" />
export const Instagram = (p) => (
  <I {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></I>
)
export const Send = (p) => <I {...p} d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z" />
