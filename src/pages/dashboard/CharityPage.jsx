import { useState } from 'react'
import { Heart, ChevronDown } from 'lucide-react'

const charities = [
  { id: 1, name: 'Cancer Research UK', cat: 'Health' },
  { id: 2, name: 'Mind Mental Health', cat: 'Wellbeing' },
  { id: 3, name: "St. Jude's Children", cat: 'Children' },
  { id: 4, name: 'Macmillan Cancer', cat: 'Health' },
  { id: 5, name: 'British Heart Foundation', cat: 'Health' },
  { id: 6, name: 'Age UK', cat: 'Elderly' },
]

const donations = [
  { month: 'Mar 2026', amount: '£1.20', charity: 'Cancer Research UK', type: 'Subscription' },
  { month: 'Feb 2026', amount: '£1.20', charity: 'Cancer Research UK', type: 'Subscription' },
  { month: 'Jan 2026', amount: '£1.20', charity: 'Cancer Research UK', type: 'Subscription' },
  { month: 'Jan 2026', amount: '£5.00', charity: 'Cancer Research UK', type: 'Voluntary' },
]

export default function CharityPage() {
  const [selected, setSelected] = useState(1)
  const [pct, setPct] = useState(12)

  const current = charities.find(c => c.id === selected)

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
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--gold)' }}>£43.10</div>
            </div>
          </div>
        </div>

        {/* Change settings */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Update Settings</h3>
          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Change Charity</label>
            <select className="select" value={selected} onChange={e => setSelected(Number(e.target.value))}>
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
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Save Changes</button>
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
            {donations.map((d, i) => (
              <tr key={i}>
                <td>{d.month}</td>
                <td style={{ color: 'var(--muted)' }}>{d.charity}</td>
                <td>
                  <span className={`badge ${d.type === 'Voluntary' ? 'badge-gold' : 'badge-accent'}`}>{d.type}</span>
                </td>
                <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{d.amount}</td>
              </tr>
            ))}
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
