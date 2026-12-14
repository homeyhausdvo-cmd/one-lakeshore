// src/components/FeatureTeaser.jsx
// Locked-feature preview card shown to admin for features that are not yet unlocked.

const CONTACT_EMAIL = '' // <-- put your email here, e.g. 'you@example.com'. Leave empty to hide the button.

export default function FeatureTeaser({ title, tagline, bullets, sampleHeaders, sampleRows }) {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `One Lakeshore – I'm interested in: ${title}`
  )}`

  return (
    <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <span style={{ fontSize: 22 }}>🔒</span>
        <h2 style={{ margin: 0 }}>{title}</h2>
        <span
          style={{
            marginLeft: 4,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.06em',
            padding: '3px 9px',
            borderRadius: 999,
            background: 'var(--primary-light)',
            color: 'var(--primary)',
          }}
        >
          PREVIEW · NOT YET ENABLED
        </span>
      </div>
      <div className="subtext" style={{ marginBottom: 16 }}>{tagline}</div>

      <div className="grid2">
        <div>
          <div className="title" style={{ marginBottom: 8 }}>What this adds</div>
          {bullets.map((b) => (
            <div key={b} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 14 }}>
              <span style={{ color: 'var(--primary)' }}>✓</span>
              <span>{b}</span>
            </div>
          ))}

          <div
            style={{
              marginTop: 18,
              padding: '12px 14px',
              background: 'var(--primary-light)',
              borderRadius: 8,
              fontSize: 13,
              color: 'var(--primary)',
            }}
          >
            This module is built and ready. It's switched off for now so the portal stays focused on
            guest registration and work permits. Interested? Let's discuss turning it on.
            {CONTACT_EMAIL && (
              <div style={{ marginTop: 10 }}>
                <a className="btn btn-primary" href={mailto} style={{ textDecoration: 'none', display: 'inline-block' }}>
                  Request this feature
                </a>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="title" style={{ marginBottom: 8 }}>Sample view (illustration only)</div>
          <div style={{ filter: 'blur(1.2px)', opacity: 0.85, pointerEvents: 'none', userSelect: 'none' }}>
            <table className="mini-table" style={{ width: '100%' }}>
              <thead>
                <tr>{sampleHeaders.map((h) => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {sampleRows.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
