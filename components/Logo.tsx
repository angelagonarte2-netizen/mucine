/* Logo provisional: reemplázalo por el archivo oficial de Mucine. */
export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 40 56" aria-hidden="true" fill="none" stroke="currentColor">
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={22 - i * 0.8} cy="28" rx={2 + i * 4} ry={4 + i * 5.6} strokeWidth={1.6 + i * 0.35} />)}
      </svg>
      mucine
    </span>
  );
}
