import type { ContentHeroSubject } from "./contentHeroMedia";

export function ContentHeroArtwork({ subject }: { subject: ContentHeroSubject }) {
  return (
    <svg viewBox="0 0 160 200" aria-hidden="true" className="size-full">
      {subject === "behavior" && <>
        <path fill="#342923" d="M0 0h160v200H0z" />
        <path fill="#70564a" d="M11 160V67a58 58 0 0 1 116 0v93z" />
        <path fill="#a7836f" d="M18 154V69a51 51 0 0 1 102 0v85z" />
        <path fill="#c59b82" d="M23 86 94 25q19 12 20 38l-91 77Z" opacity=".39" />
        <path fill="#826656" d="m0 164 160-14v50H0z" />
        <path stroke="#493930" d="m0 184 160-22M25 200l125-23" />
        <path fill="#52392c" d="M42 161v-35q4-19 17-25l9-4 12 4q18 10 17 25v35Z" />
        <path fill="#d9ac90" d="M55 82q0-14 14-14t13 14q-1 19-13 19T55 82" />
        <path fill="#2c221d" d="M55 89q-9-14 2-24 8-7 17-2 12 2 10 15l-13-7-15 8Z" />
        <path fill="#292421" d="M94 158h38l12 37h-17l-14-24-10 24H85z" />
        <path fill="#c28d6b" d="M102 99q-1-13 11-14 13-1 13 12 0 17-11 19-13-1-13-17" />
        <path fill="#29211d" d="M101 104q-8-13 1-21 12-9 21 0l7 15-7-2-7-7-12 7z" />
        <path fill="#6b4937" d="m103 112 12 8 13-8 11 9 11 32-10 5-9-19 3 30H95l-1-31-12 10-7-8 17-21z" />
        <path stroke="#bd9276" fill="none" d="m103 114 12 16 12-16m-12 16 1 39m-14-15h8m10 0h7" />
      </>}
      {subject === "identity" && <>
        <path fill="#33332f" d="M0 0h160v200H0z" />
        <path fill="#655e53" d="M0 0h160v144l-70 56H0z" />
        <path fill="#9c8872" d="m31 0 58 0-59 102 130 39v32L0 138V66Z" />
        <path fill="#b49b83" d="M53 0h20L15 114l145 43v10L5 122Z" opacity=".72" />
        <path fill="#3d3b35" d="M139 0h21v51l-75 65-23-7z" opacity=".47" />
        <path stroke="#dac0a3" strokeDasharray="2 3" fill="none" d="M66 2 10 121l150 45M92 2 35 105l125 37M141 4l-72 99" />
        <path stroke="#696658" fill="none" d="m0 154 150 46M0 167l110 33m-110-21 71 21" />
        <circle cx="100" cy="76" r="23" fill="#51493c" opacity=".63" />
        <circle cx="97" cy="73" r="18" fill="#36312a" stroke="#c0a482" />
        <circle cx="97" cy="73" r="12" fill="#8c755f" />
        <path stroke="#40372d" strokeWidth="2" strokeLinecap="round" d="M93 69h8m-8 8h8" />
      </>}
      {subject === "creativity" && <>
        <path fill="#292724" d="M0 0h160v200H0z" />
        <path fill="#725448" d="M54 20h84v125H54z" />
        <path fill="#b6866d" d="M62 25h67v90q0 21 12 35H52q10-15 10-35z" />
        <path fill="#554038" d="m0 157 160-9v52H0z" />
        <path fill="#c69b83" fillOpacity=".22" d="m36 56 94 8 18 72-103-58Z" />
        <path fill="#b58c72" d="m16 44 23 7-4 19-23-7z" />
        <path stroke="#d0a68a" strokeWidth="1.5" d="m24 65-6 96m1-22-11 30m11-30 11 27" />
        <path stroke="#38312a" strokeWidth="2" d="M78 49h41m-37 0v85m33-85v85" />
        <path fill="#52352b" d="m82 70 7-4 5 4 6-4 7 4 9 20-8 3-4-8v38H85V85l-4 8-8-3z" />
        <path fill="#212121" d="M64 128h35v19H64zM70 122h13v7H70zm28 11 13-5v20l-13-5Z" />
        <circle cx="89" cy="137" r="6" fill="#9a6c54" />
        <path stroke="#a88874" d="M82 148v13m0-7-15 34m15-34 15 34m-15-28v22" />
        <path stroke="#b48670" fill="none" d="M7 187h28m87 0h29" />
      </>}
    </svg>
  );
}
