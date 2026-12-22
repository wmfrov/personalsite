const art = {
  projects: (
    <>
      <path d="M1 6h3V4h10v2h3v2h12v3h2v16H1z" />
      <path fill="#c48200" d="M2 7h3V5h8v2h3v2h12v3H2z" />
      <path fill="#fff88c" d="M2 6h11v2h3v2h12v2H2z" />
      <path fill="#fff" d="M6 10h18v3H6zM2 12h27v14H2z" />
      <path fill="#ffcb32" d="M3 13h27v13H3z" />
      <path fill="#ffff92" d="M3 13h26v3H3zM3 16h2v9H3z" />
      <path fill="#ba7000" d="M29 13h1v13H3v-1h26z" />
    </>
  ),
  notes: (
    <>
      <path d="M5 3h23v27H3V7h2z" />
      <path fill="#5781a5" d="M4 7h22v22H4z" />
      <path fill="white" d="M6 4h20v23H4V16h2z" />
      <path fill="#94deff" d="M6 4h20v5H6z" />
      <path stroke="#45608e" strokeWidth="1.4" d="M8 12h15M8 16h13M7 20h16M7 24h10" />
      <path stroke="#222" strokeWidth="2" strokeDasharray="2 2" d="M8 4h17M8 2h17M8 6h17" />
      <path d="M14 28v-6L27 9l5 5-13 13z" />
      <path stroke="#ffe143" strokeWidth="3" d="m17 24 11-11" />
      <path stroke="#ff5683" strokeWidth="3" d="m26 13 2 2" />
    </>
  ),
  takes: (
    <>
      <path d="M6 28v-3H3V14h3v-4h2v4h2V9h3V6h2V0h3v3h3v4h2v7h2v-4h2v5h2v10h-3v3h-4v2H10v-2z" />
      <path fill="#fb4117" d="M7 26v-3H5v-8h2v3h5v-7h3V7h2V4h1v3h2v4h2v7h3v-3h1v3h1v6h-3v3h-4v2h-9v-3z" />
      <path fill="#ffbd00" d="M10 26v-6h3v-3h2v-5h3v4h2v5h3v5h-3v2h-8v-2z" />
      <path fill="#fffca6" d="M14 27v-5h2v-3h2v5h2v4h-6z" />
    </>
  ),
  contact: (
    <>
      <path d="M1 9h30v19H1z" />
      <path fill="#ffdd60" d="M2 10h28v17H2z" />
      <path fill="#fff5b1" stroke="#a86500" d="M2 26 16 14l14 12z" />
      <path fill="white" stroke="#35354a" d="M2 10h28L16 22z" />
      <path stroke="#236bce" strokeWidth="2" d="M4 3h10M1 6h8" />
      <path fill="#fff" d="M2 2h11v1H2zM0 5h8v1H0z" />
    </>
  ),
  archive: (
    <>
      <path d="M3 2h24v2h2v2h1v24H3z" />
      <path fill="#4141c2" d="M4 3h22v2h2v2h1v22H4z" />
      <path fill="#00005d" d="M4 3h2v26H4zM8 3h17v11H8zM8 16h18v13H8z" />
      <path fill="#ddd" d="M10 3h14v10H10z" />
      <path d="M19 4h3v7h-3z" />
      <path fill="#fff" d="M9 17h16v12H9z" />
      <path fill="#ff4141" d="M9 26h16v3H9z" />
      <path stroke="#888" d="M11 20h12M11 23h12" />
    </>
  ),
  display: (
    <>
      <path d="M1 2h30v22H20v3h6v3H6v-3h6v-3H1z" />
      <path fill="#bbb" d="M2 3h28v20H2zM13 24h6v3h-6zM7 28h18v1H7z" />
      <path d="M4 5h24v15H4z" />
      <path fill="none" stroke="#0ff" strokeWidth="2" d="m6 14 5-6 7 9 7-8" />
      <path stroke="#ff59d1" fill="none" strokeWidth="2" d="m6 8 9 9 9-6" />
    </>
  ),
  bomb: (
    <>
      <path d="M4 16h3v-3h4v-3h7v3h4v3h3v10h-3v3H7v-3H4zM15 11V7h3V5h5v2h-4v2h-2v2z" />
      <path fill="#555" d="M7 17h2v-2h8v3h-5v5H7z" />
      <path fill="white" d="M8 18h2v-2h4v2h-3v3H8z" />
      <path fill="#fd3610" d="M24 0h2v5h5v2h-4v4h-2V8h-4V5h3z" />
      <path fill="#ff0" d="M23 4h4v4h-4z" />
    </>
  ),
  start: (
    <>
      <path d="M0 7h8v3h2V6h6v4h2V6h6v3h2V6h6v9h-3v6h-3v5h-8v-3h-4v3H6v-5H3v-6H0z" />
      <path fill="#ff513a" d="M0 5h6v7H0z" />
      <path fill="#3bbb3b" d="M9 5h6v7H9z" />
      <path fill="#3965f8" d="M17 5h6v7h-6z" />
      <path fill="#ffdc19" d="M26 5h5v7h-5z" />
      <path fill="#fff" d="M3 12h4v7h3v-7h5v6h2v-6h5v7h2v-7h5v3h-3v6h-2v3h-5v-3h-6v3H7v-4H5v-5H3z" />
    </>
  ),
};
export type Glyph = keyof typeof art | 'about';
export function Icon({ name, size = 32 }: { name: Glyph; size?: number }) {
  return name === 'about' ? (
    <img
      src={`${import.meta.env.BASE_URL}computer.svg`}
      width={size}
      height={size}
      alt=""
      draggable={false}
    />
  ) : (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
      {art[name]}
    </svg>
  );
}
