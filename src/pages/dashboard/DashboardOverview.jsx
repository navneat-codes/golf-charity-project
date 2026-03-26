import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Target, Trophy, Heart, TrendingUp, Clock, ArrowRight, Zap, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { firebaseClient } from '../../lib/firebaseClient'
import { recordUserStatsSnapshot } from '../../lib/userStats'

export default function DashboardOverview() {
  const { userProfile } = useAuth()
  const scores = (userProfile?.scores || []).filter(s => typeof s === 'number' && s > 0)
  
  const [draws, setDraws] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDraws() {
      try {
        const { data: fetchedDraws, error } = await firebaseClient
          .from('draws')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(3)
          
        if (error) throw error
        setDraws(fetchedDraws || [])
        if (userProfile?.id) {
          await recordUserStatsSnapshot(userProfile, fetchedDraws || [])
        }
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    loadDraws()
  }, [])

  if (loading) return <div style={{padding:60, display:'flex', justifyContent:'center'}}><Loader2 className="spin" /></div>
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Dashboard</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
          {userProfile?.credits > 0 ? `Your subscription is active. ${userProfile.credits} credits remaining.` : 'Your subscription has expired.'}
        </p>
      </div>

      {userProfile?.credits === 0 && (
        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', padding: '24px', borderRadius: '12px', marginBottom: '28px', textAlign: 'center' }}>
          <h2 style={{ color: '#ef4444', fontFamily: 'var(--font-head)', fontWeight: 800, marginBottom: 8, fontSize: '1.4rem' }}>Credits Exhausted</h2>
          <p style={{ color: 'var(--text)', marginBottom: 20, fontSize: '0.9rem' }}>Your pre-paid draw credits have dropped to 0. You will <strong>not</strong> be entered into the upcoming draw.</p>
          <Link to="/dashboard/profile" className="btn btn-primary" style={{ display: 'inline-flex', background: '#ef4444', color: '#fff' }}>Renew Subscription</Link>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { icon: Target, label: 'Active Scores', value: `${scores.length}/5`, sub: scores.length===5?'Entered in draw':'Log more scores', color: 'var(--accent)' },
          { icon: Trophy, label: 'Total Winnings', value: `£${(userProfile?.totalWinnings || 0).toFixed(2)}`, sub: 'Calculated at month end', color: 'var(--gold)' },
          { icon: Heart, label: 'Charity Profile', value: userProfile?.activeCharityId && userProfile?.activeCharityId !== 'pending' ? 'Active' : 'Unset', sub: 'Linked to platform', color: '#ef4444' },
          { icon: TrendingUp, label: 'Draw Streak', value: userProfile?.credits > 0 ? 'Active' : 'Expired', sub: `${userProfile?.credits || 0} Credits Left`, color: userProfile?.credits > 0 ? 'var(--accent)' : '#ef4444' },
        ].map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 500 }}>{label}</span>
              <Icon size={18} color={color} />
            </div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.6rem', color, marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 24 }}>
        {/* Current Scores */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>My Active Scores</h3>
            <Link to="/dashboard/scores" className="btn btn-ghost btn-sm">Edit <ArrowRight size={14} /></Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {scores.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: i === 0 ? 'var(--accent)' : 'var(--accent-dim)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1rem',
                    color: i === 0 ? '#000' : 'var(--accent)'
                  }}>
                    {s}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 500 }}>Score #{i + 1}</div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--muted)' }}>Logged entry</div>
                  </div>
                </div>
                {i === 0 && <span className="badge badge-accent">Latest</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Draws */}
        <div>
          {/* Countdown */}
          <div className="card card-accent" style={{ marginBottom: 20, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 10 }}>
              <Clock size={16} color="var(--accent)" />
              <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>NEXT DRAW</span>
            </div>
            {scores.length === 5 ? (
              <>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '2.5rem', fontWeight: 800, marginBottom: 4 }}>Ready</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--muted)' }}>Your 5 scores are locked in for the upcoming draw!</div>
              </>
            ) : (
              <>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '2.5rem', fontWeight: 800, marginBottom: 4 }}>{5 - scores.length} <span style={{fontSize:'1.2rem', fontWeight: 500}}>Left</span></div>
                <div style={{ fontSize: '0.83rem', color: 'var(--muted)' }}>Log {5 - scores.length} more scores to qualify for the next draw.</div>
              </>
            )}
            <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[0, 1, 2, 3, 4].map(idx => (
                <div key={idx} style={{ 
                  width: 40, height: 40, borderRadius: 10, background: scores[idx] ? 'var(--bg)' : 'transparent', 
                  border: scores[idx] ? '1px solid rgba(0,255,136,0.3)' : '1px dashed var(--border)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontWeight: 800, fontFamily: 'var(--font-head)', color: scores[idx] ? 'var(--accent)' : 'var(--muted)' 
                }}>
                  {scores[idx] || '?'}
                </div>
              ))}
            </div>
          </div>

          {/* Draw history */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Recent Draws</h3>
              <Link to="/dashboard/winnings" className="btn btn-ghost btn-sm">All <ArrowRight size={14} /></Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {draws.map(d => {
                const myEntry = (d.participants || []).find(p => p.email === userProfile?.email)
                const matchCount = myEntry?.matchCount || 0
                const didParticipate = !!myEntry
                
                return (
                  <div key={d.id} style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '14px', background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{d.month}</div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                        {(d.winning_numbers || []).map((n, i) => {
                          const isMatch = didParticipate && (myEntry.scores || []).includes(n)
                          return (
                            <div key={i} style={{ width: 28, height: 28, borderRadius: 6, background: isMatch ? 'var(--accent)' : 'var(--accent-dim)', color: isMatch ? '#000' : 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800, fontFamily: 'var(--font-head)' }}>{n}</div>
                          )
                        })}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: matchCount >= 3 ? 'var(--gold)' : 'var(--muted)' }}>
                        {!didParticipate ? 'Did Not Enter' : matchCount >= 3 ? 'Winner!' : 'No prize'}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 4 }}>
                        {!didParticipate ? '—' : `${matchCount} Matches`}
                      </div>
                    </div>
                  </div>
                )
              })}
              {draws.length === 0 && <div style={{color:'var(--muted)', textAlign:'center', padding:20, fontSize:'0.85rem'}}>No draws have occurred yet.</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
