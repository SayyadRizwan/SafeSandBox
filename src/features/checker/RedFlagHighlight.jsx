import { useLanguage } from '../../context/LanguageContext.jsx'

export default function RedFlagHighlight({ text, highlights }) {
  const { t } = useLanguage()

  if (!text) return null
  if (!highlights?.length) {
    return (
      <div className="checker-highlight-box">
        <span className="eyebrow">{t.checkerHighlightTitle}</span>
        <p className="checker-highlighted-text" dir="auto">{text}</p>
      </div>
    )
  }

  const segments = []
  let cursor = 0

  highlights.forEach((span, index) => {
    if (span.start > cursor) {
      segments.push({ type: 'text', key: `t-${index}`, value: text.slice(cursor, span.start) })
    }
    segments.push({
      type: 'mark',
      key: `m-${index}`,
      value: text.slice(span.start, span.end),
      severity: span.severity,
    })
    cursor = span.end
  })

  if (cursor < text.length) {
    segments.push({ type: 'text', key: 't-end', value: text.slice(cursor) })
  }

  return (
    <div className="checker-highlight-box">
      <div className="checker-highlight-head">
        <span className="eyebrow">{t.checkerHighlightTitle}</span>
        <small>{t.checkerHighlightLegend}</small>
      </div>
      <p className="checker-highlighted-text" dir="auto">
        {segments.map((seg) =>
          seg.type === 'mark' ? (
            <mark key={seg.key} className={`red-flag-mark ${seg.severity}`}>
              {seg.value}
            </mark>
          ) : (
            <span key={seg.key}>{seg.value}</span>
          ),
        )}
      </p>
    </div>
  )
}
