import { useId } from "react";

const rackColors = ["#98755e", "#664331", "#c18b68", "#6e6358", "#a65d3b", "#d0a888"];

export function LiveShopIllustration() {
  const id = useId();
  const fill = (name: string) => `url(#${id}-${name})`;

  return (
    <svg aria-hidden="true" viewBox="0 0 216 384" className="size-full">
      <defs>
        <linearGradient id={`${id}-wall`} x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#4b3428" /><stop offset=".6" stopColor="#302723" /><stop offset="1" stopColor="#201b19" />
        </linearGradient>
        <linearGradient id={`${id}-jacket`} x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#e39162" /><stop offset=".5" stopColor="#b7613c" /><stop offset="1" stopColor="#723722" />
        </linearGradient>
        <linearGradient id={`${id}-skin`} x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#eabb9c" /><stop offset="1" stopColor="#a56d53" />
        </linearGradient>
      </defs>
      <path fill={fill("wall")} d="M0 0h216v384H0z" />
      <path fill="#664536" d="M0 0h216v30H0z" />
      <path fill="#563c30" d="M132 31h84v265h-84z" />
      <path fill="#382b25" d="M140 31h3v267h-3zM197 31h2v267h-2z" />
      <path fill="#725343" d="M0 294h216v90H0z" />
      <path fill="#614637" d="m0 317 216-14v81H0z" />
      <path stroke="#49342a" d="m0 326 216-13M0 350l216-17M0 376l216-22" />
      <path stroke="#c99470" strokeWidth="2" d="M22 37h54m62 0h54" opacity=".78" />
      <path fill="#241e1b" d="M142 80h74v14h-74zM142 132h74v9h-74z" />
      <path fill="#b17a58" d="M155 71h28v8h-28zm32-6h19v14h-19zM154 125h27v7h-27z" />
      <path fill="#86634e" d="M157 62h18v9h-18zm27 55h19v15h-19z" />
      <path stroke="#9c775e" strokeWidth="2" d="M12 255V119h119v136M12 247h119" fill="none" />
      {rackColors.map((color, index) => (
        <g key={color} transform={`translate(${20 + index * 17} ${index % 2 ? 1 : 0})`}>
          <path fill="none" stroke="#c2a18b" d="M5 119v8l-8 8h16l-8-8" />
          <path fill={color} d="m-4 136 5-4 4 4 5-4 4 4 4 28-7 3-1-8v53h-9v-51l-2 7-7-3z" />
        </g>
      ))}
      <path fill="#332521" d="M168 253h48v70h-48z" />
      <path fill="#91674d" d="M165 250h51v7h-51z" />
      <path fill="#a47b66" d="M175 242h30v8h-30z" />
      <ellipse cx="85" cy="356" rx="64" ry="15" fill="#38271f" opacity=".72" />
      {/* Presenter */}
      <path fill="#241b18" d="M70 139c-12-21-8-39 2-50 12-13 31-11 41-1 11 11 12 40 5 63z" />
      <path fill="#a86e54" d="M84 127h20l3 26-21 11-13-10z" />
      <path fill={fill("skin")} d="M74 105c0-15 8-22 20-22 13 0 19 9 19 23 0 20-10 33-19 33-11 0-20-17-20-34z" />
      <path fill="#241b18" d="M69 111c-4-14 0-27 8-33 14-12 39-3 41 12l2 18-9-8-7-10c-7 12-20 16-28 17l-2 13z" />
      <path d="M86 112h3m11 0h3m-12 14q4 3 8-1" fill="none" stroke="#5c372e" strokeLinecap="round" />
      <circle cx="76" cy="123" r="2" fill="#d49a5c" />
      <path fill="#201e1e" d="m59 236 50-1 12 61-1 59h-24l-7-59-10-2-8 61H48l-1-49z" />
      <path fill="#3e3734" d="m56 345 14 3v13H42v-7zm43 3 19-2 8 10v5H98z" />
      <path fill="#c8a48b" d="m75 144 12 12 18-13 21 12 12 45-14 9-11-25 2 61-57 1 1-51-8 20-18-10 12-47z" />
      <path fill="none" stroke="#7d6255" strokeWidth="2" d="m77 146 10 31 20-32m-19 31 2 59m-31-17 24-1m13 0 13-1" />
      <path fill={fill("skin")} d="m37 205 15 6 14-12 19-8 4 7-16 14-26 17-7-5zm87-5 12-3 11-24 4-26 9-1 1 31-10 31-13 10z" />
      {/* Jacket held in front of the presenter */}
      <path stroke="#dfb495" strokeWidth="2" fill="none" d="M153 153q-6-8 0-10 4-1 5 2m-3 6v9l21 12h-42l21-12" />
      <path fill={fill("jacket")} d="m135 175 12-7 7 8 10-8 13 7 18 42-15 8-8-18v49h-35v-44l-7 13-15-7z" />
      <path fill="none" stroke="#633525" strokeWidth="1.8" d="m146 169 9 27 10-27m-10 27v57m-14-24h10m8 0h10" />
      <path stroke="#e1a280" d="m118 216 9 5m55 0 10-6m-53 34h30" fill="none" opacity=".75" />
      <path fill="#cf9576" d="m145 149 5-8 8 2 4 5-7 5-7 1z" />
      <path fill="none" stroke="#c1967d" d="M13 347v12h12m178-12v12h-12" opacity=".6" />
    </svg>
  );
}
