import { Link } from 'react-router-dom'
import {
  Trophy, Heart, Target, RefreshCw,
  CheckCircle, Users, BarChart3, Zap,
  CreditCard, ClipboardList, Shuffle,
  ChevronDown, ChevronUp
} from 'lucide-react'
import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import ballVideo from '../../assets/ball_video.mp4'

/* ─── Data ──────────────────────────────────────────────── */
const stats = [
  { value: '12,400+', label: 'Active Members' },
  { value: '£48,200', label: 'Donated to Charity' },
  { value: '£2.4M+', label: 'Prizes Paid Out' },
  { value: '24', label: 'Partner Charities' },
]

const steps = [
  { num: '01', icon: CreditCard, color: '#1E6F5C', title: 'Subscribe', desc: 'Choose Monthly (£9.99) or Yearly (£89.99). Secure Stripe payment. Cancel anytime.' },
  { num: '02', icon: Heart, color: '#e05c5c', title: 'Pick Your Charity', desc: 'Browse 24+ vetted UK charities. Min 10% of every subscription goes to your chosen cause — automatically.' },
  { num: '03', icon: ClipboardList, color: '#D4AF37', title: 'Enter 5 Golf Scores', desc: 'Log your last 5 real Stableford scores (1–45). These become your lottery numbers for the monthly draw.' },
  { num: '04', icon: Shuffle, color: '#1E6F5C', title: 'Monthly Draw', desc: '5 numbers drawn every month. Admin verifies and publishes results on the platform.' },
  { num: '05', icon: Trophy, color: '#D4AF37', title: 'Win & Get Paid', desc: 'Match 3, 4, or all 5 to win. Upload your scorecard. Funds paid within 5 working days.' },
]

const matchTiers = [
  { medal: '🥇', label: '5-Number Match', pool: '40%', rollover: true,  desc: 'All 5 scores match. Jackpot rolls over every month it goes unclaimed — keeps growing!' },
  { medal: '🥈', label: '4-Number Match', pool: '35%', rollover: false, desc: '4 out of 5 match. Split equally among all 4-match winners this month.' },
  { medal: '🥉', label: '3-Number Match', pool: '25%', rollover: false, desc: '3 out of 5 match. Most common tier, split among all 3-match winners.' },
]

const charities = [
  { name: 'Cancer Research UK', cat: 'Health',     emoji: '🎗️', raised: '£48,200' },
  { name: 'Mind Mental Health',  cat: 'Wellbeing', emoji: '🧠', raised: '£31,500' },
  { name: "St. Jude's Children", cat: 'Children',  emoji: '👦', raised: '£27,800' },
  { name: 'British Heart Foundation', cat: 'Health', emoji: '❤️', raised: '£19,700' },
  { name: 'Age UK',              cat: 'Elderly',   emoji: '👴', raised: '£16,400' },
  { name: 'WWF UK',              cat: 'Environment',emoji: '🌿', raised: '£12,100' },
]

const faqs = [
  { q: 'What are Stableford scores?', a: 'Stableford is a golf scoring system where you earn points per hole based on your performance vs par. A typical score per round ranges from 1–45. You enter your last 5 genuine rounds.' },
  { q: 'How is the prize pool calculated?', a: 'A fixed percentage of every subscription goes into the monthly pool. Formula: totalPool = activeUsers × subscription × poolPercentage. It grows automatically as more members join.' },
  { q: 'What if no one wins the 5-match jackpot?', a: "The 5-match (40%) allocation rolls forward and adds on top of the next month's pool — just like a lottery rollover. It keeps accumulating until won." },
  { q: 'Do I need to be a club member?', a: 'No formal club membership required. Scores must come from genuine rounds on a recognised golf course. Winners must upload their scorecard as proof.' },
  { q: 'Can I change my charity anytime?', a: 'Yes — update your charity selection at any time in your dashboard. Changes take effect from the next billing cycle.' },
  { q: 'How are winners verified?', a: 'Winners are emailed and asked to submit their original scorecard photo. Our admin team verifies and pays out within 5 working days.' },
]

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState(null)
  
  // Interactive Hero States
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const videoRef = useRef(null)
  const navigate = useNavigate()

  const handleStartVideo = () => {
    setIsPlaying(true)
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }

  const handleTimeUpdate = (e) => {
    if (isPlaying && !isFlipping && e.target.currentTime >= 4) {
      e.target.pause()
      setIsFlipping(true)
      // Wait for flip animation to finish (0.9s) then route
      setTimeout(() => navigate('/login'), 900)
    }
  }

  return (
    <div className={isFlipping ? 'home-flip-exit' : ''}>

      {/* ═══════════════════════════════════════════════════════
          HERO — Ultra Premium, Emotion-driven, Non-cliché
      ═══════════════════════════════════════════════════════ */}
      <section style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: 'radial-gradient(120% 100% at 50% 0%, #ffffff 0%, #EEF2F0 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 80px',
      }}>
        {/* Soft elegant glow in background */}
        <div style={{
          position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)',
          width: '80%', height: '60%', background: 'radial-gradient(ellipse, rgba(30,111,92,0.06) 0%, transparent 70%)',
          zIndex: 0, pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', width: '100%', maxWidth: 1000 }}>
          
          <div style={{ 
            animation: 'fadeInUp 0.8s ease-out forwards',
            opacity: isPlaying ? 0 : 1, transition: 'opacity 0.6s'
          }}>
            <h1 style={{
              fontFamily: 'var(--font-head)', fontWeight: 600,
              fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
              color: 'var(--primary-dark)', lineHeight: 0.95,
              letterSpacing: '-0.03em', marginBottom: 24,
            }}>
              Play for charity.
            </h1>
            
            <p style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--muted)', fontSize: 'clamp(1.05rem, 2vw, 1.35rem)',
              lineHeight: 1.6, maxWidth: 600, margin: '0 auto 48px',
              fontWeight: 400,
            }}>
              A new era of giving. Your game funds the causes you care about, while you play for monthly rewards. Not your traditional golf club.
            </p>
          </div>

          {/* Elegant Interactive Video Container */}
          <div style={{
            position: 'relative',
            width: '100%', maxWidth: isPlaying ? '100%' : 780,
            margin: '0 auto',
            aspectRatio: '16/9',
            borderRadius: isPlaying ? 0 : 32,
            overflow: 'hidden',
            boxShadow: isPlaying ? 'none' : '0 30px 60px rgba(21,62,53,0.15)',
            transition: 'all 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
            transform: isPlaying ? 'scale(1.05)' : 'scale(1)',
            zIndex: 10,
          }}>
            <video
              ref={videoRef}
              src={ballVideo}
              muted playsInline
              onTimeUpdate={handleTimeUpdate}
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover',
                filter: isPlaying ? 'none' : 'contrast(1.05) saturate(1.1)',
                transition: 'filter 0.5s',
                display: 'block'
              }}
            />

            {/* Glassmorphic Play Overlay */}
            {!isPlaying && (
              <div 
                style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(21,62,53,0.3)',
                  backdropFilter: 'blur(4px)',
                  cursor: 'pointer',
                  transition: 'background 0.3s',
                }}
                onClick={handleStartVideo}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(21,62,53,0.2)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(21,62,53,0.3)'}
              >
                <div style={{
                  padding: '20px 48px', borderRadius: 50,
                  background: 'rgba(255,255,255,0.95)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                  fontFamily: 'var(--font-head)', fontWeight: 700,
                  fontSize: '1.25rem', color: 'var(--primary-dark)',
                  display: 'flex', alignItems: 'center', gap: 12,
                  transition: 'transform 0.2s',
                }}
                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <span style={{ fontSize: '1.4rem', color: 'var(--accent)' }}>✦</span>
                  Start the Journey
                </div>
                <div style={{ marginTop: 16, color: '#fff', fontSize: '0.85rem', letterSpacing: '0.1em', fontWeight: 600, textTransform: 'uppercase' }}>
                  Watch 4s intro
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Subtle Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          opacity: isPlaying ? 0 : 0.4, transition: 'opacity 0.4s',
          animation: 'float 2.5s ease-in-out infinite',
        }}>
          <span style={{ color: 'var(--primary-dark)', fontSize: '0.7rem', letterSpacing: '0.15em', fontWeight: 600 }}>DISCOVER</span>
          <ChevronDown size={18} color="var(--primary-dark)" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════════════════════ */}
      <section style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
            {stats.map(({ value, label }, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '8px 20px',
                borderRight: i < 3 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.9rem', color: 'var(--primary)', lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 6 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          HOW IT WORKS — 5 Steps
      ═══════════════════════════════════════════════════════ */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="label" style={{ marginBottom: 12 }}>Simple & Transparent</div>
            <h2 className="headline">How GolfDraw Works</h2>
            <p className="subhead" style={{ maxWidth: 500, margin: '14px auto 0' }}>
              From signing up to getting paid — the complete journey in 5 steps.
            </p>
          </div>

          <div className="grid-3" style={{ gap: 20, marginBottom: 20 }}>
            {steps.slice(0, 3).map(({ num, icon: Icon, color, title, desc }) => (
              <div key={num} className="card" style={{ padding: '32px 26px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 12, right: 16, fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '3.5rem', color: `${color}0e`, lineHeight: 1, userSelect: 'none' }}>{num}</div>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Icon size={24} color={color} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.05rem', marginBottom: 10 }}>{title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
          <div className="grid-2" style={{ gap: 20 }}>
            {steps.slice(3).map(({ num, icon: Icon, color, title, desc }) => (
              <div key={num} className="card" style={{ padding: '32px 26px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 12, right: 16, fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '3.5rem', color: `${color}0e`, lineHeight: 1, userSelect: 'none' }}>{num}</div>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Icon size={24} color={color} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.05rem', marginBottom: 10 }}>{title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          DRAW / LOTTERY EXPLAINED
      ═══════════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--primary-dark)' }} id="draw">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="label" style={{ color: 'var(--accent)', marginBottom: 12 }}>Core Mechanic</div>
            <h2 className="headline" style={{ color: '#fff' }}>How the Monthly Draw Works</h2>
            <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 500, margin: '14px auto 0', fontSize: '1rem' }}>
              Your golf scores are your lottery numbers. No random ticket — your real game decides your entry.
            </p>
          </div>

          {/* Live visual example */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 52 }}>
            {/* Your scores */}
            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '20px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.45)', marginBottom: 12 }}>YOUR 5 SCORES</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[28, 15, 33, 7, 41].map(n => (
                  <div key={n} style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(30,111,92,0.4)', border: '1px solid rgba(30,111,92,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1rem', color: '#fff' }}>{n}</div>
                ))}
              </div>
            </div>

            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '1.6rem', fontWeight: 700 }}>vs</div>

            {/* Draw numbers */}
            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '20px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.45)', marginBottom: 12 }}>THIS MONTH'S DRAW</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[28, 15, 33, 12, 6].map((n, i) => {
                  const isMatch = [28, 15, 33].includes(n)
                  return (
                    <div key={i} style={{ width: 44, height: 44, borderRadius: 10, background: isMatch ? 'var(--accent)' : 'rgba(255,255,255,0.08)', border: isMatch ? 'none' : '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1rem', color: isMatch ? '#1A1A1A' : '#fff' }}>{n}</div>
                  )
                })}
              </div>
            </div>

            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '1.6rem', fontWeight: 700 }}>→</div>

            {/* Result */}
            <div style={{ background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: 16, padding: '20px 28px', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: 6 }}>🥉</div>
              <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem' }}>3 Matches!</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', marginTop: 4 }}>25% of prize pool</div>
            </div>
          </div>

          {/* Match tier cards */}
          <div className="grid-3" style={{ gap: 20 }}>
            {matchTiers.map(({ medal, label, pool, rollover, desc }) => (
              <div key={label} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 18, padding: '28px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span style={{ fontSize: '2rem' }}>{medal}</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--accent)', lineHeight: 1 }}>{pool}</div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>of pool</div>
                  </div>
                </div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem', marginBottom: 8 }}>{label}</div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.6 }}>{desc}</p>
                {rollover && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, padding: '8px 12px', background: 'rgba(212,175,55,0.1)', borderRadius: 8 }}>
                    <RefreshCw size={13} color="var(--accent)" />
                    <span style={{ color: 'var(--accent)', fontSize: '0.76rem', fontWeight: 600 }}>Jackpot rolls over if unclaimed</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          PRIZE POOL
      ═══════════════════════════════════════════════════════ */}
      <section className="section" id="prize-pool">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="label" style={{ marginBottom: 12 }}>Money Logic</div>
            <h2 className="headline">Where Your Money Goes</h2>
            <p className="subhead" style={{ maxWidth: 500, margin: '14px auto 0' }}>
              Every subscription is split three ways — charity, prizes, and platform. Automatically every month.
            </p>
          </div>

          {/* Visual split bar */}
          <div className="card" style={{ padding: '32px', marginBottom: 28 }}>
            <div style={{ fontWeight: 700, color: 'var(--primary-dark)', marginBottom: 16, fontSize: '0.9rem' }}>Subscription of £9.99/month is split as:</div>
            <div style={{ display: 'flex', gap: 4, height: 52, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
              {[['Charity 10%+', 1, '#e05c5c'], ['Prize Pool ~50%', 5, 'var(--accent)'], ['Platform ~40%', 4, 'var(--primary)']].map(([lbl, flex, bg]) => (
                <div key={lbl} style={{ flex, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 10px' }}>
                  <span style={{ color: '#fff', fontSize: '0.72rem', fontWeight: 700, textAlign: 'center', lineHeight: 1.3 }}>{lbl}</span>
                </div>
              ))}
            </div>
            <div className="grid-3" style={{ gap: 16 }}>
              {[['#e05c5c','Charity', 'Min 10%, you decide more'], ['var(--accent)','Prize Pool', '~50% — distributed monthly'], ['var(--primary)','Platform', 'Operations & support']].map(([c,t,s]) => (
                <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: c, marginTop: 5, flexShrink: 0 }} />
                  <div><div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{t}</div><div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>{s}</div></div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 24 }}>
            {/* Pool growth table */}
            <div className="card card-accent">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                <BarChart3 size={18} color="var(--primary)" />
                <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>Pool Grows With Members</span>
              </div>
              <div style={{ fontFamily: 'monospace', background: 'var(--bg)', borderRadius: 10, padding: '14px 16px', fontSize: '0.85rem', color: 'var(--primary-dark)', lineHeight: 2, marginBottom: 16, border: '1px solid var(--border)' }}>
                Pool = Members × £9.99 × 50%
              </div>
              <table className="table">
                <thead><tr><th>Members</th><th>Prize Pool</th></tr></thead>
                <tbody>
                  {[['100','£499'],['200','£999'],['500','£2,497'],['1,000','£4,995']].map(([u,p]) => (
                    <tr key={u}><td>{u}</td><td style={{ fontWeight: 700, color: 'var(--primary)' }}>{p}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Jackpot */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <Users size={18} color="var(--primary)" />
                  <span style={{ fontWeight: 700 }}>Multiple Winners = Equal Split</span>
                </div>
                <div style={{ background: 'var(--green-dim)', border: '1px solid var(--green-border)', borderRadius: 10, padding: '14px 16px', fontFamily: 'monospace', fontSize: '0.9rem', color: 'var(--primary-dark)', lineHeight: 2 }}>
                  4-Match Pool: £3,496 ÷ 4 winners<br /><strong>= £874 each</strong>
                </div>
              </div>
              <div className="card card-gold">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <RefreshCw size={18} color="#8B6914" />
                  <span style={{ fontWeight: 700, color: '#5c4500' }}>🔥 Jackpot Rollover</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#5c4500', lineHeight: 1.65, marginBottom: 12 }}>No 5-match winner? The jackpot carries forward and stacks on the next month's pool.</p>
                <div style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: 8, padding: '10px 14px', fontSize: '0.84rem', color: '#5c4500', fontWeight: 600 }}>
                  Month 1: £999 (no winner)<br />
                  Month 2: £999 + £999 = <strong>£1,998 jackpot</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CHARITY
      ═══════════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-card2)' }} id="charity">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="label" style={{ marginBottom: 12 }}>Social Impact</div>
            <h2 className="headline">Your Game Funds Good</h2>
            <p className="subhead" style={{ maxWidth: 500, margin: '14px auto 0' }}>
              Every subscription has a mandatory minimum 10% charity contribution. You choose the cause. You can always give more.
            </p>
          </div>

          <div className="grid-2" style={{ gap: 40, alignItems: 'start', marginBottom: 40 }}>
            <div>
              {[
                ['10%+ Mandatory', 'Every subscription automatically sends at least 10% to your chosen charity. Non-negotiable — built into the platform.'],
                ['You Control the %', 'Give 20%, 30%, or even 50%. Adjust anytime from your dashboard. Changes apply next billing cycle.'],
                ['Browse 24+ Charities', 'Health, Children, Environment, Elderly — filter by category and read each charity\'s profile and impact report.'],
                ['One-off Donations', 'Non-subscribers can also donate directly to any charity on our platform with a one-off payment.'],
              ].map(([t,d]) => (
                <div key={t} style={{ display: 'flex', gap: 14, marginBottom: 22 }}>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <CheckCircle size={14} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4 }}>{t}</div>
                    <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.65 }}>{d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18, color: 'var(--primary-dark)' }}>Your Monthly Charity Impact</div>
              <table className="table">
                <thead><tr><th>Contribution %</th><th>Monthly</th><th>Yearly</th></tr></thead>
                <tbody>
                  {[['10% (Min)', '£1.00', '£9.00'], ['20%', '£2.00', '£18.00'], ['30%', '£3.00', '£27.00'], ['50%', '£5.00', '£45.00']].map(([p,m,y]) => (
                    <tr key={p}>
                      <td style={{ fontWeight: p.includes('Min') ? 700 : 400, color: p.includes('Min') ? 'var(--primary)' : 'var(--text)' }}>{p}</td>
                      <td>{m}</td>
                      <td style={{ color: 'var(--primary)', fontWeight: 600 }}>{y}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ marginTop: 16, background: 'var(--green-dim)', border: '1px solid var(--green-border)', borderRadius: 10, padding: '12px 16px', fontSize: '0.85rem', color: 'var(--primary-dark)' }}>
                💚 <strong>£48,200+</strong> donated across all members to date
              </div>
            </div>
          </div>

          {/* Charity grid */}
          <div className="grid-3" style={{ gap: 16, marginBottom: 28 }}>
            {charities.map(({ name, cat, emoji, raised }) => (
              <div key={name} className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--green-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>{emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 3 }}>{name}</div>
                  <span className="badge badge-green" style={{ fontSize: '0.66rem', marginBottom: 6 }}>{cat}</span>
                  <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600 }}>{raised} raised</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link to="/charities" className="btn btn-outline">Browse All 24 Charities →</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          PRICING
      ═══════════════════════════════════════════════════════ */}
      <section className="section" id="pricing">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="label" style={{ marginBottom: 12 }}>Simple Pricing</div>
            <h2 className="headline">Pick Your Plan</h2>
            <p className="subhead" style={{ maxWidth: 420, margin: '14px auto 0' }}>No hidden fees. Cancel anytime.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24, maxWidth: 600, margin: '0 auto' }}>
            {[
              { plan: 'Monthly', price: '£9.99', period: '/month', tag: null, features: ['Monthly draw entry', '10%+ to charity', 'Score tracker', 'Email notifications'] },
              { plan: 'Yearly',  price: '£89.99', period: '/year', tag: 'Save 25%', features: ['All Monthly features', 'Priority support', 'Annual impact report', 'Early draw access'] },
            ].map(({ plan, price, period, tag, features }) => (
              <div key={plan} className="card" style={{ padding: '32px 28px', position: 'relative' }}>
                {tag && <div style={{ position: 'absolute', top: -12, right: 20 }}><span className="badge badge-accent">{tag}</span></div>}
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.1rem', marginBottom: 12, color: 'var(--primary-dark)' }}>{plan}</div>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2.2rem', color: 'var(--primary)', lineHeight: 1, marginBottom: 22 }}>
                  {price}<span style={{ fontSize: '0.95rem', fontWeight: 400, color: 'var(--muted)' }}>{period}</span>
                </div>
                {features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <CheckCircle size={15} color="var(--primary)" />
                    <span style={{ fontSize: '0.88rem' }}>{f}</span>
                  </div>
                ))}
                <Link to="/register" className={`btn btn-${tag ? 'primary' : 'outline'}`} style={{ width: '100%', justifyContent: 'center', marginTop: 20 }}>Get Started</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-card2)' }} id="faq">
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <div className="label" style={{ marginBottom: 12 }}>Got Questions?</div>
            <h2 className="headline">Frequently Asked</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.93rem' }}>{q}</span>
                  {activeFaq === i ? <ChevronUp size={17} color="var(--primary)" style={{ flexShrink: 0, marginLeft: 12 }} /> : <ChevronDown size={17} color="var(--primary)" style={{ flexShrink: 0, marginLeft: 12 }} />}
                </div>
                {activeFaq === i && (
                  <div style={{ padding: '0 22px 18px', color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════════════════ */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, #1E6F5C 100%)', padding: '80px 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 580 }}>
          <div style={{ fontSize: '3rem', marginBottom: 18 }}>⛳</div>
          <h2 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: 'clamp(1.8rem,4vw,3rem)', color: '#fff', marginBottom: 16 }}>
            Ready to Play, Win & Give?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.02rem', marginBottom: 36, lineHeight: 1.7 }}>
            Join 12,400+ golfers already playing for prizes and funding charities they care about.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-gold btn-lg">Join for £9.99/mo →</Link>
            <Link to="/charities" className="btn btn-white">Explore Charities</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
