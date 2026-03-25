import { Link } from 'react-router-dom'
import { Check, Zap, ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Monthly',
    price: '£9.99',
    per: '/month',
    desc: 'Flexible, cancel anytime',
    features: [
      'Full monthly draw entry',
      'All 5 active scores',
      'Charity contribution (10%+)',
      'Winner dashboard',
      'Email notifications',
      'Score edit & history',
    ],
    cta: 'Start Monthly',
    highlight: false,
  },
  {
    name: 'Yearly',
    price: '£99',
    per: '/year',
    saving: 'Save £20.88',
    desc: 'Best value — 2 months FREE',
    features: [
      'Everything in Monthly',
      '2 months FREE (save £20.88)',
      'Priority draw entry',
      'Annual charity impact report',
      'VIP winner support',
      'Early draw preview access',
    ],
    cta: 'Start Yearly',
    highlight: true,
  },
]

const faqs = [
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel from your dashboard at any time. Your subscription stays active until the end of the billing period.' },
  { q: 'What happens if no one wins the jackpot?', a: "The 5-match jackpot (40% of pool) rolls over to the next month's pool — it keeps growing until someone wins." },
  { q: 'How is the charity contribution calculated?', a: 'Minimum 10% of your net subscription goes to your chosen charity. You can increase this percentage anytime from your dashboard.' },
  { q: 'Can I change my charity?', a: 'Yes — you can update your charity selection from your dashboard. Changes take effect from the next billing cycle.' },
  { q: 'Is my payment secure?', a: 'All payments are processed by Stripe, a PCI-DSS Level 1 certified provider. We never store your card details.' },
]

export default function PricingPage() {
  return (
    <div style={{ paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: 14 }}>Pricing</div>
          <h1 className="headline">Simple, Transparent Pricing</h1>
          <p className="subhead" style={{ maxWidth: 500, margin: '14px auto 0' }}>
            One subscription. Monthly prize draws. Real charity impact. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="section-sm">
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 760 }}>
            {plans.map(({ name, price, per, saving, desc, features, cta, highlight }) => (
              <div
                key={name}
                className="card"
                style={{
                  width: 340,
                  border: highlight ? '1px solid rgba(0,255,136,0.35)' : undefined,
                  position: 'relative',
                  background: highlight ? 'var(--bg-card2)' : 'var(--bg-card)',
                }}
              >
                {highlight && (
                  <div style={{
                    position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--accent)', color: '#000',
                    padding: '4px 18px', borderRadius: 50, fontSize: '0.75rem', fontWeight: 700,
                    whiteSpace: 'nowrap'
                  }}>
                    MOST POPULAR
                  </div>
                )}

                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: 6 }}>{name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontFamily: 'var(--font-head)', fontSize: '3.2rem', fontWeight: 800 }}>{price}</span>
                    <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{per}</span>
                  </div>
                  {saving && (
                    <div style={{ display: 'inline-block', background: 'rgba(0,255,136,0.1)', color: 'var(--accent)', padding: '3px 10px', borderRadius: 50, fontSize: '0.75rem', fontWeight: 600, marginTop: 6 }}>
                      {saving}
                    </div>
                  )}
                  <div style={{ fontSize: '0.83rem', color: 'var(--muted)', marginTop: 8 }}>{desc}</div>
                </div>

                <div style={{ height: 1, background: 'var(--border)', margin: '20px 0' }} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                  {features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.875rem' }}>
                      <div style={{ width: 20, height: 20, borderRadius: 6, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                        <Check size={11} color="var(--accent)" />
                      </div>
                      {f}
                    </div>
                  ))}
                </div>

                <Link
                  to="/register"
                  className={`btn ${highlight ? 'btn-primary' : 'btn-outline'}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {cta} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Stripe badge */}
        <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <Zap size={14} color="var(--muted)" />
          <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>Secure payments powered by Stripe. PCI-DSS compliant.</span>
        </div>
      </section>

      {/* FAQs */}
      <section className="section" style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="label" style={{ marginBottom: 12 }}>FAQs</div>
            <h2 className="headline">Common Questions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {faqs.map(({ q, a }) => (
              <div key={q} className="card">
                <div style={{ fontWeight: 600, marginBottom: 8 }}>{q}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.75 }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
