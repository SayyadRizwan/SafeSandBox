export default function ResultsPanel({ children, className = '' }) {
  return <section className={`results-panel ${className}`} aria-live="polite">{children}</section>
}
