type Service = "performance" | "e-commerce" | "live";

const line = "#ff6518";
const copper = "#ffab80";

export function ServiceArtwork({ service }: { service: Service }) {
  return (
    <svg viewBox="0 0 420 250" aria-hidden="true" focusable="false" className="mx-auto h-auto max-h-[10rem] w-full md:max-h-[16rem]" fill="none" strokeWidth="1">
      {service === "performance" && <>
        <g stroke={line} opacity=".25">
          <circle cx="300" cy="73" r="33" /><circle cx="300" cy="73" r="51" />
          <circle cx="300" cy="73" r="69" />
          <path d="M300 1v144m-72-72h144M29 200h324M82 225h211" />
          <path d="M53 190C123 192 153 129 193 139s65-32 108-66M72 207c73-2 97-54 143-47s87-75 101-79M44 170c54 3 103-62 151-58s81-37 96-47" />
        </g>
        <path d="M45 184C111 194 150 120 195 127s71-41 105-54" stroke={line} strokeWidth="1.7" />
        <path d="M45 184c66 10 105-64 150-57" stroke={copper} strokeWidth="1.1" opacity=".72" />
        <circle cx="195" cy="127" r="3" fill={copper} /><circle cx="300" cy="73" r="4" fill={copper} />
        <circle cx="45" cy="184" r="2" fill={line} />
      </>}
      {service === "e-commerce" && <>
        <g stroke={line}>
          <path d="m43 124 60-28 60 28-60 29z" fill="#191919" />
          <path d="m43 124 60 29 60-29v16l-60 29-60-29z" opacity=".48" />
          <path d="m137 104 63-30 64 30-64 31z" fill="#1e1917" />
          <path d="m137 104 63 31 64-31v16l-64 31-63-31z" opacity=".48" />
          <path d="m238 84 68-32 68 32-68 33z" fill="#211a17" />
          <path d="m238 84 68 33 68-33v18l-68 33-68-33z" opacity=".48" />
          <path d="m51 157 53 27 96-46 105-30 68-34m-269 110v23m96-69v30m105-60v30" opacity=".26" strokeDasharray="4 5" />
        </g>
        <path d="M103 123v-32l97-34v46m0-46 106-36v63" stroke={copper} opacity=".8" />
        <circle cx="103" cy="123" r="3" fill={copper} /><circle cx="200" cy="103" r="3" fill={copper} /><circle cx="306" cy="84" r="3" fill={copper} />
      </>}
      {service === "live" && <>
        <g stroke={line} opacity=".38">
          <circle cx="219" cy="124" r="93" />
          <circle cx="219" cy="124" r="68" />
          <path d="M24 124h386M219 12v224" strokeDasharray="3 6" />
          <path d="M88 91a142 142 0 0 1 263 0m0 66a142 142 0 0 1-263 0" />
          <circle cx="277" cy="88" r="2.5" fill={line} /><circle cx="156" cy="150" r="2.5" fill={line} />
        </g>
        <circle cx="219" cy="124" r="43" fill="#191919" stroke={line} />
        <path d="M27 124h75l15-12 17 24 18-56 19 82 17-38h21l10-12 11 24 12-12h20l18-26 13 41 15-15h83" stroke={copper} strokeWidth="1.6" />
        <circle cx="219" cy="124" r="3" fill={line} />
      </>}
    </svg>
  );
}
