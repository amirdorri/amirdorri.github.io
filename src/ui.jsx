import React from 'react'

// ---- tiny inline UI icons (stroke style) ----
const S = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const UI = {
  menu: (
    <svg viewBox="0 0 24 24" width="22" height="22" {...S}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" width="22" height="22" {...S}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" width="18" height="18" {...S}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" width="18" height="18" {...S}>
      <path d="M21 14.5A8.5 8.5 0 019.5 3 8.5 8.5 0 1021 14.5z" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" width="18" height="18" {...S}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" width="24" height="24" {...S}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" width="24" height="24" {...S}>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
      <path d="M3 17l9 5 9-5" opacity=".5" />
    </svg>
  ),
  gauge: (
    <svg viewBox="0 0 24 24" width="24" height="24" {...S}>
      <path d="M4.5 17a9 9 0 1115 0" />
      <path d="M12 13l4-4" />
      <circle cx="12" cy="13" r="1.6" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" width="24" height="24" {...S}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" width="24" height="24" {...S}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M3 13h18" />
    </svg>
  ),
  cap: (
    <svg viewBox="0 0 24 24" width="24" height="24" {...S}>
      <path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z" />
      <path d="M6 11.8V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.2" />
      <path d="M21.5 9.5V15" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" width="20" height="20" {...S}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" width="18" height="18" {...S}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4.5A1.5 1.5 0 013 13.5v-9A1.5 1.5 0 014.5 3h9A1.5 1.5 0 0115 4.5V5" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" width="18" height="18" {...S}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" width="16" height="16" {...S}>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" width="18" height="18" {...S}>
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" stroke="none">
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9 2.9-6z" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" width="18" height="18" {...S}>
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" width="15" height="15" {...S}>
      <path d="M12 21s7-5.8 7-11a7 7 0 10-14 0c0 5.2 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" width="15" height="15" {...S}>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  ),
  external: (
    <svg viewBox="0 0 24 24" width="15" height="15" {...S}>
      <path d="M14 4h6v6M20 4l-9 9M10 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-4" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" stroke="none">
      <path d="M12 2l1.8 5.7L19.5 9l-5.7 1.8L12 16.5l-1.8-5.7L4.5 9l5.7-1.3L12 2zM19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z" />
    </svg>
  ),
}
