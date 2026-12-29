import "./GrowthSteps.css";

const colors = [
  "#d8dde1", "#cdd3d8", "#c2c9cf", "#ffd9bf", "#ffc59d",
  "#ffad76", "#ff9859", "#ff833b", "#ff721f", "#ff6518",
];

export function GrowthSteps() {
  return (
    <svg
      aria-hidden="true"
      className="home-growth-steps"
      viewBox="0 0 1000 320"
      preserveAspectRatio="none"
    >
      <defs>
        <g id="growth-block" stroke="white" strokeWidth="0.8" strokeLinejoin="round">
          <path fill="currentColor" d="M-45 0 0-19 45 0v24L0 43-45 24Z" />
          <path fill="white" fillOpacity=".54" d="M-45 0 0-19 45 0 0 19Z" />
          <path fill="white" fillOpacity=".2" d="M-45 0 0 19v24L-45 24Z" />
          <path fill="#803600" fillOpacity=".06" d="M0 19 45 0v24L0 43Z" />
        </g>
      </defs>
      {colors.map((color, step) => (
        <g
          key={color}
          color={color}
          transform={`translate(${50 + step * 100} 266)`}
          className="home-growth-stack"
          style={{ animationDelay: `${3000 + step * 420}ms` }}
        >
          {Array.from({ length: step + 1 }, (_, level) => (
            <use
              key={level}
              href="#growth-block"
              y={-level * 26}
              className="home-growth-block"
              style={{ animationDelay: `${step * 175 + level * 95}ms` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
