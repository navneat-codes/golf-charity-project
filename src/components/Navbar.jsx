import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  const links = [
    { to: '/home', label: 'Home' },
    { to: '/how-it-works', label: 'How It Works' },
    { to: '/charities', label: 'Charities' },
    { to: '/pricing', label: 'Pricing' },
  ]

  return (
    <nav className="navbar">
      <div className="container flex-between" style={{ gap: 24 }}>
        {/* Logo */}
        <Link to="/home" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--primary)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem',
          }}>⛳</div>
          <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--primary-dark)' }}>
            Golf<span style={{ color: 'var(--accent)' }}>Draw</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {links.map(({ to, label }) => (
            <Link key={to} to={to} style={{
              padding: '8px 16px', borderRadius: 50, fontSize: '0.9rem', fontWeight: 500,
              color: loc.pathname === to ? 'var(--primary)' : 'var(--muted)',
              background: loc.pathname === to ? 'var(--green-dim)' : 'transparent',
              transition: 'all 0.2s',
            }}>{label}</Link>
          ))}
        </div>

        {/* Auth */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link to="/login" className="btn btn-outline btn-sm">Sign In</Link>
          <Link to="/register" className="btn btn-primary btn-sm">Join Now</Link>
        </div>
      </div>
    </nav>
  )
}
