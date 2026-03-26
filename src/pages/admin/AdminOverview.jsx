import { useState, useEffect } from 'react'
import { Users, DollarSign, Heart, Trophy, TrendingUp, Shuffle, Loader2 } from 'lucide-react'
import { firebaseClient } from '../../lib/firebaseClient'
import { getLatestPlatformStats, recordPlatformStatsSnapshot } from '../../lib/platformStats'

export default function AdminOverview() {
  const [users, setUsers] = useState([])
  const [draws, setDraws] = useState([])
  const [snapshot, setSnapshot] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch users and sort locally to avoid Firestore missing-field exclusions
        const { data: uSnap, error: uErr } = await firebaseClient.from('users').select('*')
        if (uErr) throw uErr
        
        const fetchedUsers = (uSnap || [])
          .filter(ud => String(ud.role || 'user').toLowerCase() !== 'admin')
          .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
          .slice(0, 10)
        setUsers(fetchedUsers)

        // Fetch draws
        const { data: dSnap, error: dErr } = await firebaseClient.from('draws').select('*').order('created_at', { ascending: false }).limit(5)
        if (dErr) throw dErr
        
        setDraws(dSnap || [])

        // Always persist a fresh admin snapshot, then read the latest
        await recordPlatformStatsSnapshot('admin_overview_refresh')
        const statsDoc = await getLatestPlatformStats()
        setSnapshot(statsDoc)
      } catch (e) {
        console.error("Error fetching admin stats:", e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const activeCount = Number(snapshot?.active_users || 0)
  const rollover = Number(snapshot?.rollover_pool || 0)
  const exactPool = Number(snapshot?.live_prize_pool || 0)
  const totalUsers = Number(snapshot?.total_users || users.length)

  const stats = [
    { icon: Users, label: 'Total Users', value: totalUsers, change: 'Lifetime signups', color: 'var(--accent)' },
    { icon: TrendingUp, label: 'Currently Active', value: activeCount, change: 'Subscribers with credits', color: 'var(--accent)' },
    { icon: DollarSign, label: 'Jackpot Rollover', value: `£${rollover.toFixed(2)}`, change: 'Carried from past draws', color: 'var(--muted)' },
    { icon: Trophy, label: 'Live Prize Pool', value: `£${exactPool.toFixed(2)}`, change: 'Pre-calculated exactly', color: 'var(--gold)' },
  ]

  if (loading) return <div style={{display:'flex', justifyContent:'center', padding:50}}><Loader2 className="spin" /></div>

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
              {users.map((u, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{u.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{u.email}</div>
                  </td>
                  <td style={{ fontSize: '0.85rem', textTransform: 'capitalize' }}>{u.plan_type} ({u.credits || 0} left)</td>
                  <td>
                    <span className={`badge ${(typeof u.credits === 'number' && u.credits > 0) ? 'badge-green' : 'badge-red'}`}>
                      {(typeof u.credits === 'number' && u.credits > 0) ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
              {users.length === 0 && <tr><td colSpan="3" style={{textAlign:'center', color:'var(--muted)'}}>No users found.</td></tr>}
            </tbody>
          </table>
        </div>

        {/* Recent Draws */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Recent Draws</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {draws.map((d, i) => (
              <div key={i} style={{ padding: '16px', background: 'var(--bg)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{d.month}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{d.mode} Mode · Pool: {d.pool}</div>
                  </div>
                  <span className="badge badge-green">{d.status}</span>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                  {[['3', d.winners?.match3], ['4', d.winners?.match4], ['5', d.winners?.match5]].map(([k, v]) => (
                    <div key={k} style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.2rem', color: k === '5' ? 'var(--gold)' : 'var(--accent)' }}>{v ?? 0}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{k}-match</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {draws.length === 0 && <div style={{ color: 'var(--muted)', textAlign:'center' }}>No draws found.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
