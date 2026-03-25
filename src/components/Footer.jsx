import { Link } from 'react-router-dom'
import { Globe, Mail, MessageCircle } from 'lucide-react'

export default function Footer() {
  const sections = [
    { title: 'Platform', links: [['Home', '/home'], ['How It Works', '/how-it-works'], ['Charities', '/charities'], ['Pricing', '/pricing']] },
    { title: 'Account', links: [['Sign In', '/login'], ['Register', '/register'], ['Dashboard', '/dashboard'], ['Admin', '/admin']] },
    { title: 'Legal', links: [['Privacy', '#'], ['Terms', '#'], ['Cookie Policy', '#'], ['GDPR', '#']] },
  ]

  return (
    <footer style={{ background: 'var(--primary-dark)', color: 'rgba(255,255,255,0.8)', padding: '60px 0 30px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(3,1fr)', gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>⛳</div>
              <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>GolfDraw</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: 240 }}>
              The UK's most charitable golf prize platform. Play, win, and give back every month.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {[Globe, Mail, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.5)', transition: 'all 0.2s',
                }}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
          {/* Links */}
          {sections.map(({ title, links }) => (
            <div key={title}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 14 }}>{title}</div>
              {links.map(([label, to]) => (
                <Link key={label} to={to} style={{ display: 'block', fontSize: '0.88rem', color: 'rgba(255,255,255,0.55)', marginBottom: 9, transition: 'color 0.2s' }}
                  onMouseOver={e => e.target.style.color = '#fff'}
                  onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.55)'}
                >{label}</Link>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>
            © 2026 GolfDraw. All rights reserved. Powered by <span style={{ color: 'var(--accent)' }}>Digital Heroes</span>
          </p>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)' }}>
            Responsible gambling · UK regulated · 18+
          </p>
        </div>
      </div>
    </footer>
  )
}
