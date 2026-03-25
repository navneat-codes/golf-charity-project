import { Users, DollarSign, Heart, Trophy, TrendingUp, Shuffle } from 'lucide-react'

const stats = [
  { icon: Users, label: 'Total Users', value: '12,847', change: '+234 this month', color: 'var(--accent)' },
  { icon: TrendingUp, label: 'Active Subs', value: '11,203', change: '87.2% active rate', color: 'var(--accent)' },
  { icon: DollarSign, label: 'Prize Pool (Apr)', value: '£8,342', change: '+£420 jackpot rollover', color: 'var(--gold)' },
  { icon: Heart, label: 'Charity Total', value: '£48,210', change: 'Across 24 charities', color: '#ef4444' },
]

const recentUsers = [
  { name: 'Emma Thompson', email: 'emma@example.com', plan: 'Yearly', status: 'Active', joined: 'Mar 24' },
  { name: 'James Rodriguez', email: 'james@example.com', plan: 'Monthly', status: 'Active', joined: 'Mar 23' },
  { name: 'Sarah Chen', email: 'sarah@example.com', plan: 'Monthly', status: 'Lapsed', joined: 'Mar 20' },
  { name: 'Mike Williams', email: 'mike@example.com', plan: 'Yearly', status: 'Active', joined: 'Mar 18' },
]

const recentDraws = [
  { month: 'Mar 2026', mode: 'Random', pool: '£7,120', winners: { 3: 14, 4: 3, 5: 0 }, status: 'Published' },
  { month: 'Feb 2026', mode: 'Weighted', pool: '£6,890', winners: { 3: 11, 4: 2, 5: 1 }, status: 'Published' },
]

export default function AdminOverview() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Admin Overview</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Platform analytics and quick-access management.</p>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {stats.map(({ icon: Icon, label, value, change, color }) => (
          <div key={label} className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 500 }}>{label}</span>
              <Icon size={18} color={color} />
            </div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.7rem', color, marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{change}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 24 }}>
        {/* Recent Signups */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Recent Signups</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Plan</th><th>Status</th></tr></thead>
            <tbody>
              {recentUsers.map((u, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{u.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Joined {u.joined}</div>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{u.plan}</td>
                  <td>
                    <span className={`badge ${u.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{u.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Draws */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Recent Draws</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {recentDraws.map((d, i) => (
              <div key={i} style={{ padding: '16px', background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{d.month}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{d.mode} Mode · Pool: {d.pool}</div>
                  </div>
                  <span className="badge badge-green">{d.status}</span>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                  {Object.entries(d.winners).map(([k, v]) => (
                    <div key={k} style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.2rem', color: k === '5' ? 'var(--gold)' : 'var(--accent)' }}>{v}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{k}-match</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
