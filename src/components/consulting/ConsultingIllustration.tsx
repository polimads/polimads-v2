import type { MediaSlot, PillarId } from "./consultingContent";

const ink = "#111110";
const orange = "#ff6518";
const clay = "#a95731";
const sand = "#e7bc9e";

function Garment() {
  return <path d="m46 38 15-7c2 10 16 10 18 0l15 7 15 29-17 8-5-10v58H53V65l-5 10-17-8Z" />;
}

const artwork = {
  positioning: [
    <g key="board">
      <path fill="#2b211b" d="M12 20h120v152H12z" />
      <path fill={clay} d="M23 33h65v98H23z" />
      <circle cx="54" cy="67" r="21" fill={sand} />
      <path fill="#221712" d="M23 131v-16l30-41 35 38v19z" />
      <path fill={sand} d="M95 33h24v26H95z" />
      <path fill={orange} d="M95 64h24v26H95z" />
      <path fill="#512f22" d="M95 95h24v36H95z" />
      <path stroke={sand} strokeWidth="2" d="M23 146h78m-78 10h54" />
    </g>,
    <g key="editorial">
      <path fill={clay} d="M9 13h126v166H9z" />
      <path fill="#43271d" d="M9 129h126v50H9z" />
      <circle cx="73" cy="63" r="35" fill={sand} />
      <path fill={ink} d="M57 76c-6-7-6-23 4-30 13-9 24 1 23 15l-2 18 15 16 15 65H37l10-63 13-13z" />
      <path fill="none" stroke={orange} d="m59 87 11 34 12-42m-32 29-7 46m48-51 10 48" />
      <path stroke={sand} strokeWidth="2" d="M20 24h23m55 144h25" />
    </g>,
  ],
  audience: [
    <g key="portraits">
      <path fill="#302019" d="M10 15h124v162H10z" />
      <path fill={clay} d="M20 28h49v124H20z" />
      <path fill="#5b3a2c" d="M75 28h49v124H75z" />
      <circle cx="44" cy="68" r="16" fill={sand} />
      <path fill={ink} d="M20 152v-23q1-36 24-37 23 0 25 37v23z" />
      <circle cx="100" cy="83" r="15" fill="#c1825e" />
      <path fill={orange} d="M75 152v-12q1-34 24-34 20 0 25 34v12z" />
      <path stroke={sand} strokeWidth="2" d="M20 164h33m22 0h29" />
    </g>,
    <g key="contexts">
      <path fill="#35251f" d="M8 16h128v161H8z" />
      <path fill={sand} d="M18 26h62v137H18z" />
      <path fill={clay} d="M86 26h40v66H86z" />
      <path fill="#632f1c" d="M86 98h40v65H86z" />
      <path fill={ink} d="M18 163V78l15-34v99l11-30V69l21-25v119z" />
      <circle cx="57" cy="105" r="8" fill={orange} />
      <path stroke={orange} strokeWidth="5" d="M57 114v27l-10 20m10-20 10 20" />
      <path stroke={sand} fill="none" d="M94 81 106 45l12 36Zm3 39h22l-4 31h-14zm4 0q7-22 14 0" />
    </g>,
  ],
  communication: [
    <g key="product">
      <rect x="20" y="12" width="104" height="168" rx="8" fill="#33241e" stroke={clay} />
      <path fill={clay} d="M28 36h88v101H28z" />
      <g fill={ink} transform="translate(15 18) scale(.8)"><Garment /></g>
      <path stroke={sand} strokeWidth="2" d="M30 24h25m-25 125h72m-72 10h46" />
      <path stroke={orange} strokeWidth="3" d="M30 169h48" />
    </g>,
    <g key="formats">
      <path fill="#2d231e" stroke={clay} d="M10 19h78v127H10z" />
      <path fill={sand} d="M17 27h63v72H17z" />
      <path fill="#74442f" d="M17 99V80l26-33 31 52z" />
      <path stroke={sand} d="M17 112h41m-41 9h28" />
      <path fill={clay} stroke={orange} d="M57 63h77v111H57z" />
      <circle cx="96" cy="108" r="24" fill="#5a301e" />
      <path fill={sand} d="m91 98 14 10-14 10z" />
      <path stroke={sand} d="M65 153h60m-60 8h33" />
    </g>,
  ],
  production: [
    <g key="studio">
      <path fill="#30221b" d="M10 17h124v158H10z" />
      <path fill="#4b3225" d="M65 34h52v78H65z" />
      <path fill={sand} fillOpacity=".26" d="m33 56 88 21-25 73-63-83z" />
      <path fill={orange} d="M21 52h24l-5 18H24z" />
      <path stroke={sand} strokeWidth="2" d="M31 70v62m0-14-12 28m12-28 12 28" />
      <path fill={ink} stroke={clay} d="M71 119h37v21H71z" />
      <circle cx="90" cy="129" r="7" fill={clay} />
      <path stroke={sand} strokeWidth="2" d="M90 140v10m0-5-12 20m12-20 12 20" />
    </g>,
    <g key="shot-list">
      <path fill="#33251e" stroke={clay} d="M15 19h114v154H15z" />
      <path stroke={sand} strokeWidth="2" d="M26 32h64m-64 9h43" />
      <path fill={clay} d="M26 55h42v44H26z" />
      <path fill="#604031" d="M76 55h42v44H76z" />
      <path fill="#604031" d="M26 107h42v44H26z" />
      <path fill={clay} d="M76 107h42v44H76z" />
      <g fill={ink} transform="translate(25 54) scale(.31)"><Garment /></g>
      <path stroke={sand} fill="none" d="M84 88 96 65l13 23zm-49 29h22v24H35zm49 14 7 7 19-19" />
    </g>,
  ],
};

export function ConsultingIllustration({ pillar, slot }: { pillar: PillarId; slot: MediaSlot }) {
  return (
    <svg viewBox="0 0 144 192" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      <path fill={ink} d="M0 0h144v192H0z" />
      {artwork[pillar][slot]}
    </svg>
  );
}
