/** Статическая часть схемы остаётся на сервере и не входит в клиентский JS. */
export function Office() {
  return (
    <svg role="img" aria-label="Офис в разрезе с рабочими местами, серверной и входом" className="block h-auto w-full" viewBox="0 0 660 452">

      <defs>
        <linearGradient id="slab" x2="0" y2="1">
          <stop stopColor="#b1c9e6"/><stop offset="1" stopColor="#7e98bc"/>
        </linearGradient>
        <linearGradient id="floor" x2=".6" y2="1">
          <stop stopColor="#a1bbd9"/><stop offset=".45" stopColor="#e1ecf9"/><stop offset="1" stopColor="#f8fbff"/>
        </linearGradient>
        <linearGradient id="window" x2=".9" y2="1">
          <stop stopColor="#8baedf"/><stop offset=".6" stopColor="#caedff"/><stop offset="1" stopColor="#fff"/>
        </linearGradient>
        <linearGradient id="glass" x2=".2" y2="1">
          <stop stopColor="#77cbff" stopOpacity=".7"/><stop offset="1" stopColor="#568adc" stopOpacity=".2"/>
        </linearGradient>
        <linearGradient id="wall" x2="0" y2="1">
          <stop stopColor="#fcfeff"/><stop offset="1" stopColor="#c5d5e8"/>
        </linearGradient>
        <pattern id="tiles" width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M38 0H0V38" fill="none" stroke="#7894c0" opacity=".27"/>
        </pattern>
        <pattern id="units" width="34" height="10" patternUnits="userSpaceOnUse">
          <path fill="#294461" d="M0 0h34v8H0z"/><path stroke="#78ecff" strokeWidth="2" d="M3 4h3m2 0h2"/>
          <path stroke="#112848" strokeWidth="3" d="M14 4h16"/>
        </pattern>
        <g id="rack">
          <path fill="#183055" opacity=".16" d="M-41 0l44 22 54-27-44-22z"/>
          <path fill="#142845" d="M-36 0v-83l36 18V18z"/>
          <path fill="#395780" d="M0 18v-83l32-16V2z"/>
          <path fill="#617ea1" d="M-36-83l32-16 36 18L0-65z"/>
          <path fill="#345174" d="M-24-83l19-9 24 12-19 9z"/>
          <rect x="-34" y="-62" width="32" height="77" transform="skewY(26.565)" fill="url(#units)"/>
          <path stroke="#7793b5" opacity=".6" d="M4 13v-75l24-12V1z" fill="none"/>
        </g>
        <g id="plant">
          <ellipse cx="5" rx="20" ry="8" fill="#466181" opacity=".16"/>
          <path d="M-13-22h26L10 0Q0 8-10 0Z" fill="url(#wall)"/>
          <ellipse rx="13" ry="6" cy="-22" fill="#97afbf"/>
          <path fill="#176c71" d="M0-19Q-20-20-22-46Q-3-40 0-19M0-19Q-13-44 4-65Q15-41 0-19"/>
          <path fill="#26aa94" d="M0-20Q-11-33-8-55Q5-47 0-20M0-20Q4-47 21-48Q18-25 0-20"/>
          <path fill="#67d5ab" d="M0-20Q-14-36-22-33Q-18-20 0-20M0-19Q14-41 24-33Q12-19 0-19"/>
        </g>
        <g id="seat">
          <ellipse rx="19" ry="9" fill="#3b5579" opacity=".2"/>
          <path stroke="#233f69" strokeWidth="3" d="M0 1v-21M-12 6l24-12M-12-6L12 6"/>
          <path fill="#1c49ac" d="M-18-16v-6l18-9 18 9v6L0-7z"/>
          <path fill="#628ffb" d="M-18-22l18-9 18 9-18 9z"/>
          <path fill="#386de2" d="M0-10v-23q0-5 5-7l14-7q4-1 4 4v18q0 5-5 7z"/>
        </g>
        <g id="station">
          <path fill="#536f97" opacity=".17" d="M-20 8l47 24 66-33-47-24z"/>
          <path fill="#90aacc" d="M-15-26v30l32 16v-30zM43-55v30l32 16v-30z"/>
          <path fill="#fff" d="M17 20v-30l4-2v30zM75-9v-30l4-2v30z"/>
          <path fill="#adc4df" d="M-20-25v-5l40 20 64-32v5L20-5z"/>
          <path fill="#fff" d="M-20-30l64-32 40 20-64 32z"/>
          <path fill="#6a809f" d="M12-40l13-6 10 5-13 6zM22-41v-15l4-2v15zM27-29l20-10 8 4-20 10z"/>
          <path fill="#142c4f" d="M5-39v-25l33-16v25z"/>
          <path fill="#3770de" d="M7-43v-20l29-14v20z"/>
          <path stroke="#a1dfff" strokeWidth="2" d="M11-60l14-7m-14 11 20-10m-20 14 9-4"/>
          <use href="#seat" x="61" y="12"/>
        </g>
        <g id="gate">
          <path fill="#829fc5" d="M-21-26V0l10 5v-26z"/>
          <path fill="#244375" d="M-11 5v-26l33-16v26z"/>
          <path fill="#f3f9ff" d="M-21-26l33-16 10 5-33 16z"/>
          <path stroke="#1bd2a0" strokeWidth="3" d="M-12-25l8-4"/>
        </g>
        <g id="camera">
          <path d="M0-14v16l12 6" fill="none" stroke="#385682" strokeWidth="5"/>
          <path fill="#fdfefe" d="M2-4l11-6 23 12-12 6z"/>
          <path fill="#94abd0" d="M2-4v12l22 12V8z"/>
          <path fill="#233f68" d="M24 8l12-6v12l-12 6z"/>
          <ellipse fill="#78cdff" cx="30" cy="11" rx="3" ry="4"/>
        </g>
      </defs>

      {/* Основание и плитка */}
      <path fill="#375998" opacity=".09" d="M6 279L330 117l324 162-324 162z"/>
      <path fill="#5277ad" d="M30 248v21l300 150 300-150v-21z"/>
      <path fill="url(#slab)" d="M30 248v18l300 150v-18z"/>
      <path fill="#94afd1" d="M330 398v18l300-150v-18z"/>
      <path fill="url(#floor)" stroke="#fff" strokeWidth="2" d="M30 248L330 98l300 150-300 150z"/>
      <path transform="matrix(1 .5 -1 .5 330 98)" fill="url(#tiles)" d="M0 0h300v300H0z"/>
      <path d="M30 257l300 150 300-150" stroke="#e1edff" strokeWidth="1.5" fill="none"/>

      {/* Панорамные окна и несущие стены */}
      <path d="M30 248v-92L330 6v92z" fill="url(#wall)"/>
      <path d="M330 6v92l300 150v-92z" fill="#b3c9e6"/>
      <path d="M30 156L330 6l300 150-10 5L330 16 40 161z" fill="#fff"/>
      <path d="M30 156l10 5v92l-10-5zM630 156l-10 5v92l10-5z" fill="#7898c2"/>
      <g transform="matrix(1 -.5 0 1 50 231)">
        <path d="M0 0v-63h260V0z" fill="url(#window)" stroke="#829fc4" strokeWidth="3"/>
        <path fill="#fff" opacity=".5" d="M9 0l31-62h21L30 0zm80 0 31-62h8L97 0zm91 0 31-62h28L208 0z"/>
        <path stroke="#fff" strokeWidth="5" d="M52 0v-63M104 0v-63M156 0v-63M208 0v-63M0-49h260"/>
        <path stroke="#97b1d4" d="M55 0v-63M107 0v-63M159 0v-63M211 0v-63"/>
        <path d="M0 0h261l9 9H9z" fill="#fff"/>
      </g>
      <path d="M344 101V34l97 49v66z" fill="#4174d9"/>
      <g transform="matrix(1 .5 0 1 357 55)" fill="#eef6ff">
        <path d="M0 0h70v4H0zm0 10h45v3H0zm0 10h56v3H0z"/>
        <path d="M0 35h8v4H0zm12-5h8v9h-8zm12-5h8v14h-8z" fill="#a5d9ff"/>
      </g>
      <use href="#plant" x="319" y="127"/>
      <use href="#station" x="216" y="181"/>
      <use href="#station" x="136" y="221"/>
      <use href="#plant" x="81" y="245"/>
      <use href="#camera" x="52" y="168"/>
      {/* Серверная */}
      <path d="M365 197l114-57 139 70-114 57z" fill="#506d99" opacity=".2"/>
      <use href="#rack" x="454" y="185"/>
      <use href="#rack" x="499" y="207.5"/>
      <use href="#rack" x="544" y="230"/>
      <path d="M366 201v-72l131 65v73zM497 194l101-51v73l-101 51z" fill="url(#glass)" stroke="#6b91bf" strokeWidth="2"/>
      <path d="M369 131l128 64 100-50M410 151v72m44-50v72m87-72v72" stroke="#f4fbff" strokeWidth="3" fill="none"/>
      <path fill="#fff" opacity=".27" d="M393 145l18 9-28 55-14-7zM471 183l10 5-29 54-11-6z"/>
      <use href="#camera" transform="translate(610 170) scale(-1 1)"/>
      {/* Стеклянная перегородка, стойка и вход */}
      <path d="M127 291v-61l182-91v61z" fill="url(#glass)" stroke="#84a9d8" strokeWidth="2"/>
      <path d="M127 230l182-91M186 201v60m60-90v60" fill="none" stroke="#fff" strokeWidth="3"/>
      <path fill="#8da8cb" opacity=".32" d="M201 294l103-51 64 32-103 52z"/>
      <use href="#seat" x="269" y="270"/>
      <path fill="#95acca" d="M230 276v24l42 21v-24z"/>
      <path fill="url(#wall)" d="M272 297l86-43v24l-86 43z"/>
      <path fill="#fff" d="M230 276l86-43 42 21-86 43z"/>
      <path d="M279 305l70-35" stroke="#3471ec" strokeWidth="5"/>
      <path d="M260 274l24-12 10 5-24 12z" fill="#708cae"/>
      <path d="M270 271v-20l30-15v20z" fill="#233c63"/>
      <use href="#plant" x="211" y="310"/>
      <use href="#plant" x="535" y="277"/>
      <use href="#gate" x="362" y="360"/>
      <use href="#gate" x="410" y="336"/>
      <use href="#gate" x="458" y="312"/>
      <path fill="#629ef4" opacity=".6" d="M410 308l22-11v20l-22 11zM458 284l-23 12v20l23-12z"/>
      <path fill="#fff" d="M375 379l-3-12 23 4-9 2 6 3-6 3-6-3z"/>
    </svg>
  );
}
