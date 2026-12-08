import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function HeartIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z"
      />
    </svg>
  );
}

export function HeartOutline(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...props}>
      <path d="M12 20s-7-4.3-8.9-8.6C1.7 8.3 3.6 5 6.8 5c1.9 0 3.3 1.1 4 2.4.2.4.8.4 1 0 .7-1.3 2.1-2.4 4-2.4 3.2 0 5.1 3.3 3.7 6.4C17.6 15.7 12 20 12 20z" />
    </svg>
  );
}

export function LeafIcon(props: P) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M6 34C6 16 18 6 36 4c-1 18-12 30-30 30z" />
      <path d="M8 32C16 22 24 15 32 9" stroke="#fff" strokeOpacity=".45" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Sparks({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 40 30" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" {...props}>
      <path d="M20 3v8M7 9l5 6M33 9l-5 6" />
    </svg>
  );
}

export function ChefHat(props: P) {
  return (
    <svg viewBox="0 0 64 52" aria-hidden="true" {...props}>
      <path
        fill="#fff"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
        d="M16 36v10h32V36c6-1 11-6 11-12 0-7-6-12-13-11C44 7 38 3 32 3s-12 4-14 10C11 12 5 17 5 24c0 6 5 11 11 12z"
      />
      <path d="M16 38h32" stroke="currentColor" strokeWidth="3" />
      <path d="M26 46V36M38 46V36" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-2.2c1.8 1 3.9 1.5 6 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26 16 26zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"
      />
    </svg>
  );
}

export function CartIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 8h14l-1.4 10.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8L5 8z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      <path d="M10.2 13.3c0-1 1.8-1.4 1.8 0 0-1.4 1.8-1 1.8 0 0 1.2-1.8 2.3-1.8 2.3s-1.8-1.1-1.8-2.3z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Ribbon/category icons */
export function RollIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" {...props}>
      <rect x="4" y="11" width="24" height="10" rx="5" transform="rotate(-18 16 16)" />
      <path d="M10 13l2 6M15 11.5l2 6M20 10l2 6" />
    </svg>
  );
}
export function CutletIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} {...props}>
      <circle cx="16" cy="16" r="10" />
      <circle cx="12" cy="13" r="1.2" fill="currentColor" />
      <circle cx="19" cy="12" r="1.2" fill="currentColor" />
      <circle cx="17" cy="19" r="1.2" fill="currentColor" />
      <circle cx="11" cy="19" r="1.2" fill="currentColor" />
    </svg>
  );
}
export function FlowerIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <ellipse key={r} cx="16" cy="8.5" rx="4" ry="6" transform={`rotate(${r} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="3" />
    </svg>
  );
}
export function CupcakeIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" {...props}>
      <path d="M8 17h16l-2.5 10h-11L8 17z" />
      <path d="M7 17c-1-4 2-7 5-6 1-4 7-4 8 0 3-1 6 2 5 6" />
      <path d="M13 21v4M16 21v4M19 21v4" strokeLinecap="round" />
    </svg>
  );
}
export function CakeIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" {...props}>
      <path d="M5 16h22v11H5z" />
      <path d="M5 20c2.5 2 5 2 7.3 0s4.9-2 7.4 0 5 2 7.3 0" />
      <path d="M16 16v-4M16 9c-1.2-1.3 0-3 0-3s1.2 1.7 0 3z" strokeLinecap="round" />
    </svg>
  );
}
export function GiftIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" {...props}>
      <path d="M5 12h22v5H5zM7 17h18v10H7zM16 12v15" />
      <path d="M16 12c-2-4-7-5-7-2s5 2 7 2zm0 0c2-4 7-5 7-2s-5 2-7 2z" />
    </svg>
  );
}
export function PuddingIcon(props: P) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" {...props}>
      <path d="M9 12h14l3 12H6z" />
      <path d="M9 12c1 3 3 1 4 3s3-1 4 1 3-2 4 0 2-1 2-4" />
      <path d="M4 26h24" strokeLinecap="round" />
    </svg>
  );
}
export function WhiskIcon(props: P) {
  return (
    <svg viewBox="0 0 32 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" {...props}>
      <path d="M16 46V28" strokeWidth={4} />
      <path d="M16 28C6 22 6 4 16 2c10 2 10 20 0 26z" />
      <path d="M16 28C11 20 11 6 16 2M16 28c5-8 5-22 0-26" />
    </svg>
  );
}
