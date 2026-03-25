import { useState } from 'react'
import { CheckCircle, XCircle, Upload, Eye } from 'lucide-react'

const payouts = [
  { id: 1, name: 'James Rodriguez', email: 'james@email.com', month: 'Feb 2026', tier: '5-Number Match', amount: '£2,848', status: 'Pending', proof: true },
  { id: 2, name: 'Emma Thompson', email: 'emma@email.com', month: 'Feb 2026', tier: '4-Number Match', amount: '£312.80', status: 'Paid', proof: true },
  { id: 3, name: 'Tom Harrison', email: 'tom@email.com', month: 'Feb 2026', tier: '3-Number Match', amount: '£48.20', status: 'Paid', proof: true },
  { id: 4, name: 'Sarah Chen', email: 'sarah@email.com', month: 'Jan 2026', tier: '4-Number Match', amount: '£289.10', status: 'Rejected', proof: true },
  { id: 5, name: 'Mike Williams', email: 'mike@email.com', month: 'Mar 2026', tier: '3-Number Match', amount: '£52.40', status: 'Pending Proof', proof: false },
]

const statusStyle = {
  'Pending': 'badge-yellow',
  'Paid': 'badge-green',
  'Rejected': 'badge-red',
  'Pending Proof': 'badge-muted',
}

export default function AdminPayouts() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? payouts : payouts.filter(p => p.status === filter)

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Winner Payouts</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Verify proof uploads and manage prize payouts.</p>
      </div>

      {/* Summary */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Paid Out', value: '£2.4M', color: 'var(--accent)' },
          { label: 'Pending Verification', value: '1', color: 'var(--gold)' },
          { label: 'Pending Proof', value: '1', color: 'var(--muted)' },
          { label: 'Rejected', value: '2', color: '#ef4444' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', color, marginBottom: 6 }}>{value}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {['All', 'Pending', 'Pending Proof', 'Paid', 'Rejected'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-ghost' : 'btn-outline'}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {/* Payouts Table */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map((p) => (
          <div key={p.id} className="card">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                {/* Avatar */}
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent-dim)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontFamily: 'var(--font-head)', flexShrink: 0 }}>
                  {p.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 2 }}>{p.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: 6 }}>{p.email}</div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <span className="badge badge-muted">{p.month}</span>
                    <span className="badge badge-gold">{p.tier}</span>
                    <span className={`badge ${statusStyle[p.status]}`}>{p.status}</span>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--accent)', marginBottom: 12 }}>
                  {p.amount}
                </div>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                  {p.proof && (
                    <button className="btn btn-outline btn-sm"><Eye size={13} /> View Proof</button>
                  )}
                  {p.status === 'Pending' && (
                    <>
                      <button className="btn btn-primary btn-sm">
                        <CheckCircle size={13} /> Approve
                      </button>
                      <button className="btn btn-outline btn-sm" style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}>
                        <XCircle size={13} /> Reject
                      </button>
                    </>
                  )}
                  {p.status === 'Paid' && (
                    <span style={{ fontSize: '0.78rem', color: '#22c55e', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle size={13} /> Payment confirmed
                    </span>
                  )}
                  {!p.proof && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Upload size={13} /> Awaiting proof upload
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
