/** Himalayan ridgeline divider. `color` is the background of the section that follows. */
export default function Ridge({ color = "var(--bg)" }) {
  return (
    <svg className="ridge" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true" style={{ color }}>
      <path className="ridge__far" d="M0 74 130 40l95 26 150-52 120 46 90-22 140 42 135-58 120 44 105-26 130 34 100-24 125 22v38H0Z" />
      <path className="ridge__near" d="M0 92 160 66l120 20 170-38 140 36 130-20 150 30 170-44 140 36 120-18 140 22v20H0Z" />
    </svg>
  );
}
