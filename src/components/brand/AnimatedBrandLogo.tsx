const energyPath = "M132 76Q105 119 95 158Q78 193 112 184L160 171";

export function AnimatedBrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-white" aria-label="Polimads">
      <svg className="h-12 w-[22px] shrink-0 overflow-visible" viewBox="0 0 180 390" fill="none" aria-hidden="true">
        <defs>
          <filter id="brand-energy-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path d="M174 5C123 65 70 125 18 211Q10 225 27 216C62 206 91 194 88 211C77 259 40 321 5 385C71 317 128 247 167 174Q172 164 158 169L113 184Q88 192 97 168Z" fill="#F47A49" />
        <path d={energyPath} stroke="#FFC7A8" strokeWidth="9" strokeLinecap="round" fill="none" />
        <g className="brand-energy-point" filter="url(#brand-energy-glow)">
          <circle r="6" fill="#FFFFFF" opacity="0.42">
            <animateMotion dur="2s" begin="-0.16s" repeatCount="indefinite" path={energyPath} />
          </circle>
          <circle r="3.4" fill="#FFFFFF">
            <animateMotion dur="2s" repeatCount="indefinite" path={energyPath} />
          </circle>
        </g>
      </svg>
      <span className="font-display text-[0.95rem] font-normal tracking-[0.19em]">POLIMADS</span>
    </span>
  );
}
