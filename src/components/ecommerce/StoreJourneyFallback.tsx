import { journeyStages } from "./journeyStages";

function RoomDetails({ index, accent }: { index: number; accent: string }) {
  switch (index) {
    case 0:
      return <g fill="none" stroke={accent} strokeWidth="2"><path d="M23 46V15h38v31M30 46V22h24v24" /><path stroke="#77716a" d="M66 42h30m-30 6h21" /></g>;
    case 1:
      return <g stroke="#9c948b" strokeWidth="1.5"><path d="M20 44V26h79v18M42 61V41h46v20" />{[24, 34, 44, 54, 64, 74, 84, 94].map((x, n) => <path key={x} stroke={n % 3 ? "#81776c" : accent} strokeWidth="4" d={`M${x} 28v12`} />)}<path stroke={accent} d="M47 46h35" /></g>;
    case 2:
      return <g fill="#48433e" stroke="#746e66"><path d="m28 51 17-5 22 6-17 6zv9l22 7 17-6v-9" /><path d="m72 41 17-5 17 4-16 6zv8l18 4 16-5v-8" /><path stroke={accent} strokeWidth="2" d="m38 51 13-3 9 3-13 3zm42-10 9-3 10 2-9 3z" /></g>;
    case 3:
      return <g fill="#49423a" stroke="#8a7b6b"><path d="m21 47 16-5 23 5-17 6zv10l22 7 17-6V47" /><path d="m71 52 15-5 24 6-14 6zv10l25 6 14-5V53" /><path stroke={accent} d="M25 46v-9h11v6m48 9V43h11v7" /></g>;
    default:
      return <g fill="#4b4037" stroke="#817369"><path d="m28 42 18-8 60 8-18 9zv13l60 10 18-10V42" /><path fill={accent} d="M74 41V30l15 2v11z" /><path fill="none" stroke={accent} d="m44 60 37 6" /></g>;
  }
}

export function StoreJourneyFallback({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  const renderRoom = (index: number, translate: number) => {
    const selected = index === active;
    const accent = selected ? "#ff6518" : "#806451";

    return (
      <g
        key={journeyStages[index].id}
        transform={`translate(${translate} 0)`}
        onClick={() => onSelect(index)}
        className="cursor-pointer"
      >
        <path fill={selected ? "#473027" : "#2a2725"} stroke={accent} strokeWidth="1.3" d="M2 62 91 34l43 28-89 28Z" />
        <path fill="#25211e" stroke="#4b413a" d="M2 62V32L91 4v30Z" />
        <path stroke={accent} strokeWidth="1" fill="none" d="m6 36 85-27m-84 39 85-27" />
        <RoomDetails index={index} accent={accent} />
        {[...journeyStages[index].shoppers].sort((a, b) => a[1] - b[1]).map(([x, z], shopper) => (
          <g key={shopper} transform={`translate(${68 + 14 * x + 7 * z} ${62 - 3 * x + 5 * z})`}>
            <path stroke="#13110f" strokeWidth="2.6" d="M-1-2v4m2-4v4" />
            <path stroke={shopper % 3 ? "#a09588" : accent} strokeWidth="3.7" d="M0-8v7" />
            <circle cy="-10" r="2" fill={shopper % 2 ? "#a87b62" : "#d3a68c"} />
          </g>
        ))}
      </g>
    );
  };

  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#25201d_0%,#151413_66%,#121212_100%)]">
      <svg viewBox="0 0 654 106" className="hidden w-full max-w-[94%] md:block">
        {journeyStages.map((_, index) => renderRoom(index, 5 + index * 128))}
      </svg>
      <svg viewBox="0 0 146 104" className="h-full w-full max-w-[88%] md:hidden">
        {renderRoom(active, 5)}
      </svg>
    </div>
  );
}
