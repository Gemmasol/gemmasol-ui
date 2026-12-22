/** A drawn picture for the stories, so they depend on no image file or service. Not in the package. */
export function Placeholder({ hue = "blue" }: { hue?: "blue" | "teal" | "purple" | "gray" }) {
  const colour = (step: number) => `var(--cds-color-${hue}-${step})`
  return (
    <svg aria-hidden="true" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="400" fill={colour(20)} />
      <circle cx="500" cy="110" r="56" fill={colour(10)} />
      <path d="M0 400V270l170-120 150 130 110-80 210 150v50Z" fill={colour(40)} />
      <path d="M0 400v-60l210-90 180 90 120-50 130 60v50Z" fill={colour(70)} />
    </svg>
  )
}
