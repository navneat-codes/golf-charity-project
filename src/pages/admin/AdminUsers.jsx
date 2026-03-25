import { useState } from 'react'
import { Search, Filter } from 'lucide-react'

const users = [
  { name: 'Emma Thompson', email: 'emma@email.com', plan: 'Yearly', status: 'Active', charity: 'Cancer Research UK', joined: 'Jan 12, 2026', scores: 5 },
  { name: 'James Rodriguez', email: 'james@email.com', plan: 'Monthly', status: 'Active', charity: 'Mind Mental Health', joined: 'Feb 3, 2026', scores: 5 },
  { name: 'Sarah Chen', email: 'sarah@email.com', plan: 'Monthly', status: 'Lapsed', charity: 'Age UK', joined: 'Nov 8, 2025', scores: 3 },
  { name: 'Mike Williams', email: 'mike@email.com', plan: 'Yearly', status: 'Active', charity: 'Macmillan Cancer', joined: 'Dec 20, 2025', scores: 5 },
  { name: 'Lucy Patel', email: 'lucy@email.com', plan: 'Monthly', status: 'Cancelled', charity: 'WWF UK', joined: 'Oct 1, 2025', scores: 0 },
  { name: 'Tom Harrison', email: 'tom@email.com', plan: 'Monthly', status: 'Active', charity: 'British Heart Foundation', joined: 'Mar 10, 2026', scores: 4 },
]

export default function AdminUsers() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || u.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>User Management</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>View and manage all subscriber accounts.</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input className="input" style={{ paddingLeft: 40 }} placeholder="Search users…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['All', 'Active', 'Lapsed', 'Cancelled'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-ghost' : 'btn-outline'}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Charity</th>
              <th>Scores</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%',
                      background: 'var(--accent-dim)', color: 'var(--accent)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: '0.8rem', fontFamily: 'var(--font-head)', flexShrink: 0
                    }}>
                      {u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{u.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: '0.85rem' }}>{u.plan}</td>
                <td>
                  <span className={`badge ${u.status === 'Active' ? 'badge-green' : u.status === 'Lapsed' ? 'badge-yellow' : 'badge-red'}`}>
                    {u.status}
                  </span>
                </td>
                <td style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{u.charity}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, maxWidth: 60 }}>
                      <div style={{ width: `${(u.scores / 5) * 100}%`, height: '100%', background: 'var(--accent)', borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{u.scores}/5</span>
                  </div>
                </td>
                <td style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{u.joined}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline btn-sm">View</button>
                    <button className="btn btn-outline btn-sm" style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}>Suspend</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
