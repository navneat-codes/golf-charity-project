import { useState, useEffect } from 'react'
import { Upload, CheckCircle, Clock, Loader2, Trophy } from 'lucide-react'
import { db } from '../../lib/firebase'
import { collection, query, orderBy, getDocs } from 'firebase/firestore'
import { useAuth } from '../../contexts/AuthContext'

const statusStyle = {
  'Published': 'badge-green',
  'Archived': 'badge-muted',
}

export default function WinningsPage() {
  const { userProfile } = useAuth()
  const scores = (userProfile?.scores || []).filter(s => typeof s === 'number' && s > 0)
  
  const [winnings, setWinnings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDraws() {
      try {
        const dQuery = query(collection(db, 'draws'), orderBy('createdAt', 'desc'))
        const dSnap = await getDocs(dQuery)
        
        const calculatedWinnings = []
        dSnap.forEach(doc => {
          const d = doc.data()
          const winningNums = d.winningNumbers || []
          const matchCount = winningNums.filter(wn => scores.includes(wn)).length
          
          let matchLabel = 'No Match'
          if (matchCount > 2) matchLabel = `${matchCount}-Number Match`
          
          calculatedWinnings.push({
            id: doc.id,
            month: d.month,
            match: matchLabel,
            prize: matchCount > 2 ? 'Winner' : '—', // Basic placeholder
            status: d.status,
            scores: scores,
            winning: winningNums,
            matchCount
          })
        })
        setWinnings(calculatedWinnings)
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    loadDraws()
  }, [])

  if (loading) return <div style={{padding:60, display:'flex', justifyContent:'center'}}><Loader2 className="spin" /></div>
  
  const winsCount = winnings.filter(w => w.matchCount > 2).length

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Winnings</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Your complete draw history and prize winnings.</p>
      </div>

      {/* Summary */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {[
          { label: 'Total Winnings', value: 'Pending', color: 'var(--accent)' },
          { label: 'Draws Entered', value: winnings.length, color: 'var(--text)' },
          { label: 'Win Rate', value: winnings.length > 0 ? `${Math.round((winsCount / winnings.length) * 100)}%` : '0%', color: 'var(--gold)' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2.2rem', color, marginBottom: 6 }}>{value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Draw history */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {winnings.length === 0 && <div style={{padding:20, textAlign:'center', color:'var(--muted)'}}>No draws have occurred yet.</div>}
        {winnings.map((d, i) => (
          <div key={i} className="card">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>{d.month} Draw</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: 10 }}>{d.match}</div>
                {/* Score comparison */}
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 6 }}>YOUR SCORES (At time of match)</div>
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
                      {d.scores.length === 0 && <span style={{fontSize:'0.8rem', color:'var(--muted)'}}>None</span>}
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
                {d.matchCount > 2 && (
                  <div style={{ marginTop: 12 }}>
                    <button className="btn btn-primary btn-sm"><Upload size={14} /> Upload Proof Card</button>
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
