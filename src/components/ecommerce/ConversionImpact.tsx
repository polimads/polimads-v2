"use client";

import { useId, useState, type CSSProperties } from "react";

const visits = 20_000;
const ticket = 250;
const baseline = visits * ticket / 100;
const ceiling = baseline * 3;
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

const sliderStyle = [
  "m-0 block h-11 w-full min-w-0 cursor-pointer appearance-none bg-transparent accent-[#ff6518]",
  "[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:bg-[image:var(--conversion-track)]",
  "[&::-moz-range-track]:h-1 [&::-moz-range-track]:bg-[image:var(--conversion-track)]",
  "[&::-webkit-slider-thumb]:mt-[-7px] [&::-webkit-slider-thumb]:size-[18px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#181818] [&::-webkit-slider-thumb]:bg-accent",
  "[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#181818] [&::-moz-range-thumb]:bg-accent",
  "hover:[&::-webkit-slider-thumb]:bg-[#ff9b68] hover:[&::-moz-range-thumb]:bg-[#ff9b68]",
].join(" ");

export function ConversionImpact() {
  const id = useId();
  const [tenths, setTenths] = useState(15);
  const rate = tenths / 10;
  const simulated = visits * ticket * tenths / 1000;
  const additional = simulated - baseline;
  const rateLabel = `${decimal.format(rate)}%`;
  const comparison = [
    { label: "Faturamento inicial", value: baseline, fill: "bg-[#b5b5b5]" },
    { label: "Faturamento simulado", value: simulated, fill: "bg-accent" },
  ];

  return (
    <section aria-labelledby={`${id}-title`} className="border border-line bg-[#181818] px-4 py-5 sm:px-6 sm:py-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr_0.84fr] lg:items-center lg:gap-8">
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">O valor de uma conversão</p>
          <h3 id={`${id}-title`} className="mt-2 max-w-[25ch] font-display text-xl leading-snug font-semibold sm:text-2xl">
            O mesmo tráfego. Novas possibilidades de faturamento.
          </h3>
          <dl id={`${id}-assumptions`} className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            <div><dt className="inline">Visitas mensais</dt> <dd className="inline text-foreground">{decimal.format(visits)}</dd></div>
            <div><dt className="inline">Ticket médio</dt> <dd className="inline text-foreground">{currency.format(ticket)}</dd></div>
            <div><dt className="inline">Conversão inicial</dt> <dd className="inline text-foreground">1%</dd></div>
          </dl>
        </div>
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-2 text-sm">
            <label htmlFor={id} className="font-medium">Taxa de conversão simulada</label>
            <span className="font-semibold text-accent tabular-nums" aria-hidden="true">{rateLabel}</span>
          </div>
          <input
            type="range"
            id={id}
            min={1}
            max={3}
            step={0.1}
            value={rate}
            aria-valuetext={rateLabel}
            aria-describedby={`${id}-assumptions`}
            onChange={(event) => setTenths(Math.round(event.currentTarget.valueAsNumber * 10))}
            className={sliderStyle}
            style={{ "--conversion-track": `linear-gradient(to right, #ff6518 ${(tenths - 10) * 5}%, #303030 ${(tenths - 10) * 5}%)` } as CSSProperties}
          />
          <dl className="grid gap-2.5">
            {comparison.map(({ label, value, fill }) => (
              <div key={label}>
                <div className="flex flex-wrap justify-between gap-x-2 text-xs text-muted">
                  <dt>{label}</dt><dd className="font-medium text-foreground tabular-nums">{currency.format(value)}</dd>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-1.5 bg-line">
                  <div className={`h-full motion-safe:transition-[width] motion-safe:duration-300 ${fill}`} style={{ width: `${value / ceiling * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className="border-t border-line pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <dl>
            <div aria-live="polite" aria-atomic="true">
              <dt className="text-xs text-muted">Faturamento adicional mensal</dt>
              <dd className="mt-1 font-display text-[clamp(1.4rem,2.8vw,2.25rem)] leading-tight font-semibold text-accent tabular-nums">
                {currency.format(additional)}
              </dd>
            </div>
            <div className="mt-3 text-xs">
              <dt className="text-muted">Investimento adicional em tráfego no cenário simulado</dt>
              <dd className="mt-0.5 font-medium">{currency.format(0)}</dd>
            </div>
          </dl>
        </div>
      </div>
      <p className="mt-5 border-t border-line pt-3 text-xs leading-relaxed text-muted">
        Simulação hipotética com volume de tráfego e ticket médio constantes. Não considera custos adicionais de otimização, operação ou produção e não representa garantia de faturamento ou lucro.
      </p>
    </section>
  );
}
