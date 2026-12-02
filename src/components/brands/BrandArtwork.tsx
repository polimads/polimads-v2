const palettes = [
  ["#352721", "#896655", "#d1aa97"],
  ["#2e322f", "#586761", "#c3c7b4"],
  ["#29252f", "#635363", "#c0a6b6"],
  ["#353125", "#85714c", "#d3bd8d"],
  ["#222e34", "#4f6872", "#a0bbc2"],
  ["#34262a", "#7c4c53", "#cf9c9a"],
  ["#2e2c29", "#6d6359", "#bfb1a3"],
] as const;

export function BrandArtwork({ index }: { index: number }) {
  const [background, mid, light] = palettes[index % palettes.length];
  const composition = index % palettes.length;

  return (
    <svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
      <path fill={background} d="M0 0h160v200H0z" />
      {composition === 0 && <>
        <path fill={mid} d="M21 178V71a59 59 0 0 1 118 0v107z" />
        <circle fill={light} cx="80" cy="69" r="21" />
        <path fill={background} d="M42 186 53 98l24-14 28 12 17 90z" />
        <path fill="none" stroke={light} d="m64 91 16 38 14-37m-14 37v49m-27-54-7 50m62-55 8 55" />
      </>}
      {composition === 1 && <>
        <path fill={mid} d="M0 74 62 20l98 49v131H0z" />
        <path fill={light} d="m0 165 160-76v29L0 193z" />
        <path fill={background} d="M84 41h22l19 82h-23l-10-48-12 61H61z" />
        <path fill="none" stroke={light} d="m91 52 11 48m-30 30 14-61m-60 75 26-13m80-36 18-8" />
      </>}
      {composition === 2 && <>
        <circle fill={mid} cx="113" cy="51" r="62" />
        <path fill={light} d="M49 84q21-31 43-7l12 70H40z" />
        <path fill={background} d="M48 92q-13-17-8-34t19-15q29-8 42 23l7 21-8 6-12-17-21-5zM0 174l160-30v56H0z" />
        <path fill="none" stroke={mid} d="m0 178 160-30M0 188l160-30" />
      </>}
      {composition === 3 && <>
        <path fill={mid} d="M11 18h138v164H11z" />
        <path fill={light} d="M32 31h96v139H32z" />
        <path fill={background} d="m61 53 14 6 12-6 20 12 14 42-18 6-8-26v60H63V87l-8 27-17-8 8-42z" />
        <path stroke={mid} fill="none" d="m75 61 6 30 6-32m-6 31v54m-13-23h9m9 0h8" />
      </>}
      {composition === 4 && <>
        <path fill={mid} d="M0 12h68v176H0zm92 0h68v176H92z" />
        <path fill={light} d="m0 161 160-60v31L0 192z" />
        <path fill={background} d="M32 187v-53q8-32 36-37l11-4 11 4q28 5 37 37v53z" />
        <circle fill={light} cx="80" cy="74" r="19" />
        <path fill="none" stroke={light} d="m62 101 18 31 18-31m-18 31v55" />
      </>}
      {composition === 5 && <>
        <path fill={mid} d="m0 75 108-75h52v36L0 132zm0 71L160 50v63L11 200H0z" />
        <path fill={light} d="M35 77h91l-6 67H40z" />
        <path fill="none" stroke={light} strokeWidth="5" d="M52 82V63q29-25 56 0v19" />
        <path fill="none" stroke={mid} d="M51 133h57m-53-44v45m48-45v45" />
      </>}
      {composition === 6 && <>
        <path fill={mid} d="M19 0h122v200H19z" />
        <path fill={light} d="m19 103 122-61v19L19 126zm0 44 122-62v18L19 170z" />
        <ellipse fill={background} cx="80" cy="110" rx="29" ry="51" transform="rotate(25 80 110)" />
        <path fill="none" stroke={light} d="M62 155q18-33 24-65m-4 13q13-12 24-15m-27 25q-8-15-19-23" />
      </>}
    </svg>
  );
}
