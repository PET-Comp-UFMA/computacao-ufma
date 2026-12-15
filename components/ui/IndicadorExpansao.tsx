// Usado dentro de <details className="group">: aponta para baixo quando aberto.
export default function IndicadorExpansao({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`size-4 shrink-0 transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none ${className}`}
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  )
}
