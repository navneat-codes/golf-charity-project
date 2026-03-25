import { Link } from 'react-router-dom'
import { Target, Trophy, Heart, TrendingUp, Clock, ArrowRight, Zap } from 'lucide-react'

const scores = [
  { value: 32, date: 'Mar 22, 2026' },
  { value: 28, date: 'Mar 15, 2026' },
  { value: 35, date: 'Mar 8, 2026' },
  { value: 41, date: 'Feb 28, 2026' },
  { value: 22, date: 'Feb 19, 2026' },
]

const recentDraws = [
  { month: 'Feb 2026', result: '3-Match', prize: '£48.20', status: 'Paid' },
  { month: 'Jan 2026', result: 'No Match', prize: '—', status: '—' },
  { month: 'Dec 2025', result: '4-Match', prize: '£312.80', status: 'Paid' },
]

export default function DashboardOverview() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Dashboard</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Your subscription is active. Next draw in 3 days.</p>
      </div>

      {/* Stat cards */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { icon: Target, label: 'Active Scores', value: '5/5', sub: 'Next: Apr 28', color: 'var(--accent)' },
          { icon: Trophy, label: 'Total Winnings', value: '£361', sub: 'All-time', color: 'var(--gold)' },
          { icon: Heart, label: 'Charity Total', value: '£43.10', sub: 'Cancer Research UK', color: '#ef4444' },
          { icon: TrendingUp, label: 'Draw Streak', value: '5 months', sub: 'No missed entries', color: 'var(--accent)' },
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
                    {s.value}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 500 }}>Score #{i + 1}</div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--muted)' }}>{s.date}</div>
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
                  {s.value}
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentDraws.map(d => (
                <div key={d.month} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{d.month}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{d.result}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: d.prize !== '—' ? 'var(--accent)' : 'var(--muted)' }}>{d.prize}</div>
                    {d.status !== '—' && <span className="badge badge-green" style={{ marginTop: 4 }}>{d.status}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
