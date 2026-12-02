import { satellites } from "./config";

const positions = [
  { left: "72%", top: "32%" },
  { left: "26%", top: "23%" },
  { left: "25%", top: "65%" },
  { left: "76%", top: "70%" },
];

export function OrbitalFallback() {
  return (
    <div className="relative mx-auto h-full w-full max-w-[540px]">
      <div className="absolute inset-[10%] bg-[radial-gradient(ellipse,rgba(255,101,24,0.12),transparent_68%)]" />
      {[-42, -15, 25, 53].map((angle) => (
        <div
          key={angle}
          className="absolute top-1/2 left-1/2 h-[34%] w-[70%] -translate-1/2 rounded-[50%] border border-accent/25"
          style={{ rotate: `${angle}deg` }}
        />
      ))}
      <div className="absolute top-1/2 left-1/2 grid aspect-square w-1/4 max-w-[122px] -translate-1/2 place-items-center rounded-full bg-[radial-gradient(ellipse_at_26%_22%,#ffad76,#dd6729_36%,#793513_70%,#381a0f_96%)] shadow-[0_0_28px_rgba(255,101,24,0.15)]">
        <span className="text-center text-[9px] font-semibold tracking-wider text-white uppercase [text-shadow:0_1px_4px_#301407,0_0_7px_#301407] sm:text-[10px]">
          Crescimento<br />digital
        </span>
      </div>
      {satellites.map(({ label }, index) => (
        <div
          key={label}
          className="absolute flex -translate-1/2 flex-col items-center gap-1.5"
          style={positions[index]}
        >
          <span className="size-2.5 rounded-full bg-[#ffb58c] shadow-[0_0_12px_#ff6518]" />
          <span className="text-[9px] font-medium tracking-[0.1em] uppercase [text-shadow:0_1px_5px_#101010]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
