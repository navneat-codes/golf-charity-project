import { useState } from 'react'
import { Plus, Trash2, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { db } from '../../lib/firebase'
import { doc, updateDoc } from 'firebase/firestore'

export default function ScoresPage() {
  const { userProfile, currentUser } = useAuth()
  
  // Normalize scores: remove any 0s from old initialization
  const scores = (userProfile?.scores || []).filter(s => typeof s === 'number' && s > 0)
  
  const [newScore, setNewScore] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const handleAddScore = async () => {
    const v = parseInt(newScore)
    if (isNaN(v) || v < 1 || v > 45) return
    setIsUpdating(true)

    try {
      let updated = [v, ...scores]
      // Keep only 5 most recent
      if (updated.length > 5) updated = updated.slice(0, 5)

      await updateDoc(doc(db, 'users', currentUser.uid), {
        scores: updated
      })
      // The local userProfile state will technically be stale until next login or if we artificially mutate it.
      // But for this simple app, we can just reload the page or update the local state.
      // Easiest is to force a reload for now to sync perfectly.
      window.location.reload()
    } catch (e) {
      console.error(e)
      alert("Failed to save score.")
      setIsUpdating(false)
    }
  }

  const handleDeleteScore = async (indexToRemove) => {
    setIsUpdating(true)
    try {
      const updated = scores.filter((_, i) => i !== indexToRemove)
      await updateDoc(doc(db, 'users', currentUser.uid), {
        scores: updated
      })
      window.location.reload()
    } catch (e) {
      console.error(e)
      alert("Failed to delete score.")
      setIsUpdating(false)
    }
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>My Scores</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Enter your most recent Stableford points to generate your lottery numbers.</p>
      </div>

      {scores.length < 5 && (
        <div style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 12, marginBottom: 24, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <AlertTriangle color="#ef4444" size={20} style={{marginTop: 2}} />
          <div>
            <div style={{ fontWeight: 600, color: '#ef4444', marginBottom: 4 }}>Insufficient Scores</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>You must log exactly 5 valid scores before your numbers are entered into the monthly draw. You currently have {scores.length}/5.</div>
          </div>
        </div>
      )}

      {scores.length === 5 && (
        <div style={{ padding: '16px', background: 'rgba(0, 255, 136, 0.1)', border: '1px solid rgba(0, 255, 136, 0.3)', borderRadius: 12, marginBottom: 24, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <CheckCircle color="var(--accent)" size={20} style={{marginTop: 2}} />
          <div>
            <div style={{ fontWeight: 600, color: 'var(--accent)', marginBottom: 4 }}>You're in the Draw!</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>You have 5 active scores logged. Your numbers are locked in for the upcoming draw. Adding a new score will replace your oldest one.</div>
          </div>
        </div>
      )}

      {/* Add score */}
      <div className="card card-accent" style={{ marginBottom: 28 }}>
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Log a Recent Score</h3>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: '1 1 200px' }}>
            <label className="form-label">Stableford Score (1–45)</label>
            <input
              className="input"
              type="number"
              min={1} max={45}
              placeholder="e.g. 34"
              value={newScore}
              onChange={e => setNewScore(e.target.value)}
            />
          </div>
          <button disabled={isUpdating || !newScore} className="btn btn-primary" onClick={handleAddScore} style={{ height: 48, minWidth: 140, justifyContent: 'center' }}>
            {isUpdating ? <Loader2 className="spin" size={18} /> : <><Plus size={18} /> Add Score</>}
          </button>
        </div>
        {parseInt(newScore) > 45 || parseInt(newScore) < 1 && newScore !== '' ? (
          <div style={{ marginTop: 10, fontSize: '0.82rem', color: '#ef4444' }}>Score must be between 1 and 45.</div>
        ) : null}
      </div>

      {/* Scores list */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Your Active Numbers</h3>
          <span className="badge badge-accent">{scores.length}/5 slots filled</span>
        </div>
        
        {scores.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', border: '1px dashed var(--border)', borderRadius: 12, color: 'var(--muted)' }}>
            No scores logged yet. Add your first score above.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {scores.map((score, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px', background: 'var(--bg)', borderRadius: 12,
                border: `1px solid ${i === 0 ? 'rgba(0,255,136,0.3)' : 'var(--border)'}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  {/* Number ball */}
                  <div style={{
                    width: 52, height: 52, borderRadius: 12, flexShrink: 0,
                    background: i === 0 ? 'var(--accent)' : 'var(--accent-dim)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.4rem',
                    color: i === 0 ? '#000' : 'var(--accent)', boxShadow: i===0 ? '0 4px 12px rgba(0,255,136,0.2)' : 'none'
                  }}>
                    {score}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{i === 0 ? 'Latest Score' : `Score #${i + 1}`}</div>
                    {i === scores.length - 1 && scores.length === 5 && <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>(Next to be replaced)</div>}
                  </div>
                </div>

                <button 
                  disabled={isUpdating}
                  onClick={() => handleDeleteScore(i)}
                  style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: 8, borderRadius: 8, transition: '0.2s' }}
                  onMouseOver={(e) => {e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.color = '#ef4444'}}
                  onMouseOut={(e) => {e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--muted)'}}
                  title="Remove Score"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
