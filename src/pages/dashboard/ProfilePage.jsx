import { CreditCard, User, Bell, Shield } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function ProfilePage() {
  const { userProfile, currentUser } = useAuth()
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Profile & Settings</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Manage your account, subscription, and preferences.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Personal Info */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <User size={18} color="var(--accent)" />
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Personal Information</h3>
          </div>
          <div className="grid-2" style={{ gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="input" defaultValue={userProfile?.name} />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <input className="input" defaultValue={userProfile?.role} disabled />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="input" type="email" defaultValue={userProfile?.email} disabled />
            </div>
            <div className="form-group">
              <label className="form-label">Handicap (optional)</label>
              <input className="input" placeholder="e.g. 12" />
            </div>
          </div>
          <button className="btn btn-primary" style={{ marginTop: 18 }}>Save Changes</button>
        </div>

        {/* Subscription */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <CreditCard size={18} color="var(--accent)" />
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Subscription</h3>
          </div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4 }}>Plan</div>
              <div style={{ fontWeight: 700, textTransform: 'capitalize' }}>{userProfile?.planType} Plan</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4 }}>Status</div>
              <span className={`badge ${userProfile?.isSubscriptionActive ? 'badge-green' : 'badge-red'}`}>
                {userProfile?.isSubscriptionActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-ghost btn-sm">Upgrade to Yearly</button>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <Bell size={18} color="var(--accent)" />
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Notifications</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Draw results email', desc: 'Get notified when monthly results are published' },
              { label: 'Winner alerts', desc: 'Instant email if you win a prize' },
              { label: 'Renewal reminders', desc: '3 days before subscription renews' },
              { label: 'Charity updates', desc: 'Monthly impact report from your charity' },
            ].map(({ label, desc }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{label}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{desc}</div>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24, cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute', inset: 0, borderRadius: 12,
                    background: 'var(--accent)', transition: '0.3s',
                  }} />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <Shield size={18} color="var(--accent)" />
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Security</h3>
          </div>
          <div className="form-group" style={{ marginBottom: 14 }}>
            <label className="form-label">Current Password</label>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
          <div className="grid-2" style={{ gap: 14, marginBottom: 18 }}>
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input className="input" type="password" placeholder="••••••••" />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="input" type="password" placeholder="••••••••" />
            </div>
          </div>
          <button className="btn btn-outline">Update Password</button>
        </div>
      </div>
    </div>
  )
}
