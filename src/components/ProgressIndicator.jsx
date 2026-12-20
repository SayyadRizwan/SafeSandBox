export default function ProgressIndicator({ value, label, className = '' }) {
  const percent = Math.max(0, Math.min(100, Number(value) || 0))
  return <div className={className} role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100" aria-label={label}><span style={{ width: `${percent}%` }}/></div>
}
