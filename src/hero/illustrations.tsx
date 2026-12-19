const repeat = (count: number) => Array.from({ length: count }, (_, i) => i);
export function Tramline() {
  return (
    <svg
      aria-hidden="true"
      className="tramline"
      viewBox="0 0 1440 280"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
    >
      <defs>
        <pattern
          id="windows"
          width="10"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect width="6" height="9" fill="#ffffff" opacity=".65" />
        </pattern>
        <g id="tree">
          <path
            d="M-30 0Q-64-17-40-46Q-46-69-22-72C-4-110 24-80 24-59Q58-45 42-18Q34 6-30 0"
            fill="#81b79e"
          />
          <path
            d="M0 31V-55M0-6L24-34M0-20L-21-42"
            stroke="#153e46"
            strokeWidth="3"
          />
        </g>
      </defs>
      <circle cx="1010" cy="154" r="74" fill="#ffcd72" />
      {repeat(43).map((i) => {
        const h =
          30 +
          Math.abs(Math.sin(i * 47)) * 55 +
          50 * Math.abs(Math.cos(i * 1.1));
        return (
          <rect
            key={i}
            x={i * 34}
            y={245 - Math.round(h)}
            height={Math.round(h)}
            width="36"
            fill="#e0ecf7"
          />
        );
      })}
      <path d="M551 234V89H583V219M760 234V58L810 42V233" fill="#c7def3" />
      <path
        d="M551 234V89H583V219M760 234V58L810 42V233"
        fill="url(#windows)"
      />
      <g fill="#adc9ea">
        <path d="M86 249V80H135V244M134 246V120H181V246M308 246V87L371 58V246M411 246V106H450V246M844 246V98H877V246M1100 246V111L1145 89V246M1244 246V68H1301V246" />
        <path
          d="M228 246V40L270 26V246M1167 246V52L1214 37V246"
          fill="#659ada"
        />
        <path d="M229 42L270 28V57L229 70Z" fill="#ffc153" />
        <path
          d="M262 57V2M239 66V17M1174 53V14M1184 50V30"
          stroke="#325587"
          strokeWidth="2"
        />
        <path
          d="M86 240V80H135V240M230 240V70L268 59V240M310 240V90L368 60V240M1169 239V53L1212 38V239M1244 239V68H1300V239"
          fill="url(#windows)"
        />
      </g>
      <path
        d="M0 244V162H57V212H177V150H217V200H282V179H386V206H948V193H1139V167H1234V149H1304V123H1396V173H1440V247"
        fill="#467bc1"
      />
      <g transform="translate(875 244)">
        <path d="M0 0V-86H216V0" fill="#f3ac5f" />
        <path d="M0-88H216M0-46H216" stroke="#924e35" strokeWidth="6" />
        {repeat(12).map((i) => (
          <path
            key={i}
            d={`M${i * 18 + 3} 0v-26a6 6 0 0112 0V0m-12-55V-70h12v15`}
            fill="#304963"
          />
        ))}
        <path d="M33 0V-115H109V0" fill="#ffa947" />
        <path
          d="M31-115Q31-146 65-153L71-180L77-153Q111-146 111-115Z"
          fill="#388579"
        />
        <path
          d="M50-115Q50-145 71-155Q92-145 92-115M27-115H115"
          stroke="#1b5259"
          strokeWidth="4"
        />
        <path
          d="M44 0V-50a27 27 0 0154 0V0M44-84V-99H56V-84M86-84V-99H98V-84"
          fill="#293d57"
        />
        <circle
          cx="71"
          cy="-92"
          r="11"
          fill="#fffbdf"
          stroke="#673e31"
          strokeWidth="3"
        />
        <path d="M71-100V-92L77-89" stroke="#19253d" strokeWidth="2" />
      </g>
      {[
        [10, 1.5],
        [76, 0.93],
        [139, 1.2],
        [317, 0.65],
        [365, 0.85],
        [408, 1.2],
        [838, 0.7],
        [1128, 0.8],
        [1190, 1.4],
        [1251, 0.85],
        [1330, 1.1],
        [1419, 1.5],
      ].map(([x, s]) => (
        <use
          key={x}
          href="#tree"
          transform={`translate(${x} ${245 - 31 * s}) scale(${s})`}
        />
      ))}
      <g stroke="#223f51">
        <path
          d="M0 67 Q215 120 465 69 Q698 116 936 85 Q1160 123 1440 40M0 110Q390 125 719 118T1440 91"
          strokeWidth="1.5"
        />
        {[465, 801, 1378, 188].map((x) => (
          <path key={x} d={`M${x} 245V67m0 55l35-22h-35`} strokeWidth="4" />
        ))}
      </g>
      <path d="M0 245H1440M0 253H1440" stroke="#183441" strokeWidth="3" />
      <path
        d="M0 267H1440"
        stroke="#93b8cc"
        strokeWidth="2"
        strokeDasharray="80 42 23 5"
      />
      <g transform="translate(527 240)">
        <g className="tram">
          <g stroke="#19374a" strokeWidth="3">
            <path d="M116-88l58-32-51 1 50 29" />
            <circle cx="48" cy="-5" r="10" fill="#20364a" />
            <circle cx="231" cy="-5" r="10" fill="#20364a" />
            <rect
              x="0"
              y="-92"
              width="275"
              height="85"
              rx="13"
              fill="#ffefc7"
            />
            <path d="M1-37H274V-17q0 10-12 10H13Q1-7 1-17Z" fill="#168269" />
            <path d="M1-79Q1-94 18-94H253Q274-94 274-79Z" fill="#137561" />
          </g>
          {repeat(10).map((i) => (
            <rect
              key={i}
              x={10 + i * 26}
              y="-73"
              width="20"
              height={i === 4 || i === 5 ? 60 : 30}
              rx="3"
              fill="#203f56"
            />
          ))}
          <path d="M5-28H271M5-24H271" stroke="#f4dd98" strokeWidth="1.5" />
          <circle cx="265" cy="-30" r="5" fill="#fff3c7" />
        </g>
      </g>
    </svg>
  );
}

function Flower({
  x,
  y,
  scale,
  petals,
  color,
}: {
  x: number;
  y: number;
  scale: number;
  petals: number;
  color: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {repeat(petals).map((i) => (
        <path
          key={i}
          transform={`rotate(${(360 * i) / petals})`}
          d="M0 6C-9-8-27-38-14-47Q-4-54 1-48Q15-55 16-39Q19-17 0 6"
          fill={color}
        />
      ))}
      <circle r="15" fill={color === "#ffbd36" ? "#582e17" : "#ffca48"} />
      {repeat(9).map((i) => (
        <circle
          key={i}
          cx="9"
          r="1.5"
          fill="#1e2835"
          transform={`rotate(${i * 40})`}
        />
      ))}
    </g>
  );
}
export function Bouquet() {
  return (
    <svg className="bouquet" viewBox="0 0 500 530" aria-hidden="true">
      <ellipse cx="259" cy="500" rx="149" ry="10" fill="#e4eaed" />
      <g className="stems">
        <g fill="none" stroke="#236143" strokeWidth="5" strokeLinecap="round">
          <path d="M252 365 Q258 125 118 93M247 340Q240 171 319 84M241 364Q202 229 70 236M263 340Q264 239 392 173M251 354Q327 283 424 306M253 320Q245 240 244 180M251 358Q211 310 135 326" />
          <path
            d="M230 339Q157 107 217 20M251 357Q287 186 460 141"
            strokeWidth="3"
          />
        </g>
        <g fill="#397c4c">
          <path d="M245 335Q142 212 98 318Q188 332 245 335M253 327Q306 179 406 244Q341 288 253 327M238 281Q200 150 138 162Q144 232 238 281M278 252Q248 177 342 133Q332 203 278 252" />
          <path
            d="M218 271Q175 128 269 113Q268 179 218 271M207 129Q153 79 162 32Q218 69 207 129M211 84Q216 38 265 26Q247 67 211 84M341 212Q347 130 430 96Q398 173 341 212M261 352Q343 273 373 390Q304 378 261 352"
            fill="#74a654"
          />
        </g>
        <Flower x={119} y={100} scale={1.13} petals={7} color="#ec5637" />
        <Flower x={319} y={86} scale={1.15} petals={12} color="#ffbd36" />
        <Flower x={81} y={235} scale={0.8} petals={9} color="#4c73de" />
        <Flower x={413} y={168} scale={0.85} petals={6} color="#f47368" />
        <Flower x={235} y={197} scale={1.28} petals={8} color="#3660cd" />
        <Flower x={409} y={309} scale={0.73} petals={9} color="#ffbd36" />
        <Flower x={160} y={301} scale={0.77} petals={7} color="#ffbd36" />
      </g>
      <path
        d="M187 319H318L311 356Q395 411 320 494Q254 509 186 494Q107 411 194 356Z"
        fill="#1d49ae"
      />
      <g fill="none" stroke="#eaf1fc" strokeWidth="6">
        <path d="M190 333H314M194 350H310M179 477Q251 488 327 477" />
        {[180, 220, 260, 300].map((x) => (
          <path key={x} d={`M${x} 390q-26 22 0 40t0 38`} />
        ))}
      </g>
    </svg>
  );
}
