import { useState } from 'react'
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react'

const initial = [
  { id: 1, value: 32, date: '2026-03-22' },
  { id: 2, value: 28, date: '2026-03-15' },
  { id: 3, value: 35, date: '2026-03-08' },
  { id: 4, value: 41, date: '2026-02-28' },
  { id: 5, value: 22, date: '2026-02-19' },
]

export default function ScoresPage() {
  const [scores, setScores] = useState(initial)
  const [newScore, setNewScore] = useState('')
  const [newDate, setNewDate] = useState('')
  const [editing, setEditing] = useState(null)
  const [editVal, setEditVal] = useState('')

  const addScore = () => {
    const v = parseInt(newScore)
    if (isNaN(v) || v < 1 || v > 45) return
    const updated = [{ id: Date.now(), value: v, date: newDate || new Date().toISOString().slice(0, 10) }, ...scores]
    setScores(updated.slice(0, 5))
    setNewScore('')
    setNewDate('')
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>My Scores</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Your 5 most recent Stableford scores (1–45). Adding a new score replaces the oldest.</p>
      </div>

      {/* Add score */}
      <div className="card card-accent" style={{ marginBottom: 28 }}>
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Add New Score</h3>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: '1 1 140px' }}>
            <label className="form-label">Score (1–45)</label>
            <input
              className="input"
              type="number"
              min={1} max={45}
              placeholder="e.g. 34"
              value={newScore}
              onChange={e => setNewScore(e.target.value)}
            />
          </div>
          <div className="form-group" style={{ flex: '1 1 160px' }}>
            <label className="form-label">Date Played</label>
            <input
              className="input"
              type="date"
              value={newDate}
              onChange={e => setNewDate(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={addScore} style={{ marginBottom: 1 }}>
            <Plus size={16} /> Add Score
          </button>
        </div>
        {parseInt(newScore) > 45 || parseInt(newScore) < 1 && newScore !== '' ? (
          <div style={{ marginTop: 10, fontSize: '0.82rem', color: '#ef4444' }}>Score must be between 1 and 45.</div>
        ) : null}
      </div>

      {/* Scores list */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Active Scores</h3>
          <span className="badge badge-accent">{scores.length}/5 slots used</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {scores.map((s, i) => (
            <div key={s.id} style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '14px 18px', background: 'var(--bg)', borderRadius: 12,
              border: `1px solid ${i === 0 ? 'rgba(0,255,136,0.25)' : 'var(--border)'}`,
            }}>
              {/* Number ball */}
              <div style={{
                width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                background: i === 0 ? 'var(--accent)' : 'var(--accent-dim)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.2rem',
                color: i === 0 ? '#000' : 'var(--accent)'
              }}>
                {editing === s.id ? (
                  <input
                    type="number" min={1} max={45}
                    value={editVal}
                    onChange={e => setEditVal(e.target.value)}
                    style={{ width: 44, background: 'none', border: 'none', fontSize: '1rem', fontWeight: 800, textAlign: 'center', color: i === 0 ? '#000' : 'var(--accent)', fontFamily: 'var(--font-head)', outline: 'none' }}
                  />
                ) : s.value}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>Score #{i + 1}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{s.date}</div>
              </div>

              {i === 0 && <span className="badge badge-accent">Latest</span>}
              {i === scores.length - 1 && scores.length >= 5 && <span className="badge badge-muted">Will be replaced next</span>}

              {/* Actions */}
              {editing === s.id ? (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary btn-sm" onClick={() => {
                    const v = parseInt(editVal)
                    if (v >= 1 && v <= 45) setScores(scores.map(sc => sc.id === s.id ? { ...sc, value: v } : sc))
                    setEditing(null)
                  }}><Check size={13} /></button>
                  <button className="btn btn-outline btn-sm" onClick={() => setEditing(null)}><X size={13} /></button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-outline btn-sm" onClick={() => { setEditing(s.id); setEditVal(String(s.value)) }}>
                    <Edit2 size={13} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 20, background: 'var(--bg-card2)', border: '1px solid var(--border)' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.75 }}>
          <strong style={{ color: 'var(--text)' }}>How scores work:</strong> Your 5 most recent scores (by date) are your active numbers for the monthly draw. When you add a 6th score, the oldest is automatically removed. Scores must be valid Stableford points (1–45).
        </div>
      </div>
    </div>
  )
}
