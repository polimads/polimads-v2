const orange = "#ff6518";
const cream = "#e3bba0";
const coal = "#1b1816";

function Jacket() {
  return (
    <>
      <path fill="currentColor" d="m41 47 16-9 15 4 15-4 16 9 23 54-20 9-8-20v55H46V90l-8 20-20-9Z" />
      <path fill="none" stroke={coal} strokeWidth="2" d="m57 38 15 32 15-32M72 70v74m-19-27h12m15 0h12" />
    </>
  );
}

const illustrations: Record<string, React.ReactNode> = {
  "fitting-room": (
    <>
      <path fill="#32241e" d="M0 0h144v256H0z" />
      <path fill="#8d4e30" d="M11 203V67a61 61 0 0 1 122 0v136z" />
      <path fill="#b27553" d="M22 193V69a50 50 0 0 1 100 0v124z" />
      <path fill="#523529" d="M0 207h144v49H0z" />
      <path fill="#1d1917" d="m54 140 38-1 4 68-15 18H69l7-34-8-18-5 50H48l3-18z" />
      <path fill={cream} d="M59 58c-2-14 5-22 16-21 12 0 17 8 15 20l-6 17H67z" />
      <path fill={coal} d="M59 51c-2-14 5-22 16-21 10 0 17 6 17 17l-9-5-12-1-8 12z" />
      <g color="#ed824b" transform="translate(15 43) scale(.8)"><Jacket /></g>
      <path fill="none" stroke={cream} d="M10 27v-9h9m115 9v-9h-9M10 227v9h9m115-9v9h-9" opacity=".55" />
    </>
  ),
  "product-details": (
    <>
      <path fill="#2a211d" d="M0 0h144v256H0z" />
      <path fill="#5c3a2b" d="M0 0h144v152L44 247 0 172z" />
      <path fill="#9f5839" d="M12 0h110L38 117l106 55v63L0 170V38z" />
      <path fill="#c08362" d="M41 0h28L10 124l134 69v19L3 143z" />
      <path fill="none" stroke={cream} strokeDasharray="3 4" d="M62 0 7 134l136 68M124 0 56 101l87 51" />
      <circle cx="91" cy="83" r="26" fill="#2b201a" stroke={orange} />
      <circle cx="91" cy="83" r="18" fill="#87634f" stroke="#bf937a" />
      <path stroke="#30231c" strokeLinecap="round" strokeWidth="3" d="M86 78h10m-10 10h10" />
    </>
  ),
  lifestyle: (
    <>
      <path fill="#674b3d" d="M0 0h144v256H0z" />
      <circle cx="108" cy="57" r="37" fill="#cf885f" />
      <path fill="#332825" d="M0 37 35 63v125H0zm42 54 39-26v136H42zm49 11 53-22v126H91z" />
      <path fill="#8e6d5b" d="M0 186 144 173v83H0z" />
      <path fill="none" stroke="#b89581" d="m0 233 144-42M0 251l144-49M18 124v53m14-47v49m79-56v43m16-47v43" />
      <path fill={coal} d="m62 164 22 1-5 27 19 26-9 7-26-31-9 33H42l11-42z" />
      <circle cx="72" cy="111" r="12" fill={cream} />
      <path fill="#bd5d34" d="m66 121 15-1 14 31-16 18-25-6 1-28z" />
      <path stroke="#251c18" strokeWidth="4" fill="none" d="m87 151 10 6v19H80v-17z" />
    </>
  ),
  "customer-experience": (
    <>
      <path fill="#42332a" d="M0 0h144v256H0z" />
      <rect x="14" y="16" width="116" height="224" rx="6" fill="#75503e" stroke="#a77e65" />
      <path fill="#22201b" d="M15 188q53-44 114-11v62H15z" />
      <circle cx="72" cy="91" r="32" fill="#cf9c7e" />
      <path fill={coal} d="M41 96c-12-27 10-47 27-47 21 0 33 9 35 33L87 71l-17-4-18 18-4 18z" />
      <path fill="#a76246" d="M22 190q4-53 36-63h26q35 8 38 63z" />
      <path fill={cream} d="m45 168 29-12 35 12v32l-28 11-36-12z" />
      <path fill="none" stroke="#956747" d="m45 168 36 12 28-12m-28 12v31" />
      <path fill="none" stroke={orange} strokeWidth="2" d="M23 29v-5h6m92 5v-5h-6m-92 202v5h6m92-5v5h-6" />
    </>
  ),
  "commercial-offer": (
    <>
      <path fill="#43271d" d="M0 0h144v256H0z" />
      <path fill="#b45b31" d="M0 56 144 12v38L0 92zm0 118 144-41v47L0 223z" />
      <g transform="rotate(-10 72 128)">
        <path fill="#eda373" stroke="#f4c6a5" d="M17 71h110v27a10 10 0 0 0 0 20v36H17v-36a10 10 0 0 0 0-20z" />
        <g color="#613522" transform="translate(20 61) scale(.72)"><Jacket /></g>
        <path stroke="#794731" strokeDasharray="3 3" d="M20 131h104" />
      </g>
      <path fill="#e58855" d="m31 192 80-23v4l-80 24zM44 204l54-15v4l-54 15z" />
    </>
  ),
  "styling-tips": (
    <>
      <path fill="#392e28" d="M0 0h144v256H0z" />
      <path fill="#986d53" d="M9 16h126v116H9z" />
      <path fill="#573c30" d="M9 140h59v98H9zm67 0h59v98H76z" />
      <g color="#f08d52" transform="translate(20 -4) scale(.72)"><Jacket /></g>
      <path fill="#c2987d" d="M26 159h26l4 52H43l-5-30-5 30H21z" />
      <path fill="#d8a789" d="M84 184h41v32H84z" />
      <path fill="none" stroke="#d8a789" strokeWidth="3" d="M94 188v-9q10-16 20 0v9" />
      <path stroke={orange} strokeWidth="2" d="M15 228h16m51 0h21" />
    </>
  ),
};

export function CreativeFormatIllustration({ format }: { format: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 144 256" className="size-full">
      {illustrations[format] ?? <path fill={coal} d="M0 0h144v256H0z" />}
    </svg>
  );
}
