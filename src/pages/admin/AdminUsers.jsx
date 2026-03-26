import { useState, useEffect } from 'react'
import { Search, Filter, Loader2 } from 'lucide-react'
import { firebaseClient } from '../../lib/firebaseClient'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [charities, setCharities] = useState({})
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch charities for name mapping
        const { data: cSnap, error: cErr } = await firebaseClient.from('charities').select('*')
        if (cErr) throw cErr
        
        const cMap = {}
        if (cSnap) {
          cSnap.forEach(d => { cMap[d.id] = d.name })
        }
        setCharities(cMap)

        // Fetch users and sort locally to avoid missing created_at exclusion
        const { data: uSnap, error: uErr } = await firebaseClient.from('users').select('*')
        if (uErr) throw uErr
        
        const uList = (uSnap || [])
          .filter(ud => String(ud.role || 'user').toLowerCase() !== 'admin')
          .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
        setUsers(uList)
      } catch (e) {
        console.error(e)
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  const filtered = users.filter(u => {
    const statusLabel = u.is_subscription_active ? 'Active' : 'Lapsed'
    
    // Safety check just in case name or email is undefined
    const uName = u.name || ''
    const uEmail = u.email || ''
    
    const matchSearch = uName.toLowerCase().includes(search.toLowerCase()) || uEmail.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || statusLabel === filter
    return matchSearch && matchFilter
  })

  if (loading) return <div style={{padding:60, display:'flex', justifyContent:'center'}}><Loader2 className="spin" /></div>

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
            {filtered.length === 0 && <tr><td colSpan="7" style={{textAlign:'center', color:'var(--muted)', padding:20}}>No users found.</td></tr>}
            {filtered.map((u, i) => {
              const statusLabel = u.is_subscription_active ? 'Active' : 'Lapsed'
              const scoresCount = Array.isArray(u.scores) ? u.scores.length : 0
              const joinDate = u.created_at ? new Date(u.created_at).toLocaleDateString() : 'Unknown'
              const charityName = charities[u.active_charity_id] || 'Pending'
              
              return (
                <tr key={i}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: 'var(--accent-dim)', color: 'var(--accent)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.8rem', fontFamily: 'var(--font-head)', flexShrink: 0
                      }}>
                        {u.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{u.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.82rem', textTransform: 'capitalize' }}>{u.plan_type}</div>
                    <div style={{ fontSize: '0.75rem', color: u.credits > 0 ? 'var(--accent)' : 'var(--muted)' }}>
                      {u.credits || 0} credits
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${u.is_subscription_active ? 'badge-green' : 'badge-muted'}`}>{statusLabel}</span>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>{charityName}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {Array.from({length: 5}).map((_, j) => (
                        <div key={j} style={{ width: 8, height: 8, borderRadius: '50%', background: j < scoresCount ? 'var(--accent)' : 'var(--border)' }} />
                      ))}
                    </div>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{joinDate}</td>
                  <td>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '6px 12px' }}>Edit</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
