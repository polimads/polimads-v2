const light = "#ffab80";

export function SolutionArtwork({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 128 86" className="h-[4.75rem] w-[7.25rem] shrink-0 text-accent motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105" fill="none" stroke="currentColor" strokeWidth="1">
      {index === 0 && <>
        <g opacity=".65">
          <circle cx="64" cy="43" r="28" />
          <circle cx="64" cy="43" r="19" />
          <circle cx="64" cy="43" r="9" />
          <ellipse cx="64" cy="43" rx="47" ry="14" transform="rotate(-23 64 43)" />
        </g>
        <path d="M25 69 103 17m-39-8v10m0 48v10m-35-34h10m50 0h10" opacity=".42" />
        <circle cx="64" cy="43" r="3" fill={light} stroke="none" />
        <circle cx="91" cy="31" r="2" fill={light} stroke="none" />
      </>}
      {index === 1 && <>
        <path d="M64 43C49 38 46 21 27 22 9 23 9 48 24 53c16 6 29-4 40-10Zm0 0c15 5 18 22 37 21 18-1 18-26 3-31-16-6-29 4-40 10Z" opacity=".62" />
        <path d="M64 43C53 31 58 17 66 12c9-5 22 3 21 13-1 11-11 17-23 18Zm0 0c11 12 6 26-2 31-9 5-22-3-21-13 1-11 11-17 23-18Z" opacity=".55" />
        <path d="M15 64c23 3 31-12 49-21s31-19 49-18" stroke={light} opacity=".65" />
        <circle cx="64" cy="43" r="3" fill={light} stroke="none" />
      </>}
      {index === 2 && <>
        <path d="m17 23 47-15 47 15-47 16z" fill="#ff6518" fillOpacity=".06" />
        <path d="m25 39 39 14 39-14m-68 10 29 12 29-12m-44 12 15 8 15-8M17 23l32 38v10l15 8 15-8V61l32-38M64 40v29" opacity=".68" />
        <path d="m40 23 24 8 24-8" stroke={light} opacity=".7" />
        <circle cx="64" cy="79" r="2.5" fill={light} stroke="none" />
      </>}
      {index === 3 && <>
        <path d="m23 26 41-16 41 16-41 16z" fill="#ff6518" fillOpacity=".07" />
        <path d="m23 36 41 16 41-16m-82 10 41 16 41-16m-82 10 41 16 41-16" opacity=".68" />
        <path d="M64 52v20m-27-49v12m54-12v12M53 22l11-4 11 4-11 4z" stroke={light} opacity=".75" />
        <circle cx="64" cy="72" r="2.5" fill={light} stroke="none" />
      </>}
      {index === 4 && <>
        <rect x="50" y="14" width="28" height="58" rx="4" fill="#ff6518" fillOpacity=".07" />
        <path d="M59 20h10m-10 46h10m-28-9a23 23 0 0 1 0-28m46 28a23 23 0 0 0 0-28M33 63a33 33 0 0 1 0-40m62 40a33 33 0 0 0 0-40M25 69a43 43 0 0 1 0-52m78 52a43 43 0 0 0 0-52" opacity=".62" />
        <path d="m61 38 10 5-10 5z" fill={light} stroke="none" />
      </>}
    </svg>
  );
}
