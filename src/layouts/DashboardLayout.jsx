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

export default function DashboardLayout() {
  const navigate = useNavigate()
  const { userProfile, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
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
          <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>John Subscriber</div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem' }}>Monthly Plan · Active</div>
        </div>

        {/* Draw info */}
        <div style={{ padding: '14px 20px', background: 'rgba(212,175,55,0.08)', margin: '12px', borderRadius: 10, border: '1px solid rgba(212,175,55,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <TrendingUp size={14} color="var(--accent)" />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)' }}>APRIL DRAW</span>
          </div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>Pool: £8,342</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>Closes in 6 days</div>
        </div>

        {/* Nav links */}
        <nav style={{ flex: 1, padding: '8px 12px' }}>
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} style={({ isActive }) => ({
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
