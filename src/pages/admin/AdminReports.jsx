import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, DollarSign, Heart, Trophy, Users, Loader2 } from 'lucide-react'
import { firebaseClient } from '../../lib/firebaseClient'
import { getLatestPlatformStats, recordPlatformStatsSnapshot } from '../../lib/platformStats'

export default function AdminReports() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function compileReports() {
      try {
        await recordPlatformStatsSnapshot('admin_reports_refresh')
        const latest = await getLatestPlatformStats()

        // 1. Users
        const { data: uSnap, error: uErr } = await firebaseClient.from('users').select('*')
        if (uErr) throw uErr
        
        let totalSubs = 0;
        let activeSubs = 0;
        let totalWinningsBalance = 0;
        
        if (uSnap) {
          uSnap.forEach(u => {
            if (u.role !== 'admin') {
              totalSubs++;
              if (typeof u.credits === 'number' && u.credits > 0) activeSubs++;
              if (u.total_winnings) totalWinningsBalance += Number(u.total_winnings);
            }
          })
        }

        // 2. Charities
        const { data: cSnap, error: cErr } = await firebaseClient.from('charities').select('*')
        if (cErr) throw cErr
        
        let totalOrgs = 0;
        let totalCharityRaised = 0;
        
        if (cSnap) {
          cSnap.forEach(d => {
            totalOrgs++;
            totalCharityRaised += Number(d.total_raised || 0);
          })
        }

        // 3. Draws
        const { data: dSnap, error: dErr } = await firebaseClient.from('draws').select('*')
        if (dErr) throw dErr
        
        let lifetimeDraws = 0;
        let totalPlatformGross = 0;
        let totalCompanyNet = 0;

        if (dSnap) {
          dSnap.forEach(data => {
            lifetimeDraws++;
            totalPlatformGross += Number(data.total_revenue || 0);
            totalCompanyNet += Number(data.company_cut || 0);
          })
        }

        setStats({
          totalSubs: latest?.total_users ?? totalSubs,
          activeSubs: latest?.active_users ?? activeSubs,
          totalWinningsBalance: latest?.total_winnings_awarded ?? totalWinningsBalance,
          totalOrgs: latest?.total_charities ?? totalOrgs,
          totalCharityRaised: latest?.total_charity_raised ?? totalCharityRaised,
          lifetimeDraws: latest?.total_draws ?? lifetimeDraws,
          totalPlatformGross: latest?.total_gross_revenue ?? totalPlatformGross,
          totalCompanyNet: latest?.total_company_net ?? totalCompanyNet
        })

      } catch (e) {
        console.error(e)
      }
      setLoading(false)
    }
    compileReports()
  }, [])

  if (loading || !stats) return <div style={{display:'flex', justifyContent:'center', padding:50}}><Loader2 className="spin" color="var(--accent)" /></div>

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Reports & Analytics</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Comprehensive macroscopic view of platform metrics and financial flow.</p>
      </div>

      <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 16 }}>Financial Ledger</h3>
      <div className="grid-3" style={{ gap: 20, marginBottom: 32 }}>
        <div className="card" style={{ borderTop: '3px solid var(--accent)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>Total Gross Revenue</span>
            <TrendingUp size={16} color="var(--accent)" />
          </div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2rem', color: '#fff', marginBottom: 4 }}>
            £{stats.totalPlatformGross.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Cumulative subscription volume</div>
        </div>

        <div className="card" style={{ borderTop: '3px solid #ef4444' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>Total Charity Raised</span>
            <Heart size={16} color="#ef4444" />
          </div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2rem', color: '#fff', marginBottom: 4 }}>
            £{stats.totalCharityRaised.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Dispersed to {stats.totalOrgs} organizations</div>
        </div>

        <div className="card" style={{ borderTop: '3px solid var(--gold)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>Total Company Earning (Net)</span>
            <DollarSign size={16} color="var(--gold)" />
          </div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '2rem', color: 'var(--gold)', marginBottom: 4 }}>
            £{stats.totalCompanyNet.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>50% operational split after charity</div>
        </div>
      </div>

      <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 16 }}>Platform Ecosystem</h3>
      <div className="grid-4" style={{ gap: 16 }}>
       <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}><Users size={20} color="var(--accent)" /></div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.6rem', color: '#fff' }}>{stats.totalSubs}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 4 }}>Registered Subscribers</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}><TrendingUp size={20} color="var(--accent)" /></div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.6rem', color: '#fff' }}>{stats.activeSubs}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 4 }}>Active (Credits {'>'} 0)</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}><Trophy size={20} color="var(--gold)" /></div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--gold)' }}>
            £{stats.totalWinningsBalance.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 4 }}>Total Winnings Awarded</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}><BarChart3 size={20} color="var(--accent)" /></div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.6rem', color: '#fff' }}>{stats.lifetimeDraws}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 4 }}>Total Draws Executed</div>
        </div>
      </div>
    </div>
  )
}
