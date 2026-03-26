import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Zap, ArrowRight, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function LoginPage() {
  const [show, setShow] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    try {
      setError('')
      setLoading(true)
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError('Failed to log in: ' + err.message)
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* Mini Navbar */}
      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={16} color="#000" fill="#000" />
          </div>
          <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem' }}>GolfDraw</span>
        </Link>
      </div>

      {/* Form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div style={{ marginBottom: 36 }}>
            <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2rem', marginBottom: 8 }}>Welcome back</h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Log in to your GolfDraw account</p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input 
                className="input" type="email" placeholder="you@example.com" required
                value={email} onChange={e => setEmail(e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input 
                  className="input" type={show ? 'text' : 'password'} placeholder="••••••••" required
                  style={{ paddingRight: 44 }} 
                  value={password} onChange={e => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--muted)' }}
                >
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && <div style={{ color: 'red', fontSize: '0.85rem' }}>{error}</div>}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Link to="/" style={{ fontSize: '0.83rem', color: 'var(--accent)' }}>Forgot password?</Link>
            </div>

            <button disabled={loading} type="submit" className="btn btn-primary btn-lg" style={{ justifyContent: 'center', marginTop: 4 }}>
              {loading ? <Loader2 size={18} className="spin" /> : <>Log In <ArrowRight size={18} /></>}
            </button>

            <Link to="/admin" className="btn btn-outline" style={{ justifyContent: 'center', fontSize: '0.83rem' }}>
              Log In as Admin (Demo)
            </Link>
          </form>

          <p style={{ textAlign: 'center', marginTop: 28, fontSize: '0.875rem', color: 'var(--muted)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Subscribe today</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
