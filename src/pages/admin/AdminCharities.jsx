import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Heart, X, Loader2 } from 'lucide-react'
import { db } from '../../lib/firebase'
import { collection, query, getDocs, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore'

export default function AdminCharities() {
  const [showForm, setShowForm] = useState(false)
  const [charities, setCharities] = useState([])
  const [loading, setLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  
  // Form state
  const [newName, setNewName] = useState('')
  const [newCat, setNewCat] = useState('Health')

  const fetchCharities = async () => {
    try {
      const snap = await getDocs(query(collection(db, 'charities')))
      const list = []
      snap.forEach(d => list.push({ id: d.id, ...d.data() }))
      setCharities(list)
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchCharities()
  }, [])

  const handleAdd = async () => {
    if (!newName) return
    setIsAdding(true)
    try {
      await addDoc(collection(db, 'charities'), {
        name: newName,
        cat: newCat,
        createdAt: serverTimestamp()
      })
      setShowForm(false)
      setNewName('')
      await fetchCharities()
    } catch (e) { console.error(e); alert("Failed to add charity") }
    setIsAdding(false)
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this charity?")) return
    try {
      await deleteDoc(doc(db, 'charities', id))
      await fetchCharities()
    } catch (e) { console.error(e); alert("Failed to delete") }
  }

  if (loading) return <div style={{padding:60, display:'flex', justifyContent:'center'}}><Loader2 className="spin" /></div>

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Charity Management</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Add, edit, and manage charities available to subscribers.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Add Charity
        </button>
      </div>

      {/* Add Charity Form */}
      {showForm && (
        <div className="card card-accent" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>New Charity</h3>
            <button style={{ background: 'none', border: 'none', color: 'var(--muted)' }} onClick={() => setShowForm(false)}><X size={18} /></button>
          </div>
          <div className="grid-2" style={{ gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Charity Name</label>
              <input className="input" placeholder="Organisation name" value={newName} onChange={e=>setNewName(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="select" value={newCat} onChange={e=>setNewCat(e.target.value)}>
                {['Health', 'Children', 'Wellbeing', 'Elderly', 'Environment', 'Education'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Description</label>
              <textarea className="textarea" rows={3} placeholder="Short description of the charity's mission…" style={{ resize: 'vertical' }} />
            </div>
            <div className="form-group">
              <label className="form-label">Website URL</label>
              <input className="input" placeholder="https://charity.org" />
            </div>
            <div className="form-group">
              <label className="form-label">Region</label>
              <input className="input" placeholder="e.g. UK-Wide, Global" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
            <button className="btn btn-primary" onClick={handleAdd} disabled={isAdding}>
              {isAdding ? <Loader2 className="spin" size={14} /> : 'Save Charity'}
            </button>
            <button className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Charities Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Charity</th>
              <th>Category</th>
              <th>Supporters</th>
              <th>Total Raised</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {charities.length === 0 && <tr><td colSpan="6" style={{textAlign:'center', color:'var(--muted)', padding:20}}>No charities added yet.</td></tr>}
            {charities.map((c) => (
              <tr key={c.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Heart size={15} color="var(--accent)" />
                    </div>
                    <span style={{ fontWeight: 500, fontSize: '0.88rem' }}>{c.name}</span>
                  </div>
                </td>
                <td style={{ fontSize: '0.83rem', color: 'var(--muted)' }}>{c.cat}</td>
                <td style={{ fontSize: '0.85rem' }}>Dynamic</td>
                <td style={{ fontWeight: 600, color: 'var(--accent)' }}>Pending</td>
                <td>
                  <span className={`badge badge-green`}>Active</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => handleDelete(c.id)} className="btn btn-outline btn-sm" style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}>
                      <Trash2 size={12} />
                    </button>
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
