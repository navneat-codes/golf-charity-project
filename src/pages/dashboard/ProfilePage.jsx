import { useState } from 'react'
import { CreditCard, User, Bell, Shield, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { firebaseClient } from '../../lib/firebaseClient'

export default function ProfilePage() {
  const { userProfile, currentUser } = useAuth()
  const [isRenewing, setIsRenewing] = useState(false)
  const [popup, setPopup] = useState(null)

  const handleRenew = async (monthsToAdd) => {
    if (!currentUser) return
    setIsRenewing(true)
    try {
      const { error } = await firebaseClient
        .from('users')
        .update({
          credits: (userProfile.credits || 0) + monthsToAdd,
          is_subscription_active: true,
          plan_type: monthsToAdd === 2 ? '2m' : monthsToAdd === 6 ? '6m' : '12m'
        })
        .eq('id', currentUser.uid)
        
      if (error) throw error
      setPopup({ type: 'success', message: `Successfully added ${monthsToAdd} draw credits!` })
    } catch (e) {
      console.error(e)
      setPopup({ type: 'error', message: "Failed to renew. Please try again." })
    }
    setIsRenewing(false)
  }

  return (
    <div>
      {/* Custom Popup Modal */}
      {popup && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', padding: 20 }}>
          <div className="card" style={{ maxWidth: 400, width: '100%', padding: '32px 24px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', borderRadius: '16px', border: '1px solid var(--border)' }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.4rem', marginBottom: 16, color: popup.type === 'error' ? '#ef4444' : 'var(--accent)' }}>
               {popup.type === 'error' ? 'Transaction Failed' : 'Payment Successful'}
            </h3>
            <p style={{ color: 'var(--text)', marginBottom: 24, fontSize: '0.95rem' }}>{popup.message}</p>
            <button onClick={() => setPopup(null)} className="btn btn-primary" style={{ display: 'inline-flex', padding: '0 32px' }}>Acknowledge</button>
          </div>
        </div>
      )}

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
            <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Subscription & Credits</h3>
          </div>
          
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center', marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4 }}>Time Block Plan</div>
              <div style={{ fontWeight: 700, textTransform: 'uppercase' }}>{userProfile?.planType || '2m'}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4 }}>Available Draw Credits</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.4rem', color: userProfile?.credits > 0 ? 'var(--accent)' : '#ef4444' }}>
                {userProfile?.credits || 0} left
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 12, fontSize: '0.85rem', fontWeight: 600 }}>Top Up Credits</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 16 }}>Purchase more prepaid blocks to extend your participation.</p>
          
          {(typeof userProfile?.credits === 'number' && userProfile.credits > 0) ? (
            <div style={{ background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.2)', padding: '16px', borderRadius: '10px', textAlign: 'center' }}>
              <p style={{ color: 'var(--gold)', fontSize: '0.88rem', fontWeight: 500 }}>You currently have active credits.</p>
              <p style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: 4 }}>You can only purchase a new time block once your balance reaches exactly 0.</p>
            </div>
          ) : (
            <div className="grid-3" style={{ gap: 12 }}>
              <button disabled={isRenewing} onClick={() => handleRenew(2)} className="btn btn-outline" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '16px', height: 'auto', gap: 4 }}>
                <span style={{ fontWeight: 700 }}>2 Months</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>£19.98</span>
              </button>
              <button disabled={isRenewing} onClick={() => handleRenew(6)} className="btn btn-outline" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '16px', height: 'auto', gap: 4, borderColor: 'var(--accent)' }}>
                <span style={{ fontWeight: 700, color: 'var(--accent)' }}>6 Months</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>£59.94</span>
              </button>
              <button disabled={isRenewing} onClick={() => handleRenew(12)} className="btn btn-primary" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '16px', height: 'auto', gap: 4 }}>
                <span style={{ fontWeight: 700, color: '#000' }}>12 Months</span>
                <span style={{ fontSize: '0.75rem', color: 'rgba(0,0,0,0.6)' }}>£109.89 (-3mo FREE)</span>
              </button>
            </div>
          )}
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
