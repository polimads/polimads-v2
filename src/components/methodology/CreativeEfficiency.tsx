function FormatSheet({ x, y, rotation = 0, aligned }: { x: number; y: number; rotation?: number; aligned: boolean }) {
  const ink = aligned ? "#d17e53" : "#85776d";

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation} 17 23)`}>
      <rect width="34" height="46" fill={aligned ? "#34251e" : "#272421"} stroke={ink} />
      <path fill={aligned ? "#86523a" : "#54473e"} d="M5 6h24v19H5z" />
      <path fill="none" stroke={ink} d="M6 33h21m-21 6h14" />
    </g>
  );
}

function EfficiencyGraphic({ aligned }: { aligned: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 176 86" className="h-[6rem] w-full max-w-[176px] shrink-0 sm:w-[9rem]">
      {aligned ? (
        <>
          <path d="M25 58v13h126V58M88 58v21" fill="none" stroke="#ff6518" />
          <circle cx="88" cy="80" r="3" fill="#ff6518" />
          <FormatSheet x={8} y={10} aligned />
          <FormatSheet x={71} y={10} aligned />
          <FormatSheet x={134} y={10} aligned />
        </>
      ) : (
        <>
          <path d="m15 64 21-4m37 13 20 4m32-56 24-8" fill="none" stroke="#726258" strokeDasharray="3 4" />
          <FormatSheet x={10} y={10} rotation={-14} aligned={false} />
          <g transform="translate(61 34) scale(1.35 .7)"><FormatSheet x={0} y={0} rotation={9} aligned={false} /></g>
          <g transform="translate(130 8) scale(.86)"><FormatSheet x={0} y={0} rotation={-9} aligned={false} /></g>
        </>
      )}
    </svg>
  );
}

export function CreativeEfficiency() {
  return (
    <div className="border-y border-line py-5 sm:py-6">
      <h3 className="font-display text-xl font-semibold sm:text-2xl">Produzir mais não significa produzir melhor.</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:gap-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:flex-nowrap">
          <EfficiencyGraphic aligned={false} />
          <div>
            <h4 className="text-sm font-semibold">Sem direcionamento</h4>
            <p className="mt-1 text-sm leading-relaxed text-muted">Produções sem critérios claros, testes dispersos e maior risco de desperdício.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-4 sm:flex-nowrap md:border-t-0 md:border-l md:pt-0 md:pl-5 lg:pl-8">
          <EfficiencyGraphic aligned />
          <div>
            <h4 className="text-sm font-semibold text-accent">Com inteligência criativa</h4>
            <p className="mt-1 text-sm leading-relaxed text-muted">Produções orientadas por objetivos, referências e indicadores de desempenho.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
