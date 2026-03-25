import { Link } from 'react-router-dom'
import { ArrowRight, Target, Shuffle, Trophy, DollarSign, RefreshCw } from 'lucide-react'

const phases = [
  {
    icon: Target,
    title: 'Enter 5 Scores',
    desc: 'Your last 5 Stableford scores (1–45 each) become your monthly number set. New scores automatically replace the oldest.',
    detail: 'e.g., your set: 32 · 28 · 35 · 41 · 22'
  },
  {
    icon: Shuffle,
    title: 'Monthly Draw',
    desc: 'On the last day of each month, 5 winning numbers are drawn. Admin can choose random mode (lottery) or weighted mode (score-frequency).',
    detail: 'Draw: 28 · 35 · 14 · 41 · 07'
  },
  {
    icon: Trophy,
    title: 'Match & Win',
    desc: 'Your scores are compared against the winning 5 numbers. Match 3, 4, or all 5 to claim your prize tier.',
    detail: 'You matched: 28 ✓ · 35 ✓ · 41 ✓ → 3-match!'
  },
  {
    icon: DollarSign,
    title: 'Verify & Collect',
    desc: 'Winners upload a screenshot from their golf platform as proof. Admin verifies and processes your payout.',
    detail: 'Payment status: Pending → Verified → Paid'
  },
]

const tiers = [
  { tier: '3-Number Match', pool: '25%', rollover: 'No', style: {} },
  { tier: '4-Number Match', pool: '35%', rollover: 'No', style: { borderColor: 'rgba(0,255,136,0.3)' } },
  { tier: '5-Number Match', pool: '40%', rollover: 'Yes — Jackpot!', style: { borderColor: 'rgba(245,200,66,0.3)' }, gold: true },
]

export default function HowItWorksPage() {
  return (
    <div style={{ paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: 14 }}>The System</div>
          <h1 className="headline">How GolfDraw Works</h1>
          <p className="subhead" style={{ maxWidth: 560, margin: '16px auto 0' }}>
            Your real golf scores are your lottery numbers. Play golf, win prizes, fund charity — all in one subscription.
          </p>
        </div>
      </section>

      {/* Phases */}
      <section className="section-sm">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {phases.map(({ icon: Icon, title, desc, detail }, i) => (
              <div key={title} className="card" style={{ display: 'flex', gap: 28, alignItems: 'flex-start' }}>
                <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 16,
                    background: 'var(--accent-dim)', border: '1px solid rgba(0,255,136,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Icon size={24} color="var(--accent)" />
                  </div>
                  {i < phases.length - 1 && (
                    <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
                  )}
                </div>
                <div style={{ flex: 1, paddingTop: 8 }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 6 }}>STEP {i + 1}</div>
                  <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.2rem', marginBottom: 10 }}>{title}</h3>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.75, marginBottom: 12, fontSize: '0.925rem' }}>{desc}</p>
                  <div style={{ display: 'inline-block', padding: '8px 16px', background: 'var(--bg)', borderRadius: 8, fontSize: '0.82rem', fontFamily: 'monospace', color: 'var(--accent)', border: '1px solid var(--border)' }}>
                    {detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prize Tiers */}
      <section className="section" style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="label" style={{ marginBottom: 12 }}>Prize Breakdown</div>
            <h2 className="headline">Prize Pool Structure</h2>
            <p className="subhead" style={{ marginTop: 12 }}>Split from total monthly subscriptions across all active members</p>
          </div>

          <div className="grid-3">
            {tiers.map(({ tier, pool, rollover, style, gold }) => (
              <div key={tier} className="card" style={{ textAlign: 'center', ...style }}>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '3rem', fontWeight: 800, color: gold ? 'var(--gold)' : 'var(--accent)', marginBottom: 12 }}>
                  {pool}
                </div>
                <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: 8 }}>{tier}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  {rollover.includes('Yes') ? (
                    <>
                      <RefreshCw size={14} color="var(--gold)" />
                      <span style={{ fontSize: '0.83rem', color: 'var(--gold)' }}>{rollover}</span>
                    </>
                  ) : (
                    <span style={{ fontSize: '0.83rem', color: 'var(--muted)' }}>No rollover — shared equally</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="card card-accent" style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 16, padding: '20px 28px' }}>
            <RefreshCw size={20} color="var(--gold)" />
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Jackpot Rollover</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
                If no one matches all 5 numbers, the 40% jackpot carries over to next month's pool — it keeps growing until someone wins.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Draw Modes */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="label" style={{ marginBottom: 12 }}>Draw Modes</div>
            <h2 className="headline">Two Ways to Draw</h2>
          </div>
          <div className="grid-2">
            <div className="card">
              <div className="label" style={{ marginBottom: 14 }}>Random Mode</div>
              <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.2rem', marginBottom: 12 }}>Lottery Style</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.75 }}>
                5 numbers are drawn completely at random from the range 1–45. Pure chance — every number has equal probability. Classic lottery mechanic.
              </p>
            </div>
            <div className="card card-accent">
              <div className="label" style={{ marginBottom: 14 }}>Algorithmic Mode</div>
              <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.2rem', marginBottom: 12 }}>Score-Weighted</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.75 }}>
                Numbers are drawn with probability weighted by score frequency across all entries. Common scores have higher draw probability — rewarding consistent golfers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="headline" style={{ marginBottom: 16 }}>Ready to Play?</h2>
          <p className="subhead" style={{ marginBottom: 32 }}>Join 12,800+ subscribers. Your next draw entry is one signup away.</p>
          <Link to="/register" className="btn btn-primary btn-lg animate-pulse-glow">
            Subscribe Now — £9.99/mo <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
