const d = {
  layers: 'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-7 16-7 16 0',
  infinity: 'M12 12c-3-6-10-5-10 0s7 6 10 0c3-6 10-5 10 0s-7 6-10 0',
  cloud: 'M7 19a5 5 0 0 1 0-10 6 6 0 0 1 11 1 4.5 4.5 0 0 1-1 9z',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  headset: 'M4 15v-3a8 8 0 0 1 16 0v3M4 13h3v6H4zM17 13h3v6h-3zM18 19c0 2-2 3-5 3',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3a4 4 0 0 1 0 8M22 21v-2a5 5 0 0 0-4-5',
  db: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  chat: 'M21 11a9 8 0 0 1-13 7l-5 2 2-5a8 8 0 0 1-2-4 9 8 0 0 1 18 0M8 11h.01M12 11h.01M16 11h.01',
  folder: 'M3 5h6l2 3h10v12H3z',
  check: 'M12 3a9 9 0 1 0 9 9M8 11l4 4 9-10',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  chart: 'M5 21v-6M12 21V9M19 21V3',
  bell: 'M6 9a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4',
  file: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
}
export default function Icon({ n }) {
  return <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[n]} /></svg>
}