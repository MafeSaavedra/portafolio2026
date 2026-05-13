const common = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

function IconUx() {
  return (
    <svg {...common} className="experience-icon__svg">
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 15l1.5-1.5L9 12" />
      <path d="M14 13h3" />
    </svg>
  )
}

function IconPlan() {
  return (
    <svg {...common} className="experience-icon__svg">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 12h6M9 16h4" />
      <path d="M11 19l1 1 2-2" />
    </svg>
  )
}

function IconDev() {
  return (
    <svg {...common} className="experience-icon__svg">
      <rect x="2" y="4" width="20" height="14" rx="2" />
      <path d="M2 8h20" />
      <path d="M8 17h8" />
      <path d="M9 13l-2 2 2 2M15 13l2 2-2 2" />
    </svg>
  )
}

const icons = {
  ux: IconUx,
  plan: IconPlan,
  dev: IconDev,
}

function ExperienceIcon({ name }) {
  const Cmp = icons[name] ?? IconUx
  return <Cmp />
}

export default ExperienceIcon
