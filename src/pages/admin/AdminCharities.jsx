import { useState } from 'react'
import { Plus, Edit2, Trash2, Heart, X } from 'lucide-react'

const charities = [
  { id: 1, name: 'Cancer Research UK', cat: 'Health', members: 1240, raised: '£48,200', active: true },
  { id: 2, name: 'Mind Mental Health', cat: 'Wellbeing', members: 890, raised: '£31,500', active: true },
  { id: 3, name: "St. Jude's Children", cat: 'Children', members: 720, raised: '£27,800', active: true },
  { id: 4, name: 'Macmillan Cancer', cat: 'Health', members: 680, raised: '£24,100', active: true },
  { id: 5, name: 'British Heart Foundation', cat: 'Health', members: 560, raised: '£19,700', active: false },
]

export default function AdminCharities() {
  const [showForm, setShowForm] = useState(false)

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
              <input className="input" placeholder="Organisation name" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="select">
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
            <button className="btn btn-primary">Save Charity</button>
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
                <td style={{ fontSize: '0.85rem' }}>{c.members.toLocaleString()}</td>
                <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{c.raised}</td>
                <td>
                  <span className={`badge ${c.active ? 'badge-green' : 'badge-muted'}`}>
                    {c.active ? 'Active' : 'Hidden'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline btn-sm"><Edit2 size={12} /> Edit</button>
                    <button className="btn btn-outline btn-sm" style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}>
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
