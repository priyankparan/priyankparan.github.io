export function HeroGraphic() {
  return (
    <div
      className="relative flex min-h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E5E4DF] bg-[#F3F2EE] p-8 lg:h-full"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full max-w-[440px]"
      >
        <rect x="24" y="24" width="432" height="292" rx="14" fill="#FAF9F7" stroke="#DFDDD7" strokeWidth="1.25" />

        <line x1="24" y1="68" x2="456" y2="68" stroke="#E5E4DF" strokeWidth="1" />
        <rect x="44" y="42" width="64" height="8" rx="4" fill="#141413" />
        <rect x="284" y="43" width="32" height="6" rx="3" fill="#B8B6AE" />
        <rect x="330" y="43" width="36" height="6" rx="3" fill="#B8B6AE" />
        <rect x="382" y="38" width="54" height="16" rx="5" fill="#1D4ED8" />

        <rect x="44" y="96" width="196" height="16" rx="4" fill="#141413" />
        <rect x="44" y="122" width="152" height="16" rx="4" fill="#141413" />
        <rect x="44" y="152" width="176" height="8" rx="4" fill="#9E9C94" />
        <rect x="44" y="168" width="144" height="8" rx="4" fill="#B8B6AE" />
        <rect x="44" y="194" width="84" height="24" rx="6" fill="#1D4ED8" />

        <rect x="268" y="96" width="168" height="122" rx="10" fill="#ECEAE3" stroke="#DFDDD7" strokeWidth="1" />
        <path d="M268 188L318 144L356 174L390 148L436 184V208C436 213.523 431.523 218 426 218H278C272.477 218 268 213.523 268 208V188Z" fill="#DFDDD5" />
        <circle cx="394" cy="128" r="14" fill="#1D4ED8" fillOpacity="0.16" />
        <circle cx="394" cy="128" r="6" fill="#1D4ED8" />

        <line x1="44" y1="244" x2="436" y2="244" stroke="#E5E4DF" strokeWidth="1" />
        <rect x="44" y="264" width="112" height="8" rx="4" fill="#2A2A28" />
        <rect x="44" y="280" width="94" height="6" rx="3" fill="#B8B6AE" />

        <rect x="184" y="264" width="112" height="8" rx="4" fill="#2A2A28" />
        <rect x="184" y="280" width="98" height="6" rx="3" fill="#B8B6AE" />

        <rect x="324" y="264" width="112" height="8" rx="4" fill="#2A2A28" />
        <rect x="324" y="280" width="88" height="6" rx="3" fill="#B8B6AE" />
      </svg>
    </div>
  );
}
