import { useState, useEffect } from 'react'
import { Heart, ChevronDown, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { db } from '../../lib/firebase'
import { collection, query, getDocs, doc, updateDoc } from 'firebase/firestore'

export default function CharityPage() {
  const { userProfile, currentUser } = useAuth()
  
  const [charities, setCharities] = useState([])
  const [selectedCharityId, setSelectedCharityId] = useState(userProfile?.chosenCharityId || '')
  const [pct, setPct] = useState(12)
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    async function loadCharities() {
      try {
        const snap = await getDocs(query(collection(db, 'charities')))
        const cList = []
        snap.forEach(d => cList.push({ id: d.id, ...d.data() }))
        setCharities(cList)
        
        // Use existing if valid, otherwise select the first available charity dynamically
        if (!userProfile?.chosenCharityId || userProfile.chosenCharityId === 'pending') {
          if (cList.length > 0) setSelectedCharityId(cList[0].id)
        }
      } catch (e) { console.error(e) }
      setLoading(false)
    }
    loadCharities()
  }, [userProfile])

  const saveSettings = async () => {
    setIsSaving(true)
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), {
        chosenCharityId: selectedCharityId
      })
      alert("Charity settings updated successfully!")
    } catch (e) {
      console.error(e)
      alert("Failed to update charity.")
    }
    setIsSaving(false)
  }

  const current = charities.find(c => c.id === selectedCharityId)

  if (loading) return <div style={{padding:60, display:'flex', justifyContent:'center'}}><Loader2 className="spin" /></div>
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>My Charity</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Manage your charity selection and contribution percentage.</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Current charity */}
        <div className="card card-accent">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Heart size={24} color="var(--accent)" />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 4 }}>CURRENT CHARITY</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.1rem' }}>{current?.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{current?.cat}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Your contribution</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--accent)' }}>{pct}%</div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Monthly amount</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem' }}>£{(9.99 * pct / 100).toFixed(2)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Total donated</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--gold)' }}>Pending</div>
            </div>
          </div>
        </div>

        {/* Change settings */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Update Settings</h3>
          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Change Charity</label>
            <select className="select" value={selectedCharityId} onChange={e => setSelectedCharityId(e.target.value)}>
              {charities.length === 0 && <option value="">No charities available yet</option>}
              {charities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 20 }}>
            <label className="form-label">Contribution: {pct}% — £{(9.99 * pct / 100).toFixed(2)}/mo</label>
            <input type="range" min={10} max={50} value={pct} onChange={e => setPct(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--muted)' }}>
              <span>10% (minimum)</span><span>50%</span>
            </div>
          </div>
          <button disabled={charities.length === 0 || isSaving} className="btn btn-primary" onClick={saveSettings} style={{ width: '100%', justifyContent: 'center' }}>
            {isSaving ? <Loader2 className="spin" size={16} /> : 'Save Changes'}
          </button>
          <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 10 }}>Charity changes take effect from your next billing cycle.</p>
        </div>
      </div>

      {/* Donation History */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>Donation History</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Charity</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="4" style={{textAlign:'center', color:'var(--muted)', padding:20}}>No donations history yet.</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Independent donation */}
      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 12 }}>Make a One-Off Donation</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 20 }}>Support your chosen charity with an independent donation, outside your subscription.</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: '1 1 160px' }}>
            <label className="form-label">Amount (£)</label>
            <input className="input" type="number" min={1} placeholder="e.g. 10.00" />
          </div>
          <button className="btn btn-gold">Donate Now</button>
        </div>
      </div>
    </div>
  )
}
