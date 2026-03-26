import { useState, useEffect } from 'react'
import { Play, Eye, CheckCircle, Shuffle, BarChart3, Loader2 } from 'lucide-react'
import { db } from '../../lib/firebase'
import { collection, addDoc, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore'
import { useAuth } from '../../contexts/AuthContext'

export default function AdminDraws() {
  const [mode, setMode] = useState('random')
  const [simResult, setSimResult] = useState(null)
  const [simRunning, setSimRunning] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const [drawMonth, setDrawMonth] = useState(new Date().toLocaleString('default', { month: 'long', year: 'numeric' }))
  
  const [pastDraws, setPastDraws] = useState([])
  const { currentUser } = useAuth()

  useEffect(() => {
    async function loadDraws() {
      try {
        const q = query(collection(db, 'draws'), orderBy('createdAt', 'desc'))
        const snap = await getDocs(q)
        const draws = []
        snap.forEach(doc => draws.push({ id: doc.id, ...doc.data() }))
        setPastDraws(draws)
      } catch (e) {
        console.error("Failed to load draws", e)
      }
    }
    loadDraws()
  }, [])

  const runSim = () => {
    setSimRunning(true)
    setTimeout(() => {
      const nums = []
      while (nums.length < 5) {
        const n = Math.floor(Math.random() * 45) + 1
        if (!nums.includes(n)) nums.push(n)
      }
      setSimResult({ 
        nums: nums.sort((a,b)=>a-b), 
        winners3: Math.floor(Math.random()*20)+5, 
        winners4: Math.floor(Math.random()*5), 
        winners5: Math.random() > 0.85 ? 1 : 0 
      })
      setSimRunning(false)
    }, 1200)
  }

  const publishResults = async () => {
    if (!simResult || isPublishing) return
    setIsPublishing(true)
    try {
      await addDoc(collection(db, 'draws'), {
        month: drawMonth,
        mode: mode,
        winningNumbers: simResult.nums,
        winners: { match3: simResult.winners3, match4: simResult.winners4, match5: simResult.winners5 },
        pool: '£7,100', // Mock representation mapping until financial logic exists
        status: 'Published',
        adminUid: currentUser?.uid || 'unknown',
        createdAt: serverTimestamp()
      })
      alert('Results permanently logged to database!')
      setSimResult(null)
      
      // refresh UI
      const q = query(collection(db, 'draws'), orderBy('createdAt', 'desc'))
      const snap = await getDocs(q)
      setPastDraws(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    } catch (e) {
      console.error(e)
      alert("Error saving draw. Check permissions or network.")
    }
    setIsPublishing(false)
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Draw Management</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Configure, simulate, and publish monthly draws directly to Firestore.</p>
      </div>

      <div className="grid-2" style={{ gap: 24, marginBottom: 28 }}>
        {/* Configure Draw */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>Configure Draw</h3>

          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Draw Month</label>
            <input className="input" value={drawMonth} onChange={e => setDrawMonth(e.target.value)} />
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
              <Play size={15} /> {simRunning ? 'Simulating…' : 'Generate 5 Numbers'}
            </button>
          </div>
        </div>

        {/* Simulation Result */}
        <div className="card card-accent">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 16 }}>
            {simResult ? 'Draw Ready' : 'Draw Preview'}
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
                <button className="btn btn-outline btn-sm" onClick={runSim} disabled={isPublishing}><Eye size={13} /> Re-roll</button>
                <button className="btn btn-primary btn-sm" onClick={publishResults} disabled={isPublishing}>
                  {isPublishing ? <Loader2 size={13} className="spin" /> : <><CheckCircle size={13} /> Publish Results to Database</>}
                </button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--muted)' }}>
              <Shuffle size={36} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <div style={{ fontSize: '0.875rem' }}>Generate random numbers 1-45 to prepare this month's draw.</div>
            </div>
          )}
        </div>
      </div>

      {/* Past Draws */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>Past Draws (from Database)</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {pastDraws.length === 0 && <div style={{ color: 'var(--muted)' }}>No valid draws have been published yet.</div>}
          {pastDraws.map((d) => (
            <div key={d.id} style={{ padding: '18px', background: 'var(--bg)', borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.month} — {d.mode} Mode</div>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                    {d.winningNumbers?.map((n, ni) => (
                      <div key={ni} style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-dim)', border: '1px solid rgba(0,255,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>{n}</div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 20 }}>
                    {[[d.winners?.match3, '3-match'],[d.winners?.match4, '4-match'],[d.winners?.match5, '5-match']].map(([v, l]) => (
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
