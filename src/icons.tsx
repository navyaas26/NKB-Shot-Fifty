// Line icons for round buttons. Text glyphs such as "+" and "→" sit on the font's
// baseline, so they look off-centre inside a circle; these are centred on their box.
const paths = {
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  left: "M19 12H5M11 6l-6 6 6 6",
  right: "M5 12h14M13 6l6 6-6 6",
} as const;

export function Icon(props: { name: keyof typeof paths }) {
  return (
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
      stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d={paths[props.name]} />
    </svg>
  );
}
