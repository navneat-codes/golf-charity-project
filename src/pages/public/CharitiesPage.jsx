import { useState } from 'react'
import { Search, Heart, Users, Globe, ChevronRight } from 'lucide-react'

const categories = ['All', 'Health', 'Children', 'Wellbeing', 'Elderly', 'Environment', 'Education']

const charities = [
  { id: 1, name: 'Cancer Research UK', cat: 'Health', desc: 'Funding life-saving cancer research across the UK.', raised: '£48,200', members: 1240, region: 'UK-Wide' },
  { id: 2, name: 'Mind Mental Health', cat: 'Wellbeing', desc: 'Supporting better mental health for everyone.', raised: '£31,500', members: 890, region: 'England & Wales' },
  { id: 3, name: "St. Jude's Children", cat: 'Children', desc: 'Treating and defeating childhood cancer and disease.', raised: '£27,800', members: 720, region: 'International' },
  { id: 4, name: 'Macmillan Cancer', cat: 'Health', desc: 'No one should face cancer alone.', raised: '£24,100', members: 680, region: 'UK-Wide' },
  { id: 5, name: 'British Heart Foundation', cat: 'Health', desc: 'Leading the fight against heart disease.', raised: '£19,700', members: 560, region: 'UK-Wide' },
  { id: 6, name: 'Age UK', cat: 'Elderly', desc: 'Improving later life for every older person.', raised: '£16,300', members: 430, region: 'UK-Wide' },
  { id: 7, name: 'Children in Need', cat: 'Children', desc: 'Transforming the lives of vulnerable children.', raised: '£14,800', members: 380, region: 'UK-Wide' },
  { id: 8, name: 'WWF UK', cat: 'Environment', desc: 'Working to conserve wildlife and natural habitats.', raised: '£12,400', members: 340, region: 'Global' },
  { id: 9, name: 'Oxfam GB', cat: 'Education', desc: 'Fighting poverty and injustice worldwide.', raised: '£11,200', members: 290, region: 'Global' },
]

const catColors = {
  Health: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444' },
  Children: { bg: 'rgba(59,130,246,0.1)', color: '#3b82f6' },
  Wellbeing: { bg: 'rgba(139,92,246,0.1)', color: '#8b5cf6' },
  Elderly: { bg: 'rgba(245,200,66,0.1)', color: 'var(--gold)' },
  Environment: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e' },
  Education: { bg: 'rgba(249,115,22,0.1)', color: '#f97316' },
}

export default function CharitiesPage() {
  const [search, setSearch] = useState('')
  const [active, setActive] = useState('All')

  const filtered = charities.filter(c => {
    const matchCat = active === 'All' || c.cat === active
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div style={{ paddingTop: 100 }}>
      {/* Header */}
      <section style={{ padding: '80px 0 48px', textAlign: 'center', background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="label" style={{ marginBottom: 14 }}>Charity Directory</div>
          <h1 className="headline">Choose Your Cause</h1>
          <p className="subhead" style={{ maxWidth: 500, margin: '14px auto 32px' }}>
            Pick a charity at signup. Minimum 10% of your subscription goes directly to them — every month.
          </p>

          {/* Search */}
          <div style={{ maxWidth: 460, margin: '0 auto', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input
              className="input"
              style={{ paddingLeft: 44 }}
              placeholder="Search charities…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-sm">
        <div className="container">
          {/* Category filters */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`btn btn-sm ${active === cat ? 'btn-ghost' : 'btn-outline'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid-3">
            {filtered.map(c => {
              const catStyle = catColors[c.cat] || {}
              return (
                <div key={c.id} className="card">
                  {/* Icon */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Heart size={22} color="var(--accent)" />
                    </div>
                    <span style={{ padding: '4px 10px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 600, background: catStyle.bg || 'var(--bg)', color: catStyle.color || 'var(--muted)' }}>
                      {c.cat}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.05rem', marginBottom: 8 }}>{c.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.65, marginBottom: 20 }}>{c.desc}</p>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 2 }}>Total Raised</div>
                      <div style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.95rem' }}>{c.raised}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                        <Users size={12} /> Supporters
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.members.toLocaleString()}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 12 }}>
                    <Globe size={12} color="var(--muted)" />
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{c.region}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
              No charities found matching your search.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
