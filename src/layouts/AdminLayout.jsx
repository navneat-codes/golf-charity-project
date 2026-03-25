import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, Shuffle, Heart, DollarSign,
  LogOut, Shield
} from 'lucide-react'

const navItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/draws', label: 'Draws', icon: Shuffle },
  { to: '/admin/charities', label: 'Charities', icon: Heart },
  { to: '/admin/payouts', label: 'Payouts', icon: DollarSign },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        {/* Logo */}
        <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Shield size={18} color="#000" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1rem' }}>GolfDraw</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--gold)' }}>Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '16px 12px', flex: 1 }}>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '11px 14px',
                borderRadius: 10,
                marginBottom: 4,
                fontSize: '0.9rem',
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--gold)' : 'var(--muted)',
                background: isActive ? 'var(--gold-dim)' : 'transparent',
                transition: 'all 0.2s',
                textDecoration: 'none',
              })}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: '12px', borderTop: '1px solid var(--border)' }}>
          <button
            onClick={() => navigate('/login')}
            className="btn btn-outline btn-sm"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <div style={{
          padding: '24px 32px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--bg-card)',
        }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Logged in as</div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.1rem' }}>Admin User</div>
          </div>
          <span className="badge badge-gold">ADMINISTRATOR</span>
        </div>

        <div style={{ padding: '32px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
