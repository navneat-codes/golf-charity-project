import { Upload, CheckCircle, Clock } from 'lucide-react'

const winnings = [
  { month: 'Mar 2026', match: 'No Match', prize: '—', status: 'No Win', scores: [32,28,35,41,22], winning: [11,7,19,3,41] },
  { month: 'Feb 2026', match: '3-Number Match', prize: '£48.20', status: 'Paid', scores: [29,28,35,38,22], winning: [28,35,22,14,7] },
  { month: 'Jan 2026', match: 'No Match', prize: '—', status: 'No Win', scores: [31,27,34,40,20], winning: [5,12,19,30,44] },
  { month: 'Dec 2025', match: '4-Number Match', prize: '£312.80', status: 'Paid', scores: [32,28,35,41,22], winning: [28,35,41,22,9] },
]

const statusStyle = {
  'Paid': 'badge-green',
  'No Win': 'badge-muted',
  'Pending Verification': 'badge-yellow',
}

export default function WinningsPage() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Winnings</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Your complete draw history and prize winnings.</p>
      </div>

      {/* Summary */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Winnings', value: '£361.00', color: 'var(--accent)' },
          { label: 'Draws Entered', value: '5', color: 'var(--text)' },
          { label: 'Win Rate', value: '40%', color: 'var(--gold)' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2.2rem', color, marginBottom: 6 }}>{value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Draw history */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {winnings.map((d, i) => (
          <div key={i} className="card">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>{d.month} Draw</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: 10 }}>{d.match}</div>
                {/* Score comparison */}
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 6 }}>YOUR SCORES</div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {d.scores.map((s, si) => {
                        const isMatch = d.winning.includes(s)
                        return (
                          <div key={si} style={{
                            width: 34, height: 34, borderRadius: 8,
                            background: isMatch ? 'var(--accent)' : 'var(--bg)',
                            border: `1px solid ${isMatch ? 'var(--accent)' : 'var(--border)'}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.8rem', fontWeight: 700,
                            color: isMatch ? '#000' : 'var(--muted)',
                          }}>
                            {s}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 6 }}>WINNING NUMBERS</div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {d.winning.map((w, wi) => (
                        <div key={wi} style={{
                          width: 34, height: 34, borderRadius: 8,
                          background: 'var(--gold-dim)', border: '1px solid rgba(245,200,66,0.25)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold)',
                        }}>
                          {w}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem', color: d.prize !== '—' ? 'var(--accent)' : 'var(--muted)', marginBottom: 8 }}>
                  {d.prize}
                </div>
                <span className={`badge ${statusStyle[d.status] || 'badge-muted'}`}>{d.status}</span>
                {d.status === 'Pending Verification' && (
                  <div style={{ marginTop: 12 }}>
                    <button className="btn btn-primary btn-sm"><Upload size={14} /> Upload Proof</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
