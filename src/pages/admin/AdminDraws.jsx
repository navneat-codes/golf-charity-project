import { useState } from 'react'
import { Play, Eye, CheckCircle, Shuffle, BarChart3 } from 'lucide-react'

const pastDraws = [
  { month: 'Mar 2026', mode: 'Random', pool: '£7,120', winning: [28,35,41,9,14], winners3: 14, winners4: 3, winners5: 0, status: 'Published' },
  { month: 'Feb 2026', mode: 'Weighted', pool: '£6,890', winning: [22,31,38,14,7], winners3: 11, winners4: 2, winners5: 1, status: 'Published' },
]

export default function AdminDraws() {
  const [mode, setMode] = useState('random')
  const [simResult, setSimResult] = useState(null)
  const [simRunning, setSimRunning] = useState(false)

  const runSim = () => {
    setSimRunning(true)
    setTimeout(() => {
      const nums = []
      while (nums.length < 5) {
        const n = Math.floor(Math.random() * 45) + 1
        if (!nums.includes(n)) nums.push(n)
      }
      setSimResult({ nums: nums.sort((a,b)=>a-b), winners3: Math.floor(Math.random()*20)+5, winners4: Math.floor(Math.random()*5), winners5: Math.random() > 0.85 ? 1 : 0 })
      setSimRunning(false)
    }, 1200)
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Draw Management</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Configure, simulate, and publish monthly draws.</p>
      </div>

      <div className="grid-2" style={{ gap: 24, marginBottom: 28 }}>
        {/* Configure Draw */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>April 2026 Draw</h3>

          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Draw Month</label>
            <input className="input" defaultValue="April 2026" />
          </div>

          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Draw Mode</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {['random', 'weighted'].map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`btn btn-sm ${mode === m ? 'btn-ghost' : 'btn-outline'}`}
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  {m === 'random' ? <><Shuffle size={14} /> Random</> : <><BarChart3 size={14} /> Weighted</>}
                </button>
              ))}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 8 }}>
              {mode === 'random' ? 'Pure lottery — equal probability for all numbers 1–45.'
                : 'Numbers weighted by frequency across all active subscriber scores.'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={runSim} disabled={simRunning} style={{ flex: 1, justifyContent: 'center' }}>
              <Play size={15} /> {simRunning ? 'Simulating…' : 'Run Simulation'}
            </button>
          </div>
        </div>

        {/* Simulation Result */}
        <div className="card card-accent">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 16 }}>
            {simResult ? 'Simulation Result' : 'Simulation Preview'}
          </h3>
          {simResult ? (
            <>
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 8 }}>WINNING NUMBERS</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {simResult.nums.map((n, i) => (
                    <div key={i} style={{
                      width: 48, height: 48, borderRadius: 12,
                      background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem', color: '#000'
                    }}>{n}</div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
                {[['3-Match Winners', simResult.winners3], ['4-Match Winners', simResult.winners4], ['5-Match Winners', simResult.winners5]].map(([label, val]) => (
                  <div key={label}>
                    <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem', color: val > 0 ? 'var(--accent)' : 'var(--muted)' }}>{val}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{label}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-outline btn-sm" onClick={runSim}><Eye size={13} /> Re-simulate</button>
                <button className="btn btn-primary btn-sm"><CheckCircle size={13} /> Publish Results</button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--muted)' }}>
              <Shuffle size={36} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <div style={{ fontSize: '0.875rem' }}>Run a simulation to preview results before publishing.</div>
            </div>
          )}
        </div>
      </div>

      {/* Past Draws */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>Past Draws</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {pastDraws.map((d, i) => (
            <div key={i} style={{ padding: '18px', background: 'var(--bg)', borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.month} — {d.mode} Mode</div>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                    {d.winning.map((n, ni) => (
                      <div key={ni} style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-dim)', border: '1px solid rgba(0,255,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>{n}</div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 20 }}>
                    {[[d.winners3, '3-match'],[d.winners4, '4-match'],[d.winners5, '5-match']].map(([v, l]) => (
                      <div key={l}><span style={{ fontWeight: 700 }}>{v}</span> <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{l}</span></div>
                    ))}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--gold)', marginBottom: 8 }}>{d.pool}</div>
                  <span className="badge badge-green">{d.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
