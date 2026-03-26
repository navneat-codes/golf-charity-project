import { useState, useEffect } from 'react'
import { Upload, CheckCircle, Clock, Loader2, Trophy } from 'lucide-react'
import { firebaseClient } from '../../lib/firebaseClient'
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
        const { data: dSnap, error } = await firebaseClient
          .from('draws')
          .select('*')
          .order('created_at', { ascending: false })
        
        if (error) throw error

        const calculatedWinnings = []
        if (dSnap) {
          dSnap.forEach(d => {
            const winningNums = d.winning_numbers || []
            
            // Find user's historical snapshot in this draw
            const myEntry = (d.participants || []).find(p => p.email === userProfile?.email)
            
            if (!myEntry) {
              // User did not participate in this draw
              calculatedWinnings.push({
                id: d.id,
                month: d.month,
                match: 'Did Not Enter',
                prize: '—',
                status: d.status,
                scores: [],
                winning: winningNums,
                matchCount: 0
              })
              return;
            }

            const matchCount = myEntry.matchCount || 0
            const historicalScores = myEntry.scores || []
            
            let matchLabel = 'No Match'
            if (matchCount > 2) matchLabel = `${matchCount}-Number Match`
            
            calculatedWinnings.push({
              id: d.id,
              month: d.month,
              match: matchLabel,
              prize: matchCount > 2 ? 'Winner' : '—', // Basic placeholder
              status: d.status,
              scores: historicalScores,
              winning: winningNums,
              matchCount
            })
          })
        }
        setWinnings(calculatedWinnings)
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    loadDraws()
  }, [userProfile])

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
          <div key={d.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <span className={`badge ${statusStyle[d.status] || 'badge-muted'}`}>{d.status}</span>
                <span style={{ fontWeight: 600 }}>{d.month}</span>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4 }}>Your Numbers</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {(d.scores && d.scores.length > 0 ? d.scores : [0,0,0,0,0]).map((num, idx) => (
                      <div key={idx} style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--bg-card2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 600, color: d.winning.includes(num) ? 'var(--accent)' : 'var(--text)' }}>
                        {num || '-'}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4 }}>Winning Numbers</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {d.winning.map((num, idx) => (
                      <div key={idx} style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>
                        {num}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.4rem', color: d.matchCount > 2 ? 'var(--gold)' : 'var(--muted)' }}>
                {d.match}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text)', fontWeight: 600 }}>{d.prize}</div>
              
              {d.matchCount > 2 && (
                <button className="btn btn-outline btn-sm" style={{ marginTop: 12, padding: '6px 14px' }}>
                  <Upload size={14} /> Upload Proof
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
