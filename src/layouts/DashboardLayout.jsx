import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Target, Heart, Trophy, User, LogOut, TrendingUp } from 'lucide-react'

const navItems = [
  { to: '/dashboard',          icon: LayoutDashboard, label: 'Overview',  end: true },
  { to: '/dashboard/scores',   icon: Target,           label: 'My Scores' },
  { to: '/dashboard/charity',  icon: Heart,            label: 'My Charity' },
  { to: '/dashboard/winnings', icon: Trophy,           label: 'Winnings' },
  { to: '/dashboard/profile',  icon: User,             label: 'Profile' },
]

import { useAuth } from '../contexts/AuthContext'
import { useState, useEffect } from 'react'
import { firebaseClient } from '../lib/firebaseClient'
import { Menu, X } from 'lucide-react'

export default function DashboardLayout() {
  const navigate = useNavigate()
  const { userProfile, logout } = useAuth()
  const [exactPool, setExactPool] = useState(null)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    async function fetchGlobalPool() {
      try {
        const { data: uSnap, error: uErr } = await firebaseClient.from('users').select('*')
        if (uErr) throw uErr
        
        let netRev = 0;
        if (uSnap) {
          uSnap.forEach(u => {
            if (u.role !== 'admin' && typeof u.credits === 'number' && u.credits > 0) {
              const pct = u.pending_pct || u.active_pct || 12;
              netRev += (9.99 - (9.99 * (pct / 100)));
            }
          })
        }
        
        const { data: dSnap, error: dErr } = await firebaseClient.from('draws').select('*').order('created_at', { ascending: false }).limit(1)
        if (dErr) throw dErr
        
        const roll = (dSnap && dSnap.length > 0) ? (dSnap[0].unwon_pool || 0) : 0;
        
        setExactPool((netRev * 0.5) + roll);
      } catch (e) { console.error(e) }
    }
    fetchGlobalPool()
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="dashboard-layout">
      {/* Mobile Header */}
      <div className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>⛳</div>
          <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, color: '#fff', fontSize: '1.05rem' }}>GolfDraw</span>
        </div>
        <button className="btn btn-ghost btn-sm" style={{ padding: 6 }} onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? <X size={20} color="#fff" /> : <Menu size={20} color="#fff" />}
        </button>
      </div>

      {/* Mobile Overlay (closes menu when clicked outside) */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)} 
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999 }} 
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isMobileOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div style={{ padding: '24px 20px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>⛳</div>
            <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, color: '#fff', fontSize: '1.05rem' }}>GolfDraw</span>
          </div>
        </div>

        {/* Subscriber badge */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--accent)', marginBottom: 6 }}>SUBSCRIBER</div>
          <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>{userProfile?.name || 'Loading...'}</div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem' }}>
            {userProfile?.planType ? userProfile.planType.charAt(0).toUpperCase() + userProfile.planType.slice(1) : 'Monthly'} Plan · Active
          </div>
        </div>

        {/* Draw info */}
        <div style={{ padding: '14px 20px', background: 'rgba(212,175,55,0.08)', margin: '12px', borderRadius: 10, border: '1px solid rgba(212,175,55,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <TrendingUp size={14} color="var(--accent)" />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)' }}>NEXT DRAW</span>
          </div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>
            Pool: {exactPool !== null ? `£${exactPool.toFixed(2)}` : 'Calculating...'}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginTop: 2 }}>Exact Live Jackpot</div>
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, padding: '8px 12px' }}>
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setIsMobileOpen(false)} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 14px', borderRadius: 10, marginBottom: 2,
              color: isActive ? '#fff' : 'rgba(255,255,255,0.5)',
              background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
              fontSize: '0.9rem', fontWeight: isActive ? 600 : 400,
              transition: 'all 0.2s',
              borderLeft: isActive ? '3px solid var(--accent)' : '3px solid transparent',
            })}>
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Log out */}
        <div style={{ padding: '14px 12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button onClick={handleLogout} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            width: '100%', padding: '10px 14px', borderRadius: 10,
            background: 'none', border: 'none', color: 'rgba(255,255,255,0.45)',
            fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.2s',
          }}
            onMouseOver={e => e.currentTarget.style.color = '#fff'}
            onMouseOut={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        <div style={{ padding: '36px 36px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
