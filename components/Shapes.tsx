/* Animated brand graphic elements ("molecule" dots and blobs from the brand manual). Decorative only. */
export default function Shapes({ variant = 'a' }: { variant?: 'a' | 'b' | 'c' }) {
  return (
    <div className={`shapes shapes-${variant}`} aria-hidden="true">
      <span className="sh sh1" />
      <span className="sh sh2" />
      <span className="sh sh3" />
      <span className="dot d-amber" />
      <span className="dot d-red" />
      <span className="dot d-aqua" />
      <span className="dot d-yellow" />
    </div>
  );
}
