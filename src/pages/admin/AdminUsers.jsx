import { useState, useEffect } from 'react'
import { Search, Filter, Loader2 } from 'lucide-react'
import { db } from '../../lib/firebase'
import { collection, query, getDocs, orderBy } from 'firebase/firestore'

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
        const cSnap = await getDocs(query(collection(db, 'charities')))
        const cMap = {}
        cSnap.forEach(d => { cMap[d.id] = d.data().name })
        setCharities(cMap)

        // Fetch users
        const uSnap = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc')))
        const uList = []
        uSnap.forEach(d => uList.push({ id: d.id, ...d.data() }))
        setUsers(uList)
      } catch (e) {
        console.error(e)
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  const filtered = users.filter(u => {
    const statusLabel = u.isSubscriptionActive ? 'Active' : 'Lapsed'
    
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
              const statusLabel = u.isSubscriptionActive ? 'Active' : 'Lapsed'
              const scoresCount = Array.isArray(u.scores) ? u.scores.length : 0
              const joinDate = u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Unknown'
              const charityName = charities[u.chosenCharityId] || 'Pending'
              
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
                        {(u.name || '?').split(' ').map(n => n?.[0]).join('')}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: '0.88rem' }}>{u.name || 'Unnamed'}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.85rem', textTransform: 'capitalize' }}>{u.planType || 'Unknown'}</td>
                  <td>
                    <span className={`badge ${statusLabel === 'Active' ? 'badge-green' : 'badge-yellow'}`}>
                      {statusLabel}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{charityName}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, maxWidth: 60 }}>
                        <div style={{ width: `${(scoresCount / 5) * 100}%`, height: '100%', background: 'var(--accent)', borderRadius: 3 }} />
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{scoresCount}/5</span>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{joinDate}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm">View</button>
                    </div>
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
