import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Target, Trophy, Heart, TrendingUp, Clock, ArrowRight, Zap, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { db } from '../../lib/firebase'
import { collection, query, orderBy, getDocs, limit } from 'firebase/firestore'

export default function DashboardOverview() {
  const { userProfile } = useAuth()
  const scores = (userProfile?.scores || []).filter(s => typeof s === 'number' && s > 0)
  
  const [draws, setDraws] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDraws() {
      try {
        const dQuery = query(collection(db, 'draws'), orderBy('createdAt', 'desc'), limit(3))
        const dSnap = await getDocs(dQuery)
        const fetchedDraws = []
        dSnap.forEach(d => fetchedDraws.push({ id: d.id, ...d.data() }))
        setDraws(fetchedDraws)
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
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Your subscription is active. Next draw in 3 days.</p>
      </div>

      {/* Stat cards */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { icon: Target, label: 'Active Scores', value: `${scores.length}/5`, sub: scores.length===5?'Entered in draw':'Log more scores', color: 'var(--accent)' },
          { icon: Trophy, label: 'Total Winnings', value: 'Pending', sub: 'Calculated at month end', color: 'var(--gold)' },
          { icon: Heart, label: 'Charity Profile', value: userProfile?.chosenCharityId !== 'pending' ? 'Active' : 'Unset', sub: 'Linked to platform', color: '#ef4444' },
          { icon: TrendingUp, label: 'Draw Streak', value: userProfile?.isSubscriptionActive ? 'Active' : 'Paused', sub: 'Subscription status', color: 'var(--accent)' },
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
              <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>APRIL 2026 DRAW</span>
            </div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: '2.5rem', fontWeight: 800, marginBottom: 4 }}>3 Days</div>
            <div style={{ fontSize: '0.83rem', color: 'var(--muted)' }}>Your scores are entered. You're in the draw!</div>
            <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {scores.map((s, i) => (
                <div key={i} style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--bg)', border: '1px solid rgba(0,255,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontFamily: 'var(--font-head)', color: 'var(--accent)' }}>
                  {s}
                </div>
              ))}
              {scores.length === 0 && <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>No scores logged.</div>}
            </div>
          </div>

          {/* Draw history */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Recent Draws</h3>
              <Link to="/dashboard/winnings" className="btn btn-ghost btn-sm">All <ArrowRight size={14} /></Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {draws.map(d => {
                const isMatch = d.winningNumbers?.some(wn => scores.includes(wn))
                const matchCount = d.winningNumbers?.filter(wn => scores.includes(wn)).length || 0;
                
                return (
                  <div key={d.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{d.month}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                        {matchCount > 2 ? `${matchCount}-Match` : 'No significant match'}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: matchCount > 2 ? 'var(--accent)' : 'var(--muted)' }}>
                        {matchCount > 2 ? 'Winner!' : '—'}
                      </div>
                      <span className={`badge ${matchCount > 2 ? 'badge-green' : 'badge-muted'}`} style={{ marginTop: 4 }}>
                        {d.status}
                      </span>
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
