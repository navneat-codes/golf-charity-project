import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Zap, Check, ArrowRight, ArrowLeft, Heart, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { firebaseClient } from '../../lib/firebaseClient'

const steps = ['Account', 'Charity', 'Plan']

export default function RegisterPage() {
  const [step, setStep] = useState(0)
  const [charities, setCharities] = useState([])
  const [chosen, setChosen] = useState('')
  const [pct, setPct] = useState(10)
  
  // Form State
  const [fName, setFName] = useState('')
  const [lName, setLName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [plan, setPlan] = useState('6m')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { signup } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    async function fetchCharities() {
      try {
        const { data: cList, error } = await firebaseClient.from('charities').select('*')
        if (error) throw error
        setCharities(cList || [])
        if (cList && cList.length > 0) setChosen(cList[0].id)
      } catch (e) {
        console.error("Failed to load charities", e)
      }
    }
    fetchCharities()
  }, [])

  async function handleCompleteRegistration() {
    if (!chosen) { setError('Please go back and select a charity.'); return; }
    try {
      setError('')
      setLoading(true)
      // Call Firebase Auth + Firestore user creation
      await signup(email, password, `${fName} ${lName}`.trim(), plan, chosen, pct)
      // For now, bypass Stripe and drop them into the dashboard directly
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Mini Nav */}
      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={16} color="#000" fill="#000" />
          </div>
          <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem' }}>GolfDraw</span>
        </Link>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px' }}>
        <div style={{ width: '100%', maxWidth: 520 }}>
          {/* Step indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 36 }}>
            {steps.map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, flex: i < steps.length - 1 ? 1 : undefined }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: i <= step ? 'var(--accent)' : 'var(--bg-card)',
                  border: `1px solid ${i <= step ? 'var(--accent)' : 'var(--border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                  color: i <= step ? '#000' : 'var(--muted)',
                  flexShrink: 0,
                }}>
                  {i < step ? <Check size={13} /> : i + 1}
                </div>
                <span style={{ fontSize: '0.82rem', fontWeight: i === step ? 600 : 400, color: i === step ? 'var(--text)' : 'var(--muted)' }}>
                  {s}
                </span>
                {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: i < step ? 'var(--accent)' : 'var(--border)' }} />}
              </div>
            ))}
          </div>

          {/* Step 0: Account */}
          {step === 0 && (
            <div>
              <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Create your account</h1>
              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 28 }}>Let's get you set up in 3 quick steps.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="grid-2" style={{ gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input className="input" placeholder="John" value={fName} onChange={e => setFName(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input className="input" placeholder="Smith" value={lName} onChange={e => setLName(e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="input" type="email" placeholder="john@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="input" type="password" placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)} />
                </div>
                
                {error && <div style={{ color: 'red', fontSize: '0.85rem' }}>{error}</div>}
                
                <button 
                  className="btn btn-primary" 
                  style={{ justifyContent: 'center', marginTop: 8 }} 
                  onClick={() => {
                    if(!fName || !lName || !email || password.length < 6) {
                      setError('Please fill all fields and password > 6 chars.')
                      return;
                    }
                    setError('')
                    setStep(1)
                  }}
                >
                  Continue <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {/* Step 1: Charity */}
          {step === 1 && (
            <div>
              <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Choose Your Charity</h1>
              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 24 }}>Minimum 10% of your subscription goes here every month.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                {charities.length === 0 && <div style={{color:'var(--muted)', fontSize:'0.85rem'}}>No charities available to select yet.</div>}
                {charities.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setChosen(c.id)}
                    style={{
                      background: chosen === c.id ? 'var(--accent-dim)' : 'var(--bg-card)',
                      border: `1px solid ${chosen === c.id ? 'rgba(0,255,136,0.35)' : 'var(--border)'}`,
                      borderRadius: 10, padding: '14px 18px',
                      display: 'flex', alignItems: 'center', gap: 12,
                      color: 'var(--text)', cursor: 'pointer', textAlign: 'left', width: '100%',
                    }}
                  >
                    <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Heart size={16} color="var(--accent)" />
                    </div>
                    <span style={{ flex: 1, fontSize: '0.9rem', fontWeight: 500 }}>{c.name}</span>
                    {chosen === c.id && <Check size={16} color="var(--accent)" />}
                  </button>
                ))}
              </div>
              <div className="form-group" style={{ marginBottom: 20 }}>
                <label className="form-label">Contribution: {pct}% of your subscription</label>
                <input type="range" min={10} max={50} value={pct} onChange={e => setPct(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted)' }}>
                  <span>10% (min)</span><span>50%</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-outline" onClick={() => setStep(0)}><ArrowLeft size={16} /> Back</button>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(2)}>
                  Continue <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Plan */}
          {step === 2 && (
            <div>
              <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Pick Your Plan</h1>
              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 28 }}>You'll be redirected to Stripe to complete your payment securely.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
                {[
                  { id: '2m', name: '2 Months', price: '£19.98', desc: 'Renews every 2 months' },
                  { id: '6m', name: '6 Months', price: '£59.94', desc: '1 month FREE', popular: true },
                  { id: '12m', name: '12 Months', price: '£109.89', desc: '3 months FREE' },
                ].map(p => (
                  <div 
                    key={p.name} 
                    className="card" 
                    onClick={() => setPlan(p.id)}
                    style={{ 
                      border: plan === p.id ? '1.5px solid var(--primary)' : '1px solid var(--border)', 
                      background: plan === p.id ? 'var(--green-dim)' : 'var(--bg-card)',
                      cursor: 'pointer' 
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        {p.popular && <div style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 600, marginBottom: 4 }}>BEST VALUE</div>}
                        <div style={{ fontWeight: 600 }}>{p.name}</div>
                        <div style={{ fontSize: '0.83rem', color: 'var(--muted)', marginTop: 3 }}>{p.desc}</div>
                      </div>
                      <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.3rem', color: p.popular ? 'var(--accent)' : 'var(--text)' }}>{p.price}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'var(--accent-dim)', borderRadius: 10, padding: '12px 16px', fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 20 }}>
                ✓ Charity: <strong style={{ color: 'var(--text)' }}>{charities.find(c => c.id === chosen)?.name || 'Pending'}</strong> — <strong style={{ color: 'var(--accent)' }}>{pct}%</strong> of subscription
              </div>
              
              {error && <div style={{ color: 'red', fontSize: '0.85rem', marginBottom: 16 }}>{error}</div>}

              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-outline" onClick={() => setStep(1)}><ArrowLeft size={16} /> Back</button>
                <button 
                  disabled={loading}
                  className="btn btn-primary" 
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={handleCompleteRegistration}
                >
                  {loading ? <Loader2 size={17} className="spin" /> : <>Complete Signup & Pay <ArrowRight size={17} /></>}
                </button>
              </div>
            </div>
          )}

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.83rem', color: 'var(--muted)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Log in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
