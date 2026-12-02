"use client";

import { useId, useState, type CSSProperties } from "react";

const resultStyle = "mt-1 wrap-anywhere text-[clamp(0.875rem,3.55vw,1.75rem)] leading-[1.15] font-semibold tabular-nums motion-safe:transition-colors";
const sliderStyle = [
  "m-0 block h-11 w-full min-w-0 cursor-pointer appearance-none bg-transparent accent-[#ff6518]",
  "[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:bg-[image:var(--ads-track)]",
  "[&::-moz-range-track]:h-1 [&::-moz-range-track]:bg-[image:var(--ads-track)]",
  "[&::-webkit-slider-thumb]:mt-[-7px] [&::-webkit-slider-thumb]:size-[18px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#181818] [&::-webkit-slider-thumb]:bg-[#ff6518]",
  "[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#181818] [&::-moz-range-thumb]:bg-[#ff6518]",
  "[&:is(:hover,:active)::-webkit-slider-thumb]:bg-[#ff9b68] [&:is(:hover,:active)::-moz-range-thumb]:bg-[#ff9b68]",
].join(" ");

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const number = new Intl.NumberFormat("pt-BR");

type SliderProps = {
  label: string;
  description?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function Slider({ label, description, min, max, step, value, format, onChange }: SliderProps) {
  const id = useId();
  const formattedValue = format(value);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <label htmlFor={id} className="font-medium">{label}</label>
        <span aria-hidden="true" className="shrink-0 font-medium text-accent tabular-nums">{formattedValue}</span>
      </div>
      {description && <p id={`${id}-description`} className="mt-1 text-xs leading-snug text-muted">{description}</p>}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={formattedValue}
        aria-describedby={description ? `${id}-description` : undefined}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        style={{
          "--range-progress": `${100 * (value - min) / (max - min)}%`,
          "--ads-track": "linear-gradient(to right, #ff6518 var(--range-progress), #303030 var(--range-progress))",
        } as CSSProperties}
        className={sliderStyle}
      />
    </div>
  );
}

const revenueLabel = "Faturamento atribuído";
const spendLabel = "Investimento em anúncios";
const contributionLabel = "Contribuição após mídia";

export function AdsProfitabilitySimulator() {
  const titleId = useId();
  const [investment, setInvestment] = useState(10_000);
  const [roas, setRoas] = useState(5);
  const [margin, setMargin] = useState(40);

  const revenue = investment * roas;
  const contribution = revenue * margin / 100 - investment;
  const minimum = Math.min(0, contribution);
  const chartRange = revenue - minimum;
  const zero = -minimum / chartRange * 100;
  const contributionColor = contribution < 0 ? "#ff7979" : contribution > 0 ? "var(--accent)" : "var(--foreground)";
  const bars = [
    { label: revenueLabel, value: revenue, color: "var(--accent)" },
    { label: spendLabel, value: investment, color: "#b5b5b5" },
    { label: contributionLabel, value: contribution, color: contribution < 0 ? "#ff7979" : "#ffa06c" },
  ];

  return (
    <section aria-labelledby={titleId} className="border border-line bg-[#181818] p-4 sm:p-7">
      <header className="mb-5">
        <p className="text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">Simulação interativa</p>
        <h3 id={titleId} className="mt-1.5 font-display text-xl font-semibold tracking-tight sm:text-2xl">
          Inteligência de investimento
        </h3>
      </header>

      <div className="grid gap-1">
        <Slider label="Investimento mensal" min={2_000} max={50_000} step={1_000} value={investment} format={currency.format} onChange={setInvestment} />
        <Slider label="ROAS" description="Retorno sobre investimento em anúncios." min={1} max={10} step={0.5} value={roas} format={(value) => `${number.format(value)}x`} onChange={setRoas} />
        <Slider
          label="Margem de contribuição antes da mídia"
          description="Percentual do faturamento restante após os custos e despesas variáveis, antes do investimento em anúncios."
          min={10}
          max={80}
          step={5}
          value={margin}
          format={(value) => `${value}%`}
          onChange={setMargin}
        />
      </div>

      <dl aria-live="polite" aria-atomic="true" className="grid grid-cols-2 gap-2 border-y border-line py-4 sm:gap-4">
        <div className="min-w-0">
          <dt className="text-xs text-muted">{revenueLabel}</dt>
          <dd className={resultStyle}>{currency.format(revenue)}</dd>
        </div>
        <div className="min-w-0 border-l border-line pl-2 sm:pl-4">
          <dt className="text-xs text-muted">{contributionLabel}</dt>
          <dd className={resultStyle} style={{ color: contributionColor }}>{currency.format(contribution)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Cenário ilustrativo. A contribuição após mídia não representa o lucro líquido da operação.
      </p>

      <ul aria-label="Comparação dos valores simulados" className="mt-5 grid gap-2.5">
        {bars.map(({ label, value, color }) => (
          <li key={label}>
            <div className="flex flex-wrap justify-between gap-x-2 text-xs text-muted">
              <span>{label}</span>
              <span className="tabular-nums">{currency.format(value)}</span>
            </div>
            <div aria-hidden="true" className="relative mt-1.5 h-1.5 overflow-hidden bg-line">
              <span
                className="absolute inset-y-0 motion-safe:transition-[left,width,background-color] motion-safe:duration-[260ms]"
                style={{ backgroundColor: color, left: `${value < 0 ? 0 : zero}%`, width: `${Math.abs(value) / chartRange * 100}%` }}
              />
              <span className="absolute inset-y-0 w-px bg-muted motion-safe:transition-[left] motion-safe:duration-[260ms]" style={{ left: `${zero}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
