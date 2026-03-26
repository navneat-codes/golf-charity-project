import { useState, useEffect } from 'react'
import { Play, Eye, CheckCircle, Shuffle, BarChart3, Loader2 } from 'lucide-react'
import { firebaseClient } from '../../lib/firebaseClient'
import { useAuth } from '../../contexts/AuthContext'
import { recordPlatformStatsSnapshot } from '../../lib/platformStats'

export default function AdminDraws() {
  const [mode, setMode] = useState('random')
  const [simResult, setSimResult] = useState(null)
  const [simRunning, setSimRunning] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const [drawMonth, setDrawMonth] = useState(new Date().toLocaleString('default', { month: 'long', year: 'numeric' }))
  
  const [pastDraws, setPastDraws] = useState([])
  const { currentUser } = useAuth()

  useEffect(() => {
    async function loadDraws() {
      try {
        const { data: draws, error } = await firebaseClient
          .from('draws')
          .select('*')
          .order('created_at', { ascending: false })
          
        if (error) throw error
        setPastDraws(draws || [])
      } catch (e) {
        console.error("Failed to load draws", e)
      }
    }
    loadDraws()
  }, [])

  const runSim = async () => {
    setSimRunning(true)

    try {
      // Pre-calculate exact admin stats before publish
      const { data: uSnap, error: uErr } = await firebaseClient.from('users').select('*')
      if (uErr) throw uErr
      
      let netRev = 0;
      let actCount = 0;
      if (uSnap) {
        uSnap.forEach(u => {
           if(u.role !== 'admin' && typeof u.credits === 'number' && u.credits > 0) {
              actCount++;
              const pct = u.pending_pct || u.active_pct || 12;
              const charCut = 9.99 * (pct / 100);
              netRev += (9.99 - charCut);
           }
        })
      }
      
      const rollover = pastDraws.length > 0 ? (pastDraws[0].unwon_pool || 0) : 0;
      const exactPool = (netRev * 0.5) + rollover;

      setTimeout(() => {
        const nums = []
        while (nums.length < 5) {
          const n = Math.floor(Math.random() * 45) + 1
          if (!nums.includes(n)) nums.push(n)
        }
        setSimResult({ 
          nums: nums.sort((a,b)=>a-b),
          activeMembers: actCount,
          rollover,
          exactPool
        })
        setSimRunning(false)
      }, 1200)
    } catch (e) {
      console.error(e)
      setSimRunning(false)
    }
  }

  const publishResults = async () => {
    if (!simResult || isPublishing) return
    setIsPublishing(true)
    try {
      // 1. Fetch all active users to calculate genuine winners & deductions
      const { data: uSnap, error: uErr } = await firebaseClient.from('users').select('*')
      if (uErr) throw uErr
      
      const match3Winners = [], match4Winners = [], match5Winners = []
      const participants = []
      let activeCount = 0;
      let netRevenue = 0;
      const charitiesToUpdate = {};
      const pendingUserUpdates = {};
      const donationReceipts = [];

      uSnap.forEach(u => {
        if (u.role !== 'admin' && typeof u.credits === 'number' && u.credits > 0) {
          activeCount++;
          
          let currentPct = u.active_pct || 12;
          let currentCharity = u.active_charity_id;
          
          // Base updates
          const updates = { credits: u.credits - 1 };
          
          if (u.pending_charity_id) {
             currentCharity = u.pending_charity_id;
             updates.active_charity_id = u.pending_charity_id;
             updates.pending_charity_id = null;
          }
          if (u.pending_pct) {
             currentPct = u.pending_pct;
             updates.active_pct = u.pending_pct;
             updates.pending_pct = null;
          }
          
          pendingUserUpdates[u.id] = updates;
          
          // Financial Split
          const charityCut = 9.99 * (currentPct / 100);
          const netCut = 9.99 - charityCut;
          
          if (currentCharity && currentCharity !== 'pending' && currentCharity !== 'none') {
             charitiesToUpdate[currentCharity] = (charitiesToUpdate[currentCharity] || 0) + charityCut;
             
             // Queue donation receipt
             donationReceipts.push({
               user_id: u.id,
               type: 'Subscription Cut',
               month: drawMonth,
               charity_id: currentCharity,
               amount: charityCut,
               created_at: new Date().toISOString()
             });
          }
          netRevenue += netCut;

          // Winner Tracking
          if (u.scores && u.scores.length === 5) {
            const matchCount = u.scores.filter(score => simResult.nums.includes(score)).length;
            
            const pData = { uid: u.id, name: u.name || 'Unknown', matchCount };
            if (matchCount === 3) match3Winners.push(pData);
            if (matchCount === 4) match4Winners.push(pData);
            if (matchCount === 5) match5Winners.push(pData);

            participants.push({
              uid: u.id,
              email: u.email,
              name: u.name,
              scores: u.scores,
              matchCount
            });
          }
        }
      });

      // 3. Prize Pool & Rollover Exact Calculation (40 / 35 / 25)
      const rolloverFromLastMonth = pastDraws.length > 0 ? (pastDraws[0].unwon_pool || 0) : 0;
      const companyCut = netRevenue * 0.5;
      const newPrizePool = (netRevenue * 0.5) + rolloverFromLastMonth;

      const split5 = newPrizePool * 0.40;
      const split4 = newPrizePool * 0.35;
      const split3 = newPrizePool * 0.25;

      let wonAmount = 0;
      
      const applyPayouts = (winnersArray, tierPool) => {
        if (winnersArray.length === 0) return;
        const perPerson = tierPool / winnersArray.length;
        wonAmount += tierPool;
        winnersArray.forEach(w => {
          w.payout = perPerson;
          // Add this winning increment instruction to their queued db update!
          const existingTotal = uSnap.find(u => u.id === w.uid)?.total_winnings || 0;
          pendingUserUpdates[w.uid] = {
            ...pendingUserUpdates[w.uid],
            total_winnings: Number(existingTotal) + perPerson
          };
        });
      };

      applyPayouts(match5Winners, split5);
      applyPayouts(match4Winners, split4);
      applyPayouts(match3Winners, split3);
      
      let unwonPool = 0;
      if (match5Winners.length === 0) unwonPool += split5;

      // 4. Batch Execute ALL Database Operations Safely
      await Promise.all([
        ...Object.entries(pendingUserUpdates).map(([uid, updateData]) => 
          firebaseClient.from('users').update(updateData).eq('id', uid)
        ),
        ...Object.entries(charitiesToUpdate).map(async ([cid, amount]) => {
          const { data: targetCharity } = await firebaseClient.from('charities').select('total_raised').eq('id', cid).single();
          await firebaseClient.from('charities').update({ total_raised: (targetCharity?.total_raised || 0) + amount }).eq('id', cid);
        }),
        firebaseClient.from('donations').insert(donationReceipts)
      ]);

      await firebaseClient.from('draws').insert({
        month: drawMonth,
        mode: mode,
        winning_numbers: simResult.nums,
        winners: { 
          match3: match3Winners, 
          match4: match4Winners, 
          match5: match5Winners 
        },
        participants: participants,
        pool_string: `£${newPrizePool.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}`,
        unwon_pool: unwonPool,
        total_revenue: activeCount * 9.99,
        net_revenue: netRevenue,
        company_cut: companyCut,
        status: 'Published',
        admin_uid: currentUser?.uid,
        created_at: new Date().toISOString()
      })

      await recordPlatformStatsSnapshot('draw_publish', {
        draw_month: drawMonth,
        draw_mode: mode
      })
      
      alert('Results permanently logged! Genuine winners calculated.')
      setSimResult(null)
      
      // refresh UI
      const { data: freshDraws } = await firebaseClient.from('draws').select('*').order('created_at', { ascending: false })
      setPastDraws(freshDraws || [])
    } catch (e) {
      console.error(e)
      alert("Error saving draw. Check permissions or network.")
    }
    setIsPublishing(false)
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>Draw Management</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Configure, simulate, and publish monthly draws directly to Postgres.</p>
      </div>

      <div className="grid-2" style={{ gap: 24, marginBottom: 28 }}>
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>Configure Draw</h3>

          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Draw Month</label>
            <input className="input" value={drawMonth} onChange={e => setDrawMonth(e.target.value)} />
          </div>

          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Draw Mode</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {['random', 'weighted'].map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`btn btn-sm ${mode === m ? 'btn-ghost' : 'btn-outline'}`}
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  {m === 'random' ? <><Shuffle size={14} /> Random</> : <><BarChart3 size={14} /> Weighted</>}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={runSim} disabled={simRunning} style={{ flex: 1, justifyContent: 'center' }}>
              <Play size={15} /> {simRunning ? 'Simulating…' : 'Generate 5 Numbers'}
            </button>
          </div>
        </div>

        <div className="card card-accent">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 16 }}>
            {simResult ? 'Draw Ready' : 'Draw Preview'}
          </h3>
          {simResult ? (
            <>
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: 8 }}>WINNING NUMBERS</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {simResult.nums.map((n, i) => (
                    <div key={i} style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem', color: '#000' }}>{n}</div>
                  ))}
                </div>
              </div>
              <div style={{ background: 'var(--bg)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: 20 }}>
                <h4 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 8, fontSize: '0.95rem' }}>Live Mathematical Preview</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}><span style={{color: 'var(--muted)'}}>Active Subscribers (deducting 1 credit):</span> <strong>{simResult.activeMembers}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}><span style={{color: 'var(--muted)'}}>Jackpot Rollover:</span> <strong>£{(simResult.rollover || 0).toFixed(2)}</strong></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--gold)', marginTop: 8, paddingTop: 8, borderTop: '1px dashed var(--border)' }}><strong>Exact Final Prize Pool:</strong> <strong>£{(simResult.exactPool || 0).toFixed(2)}</strong></div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-outline btn-sm" onClick={runSim} disabled={isPublishing}><Eye size={13} /> Re-roll</button>
                <button className="btn btn-primary btn-sm" onClick={publishResults} disabled={isPublishing}>{isPublishing ? <Loader2 size={13} className="spin" /> : <><CheckCircle size={13} /> Publish & Calculate Winners</>}</button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--muted)' }}><Shuffle size={36} style={{ margin: '0 auto 12px', opacity: 0.3 }} /></div>
          )}
        </div>
      </div>

      {pastDraws.length > 0 && (
        <div className="card" style={{ marginBottom: 24, border: '1px solid var(--accent)' }}>
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 16, color: 'var(--accent)' }}>Current Draw Results</h3>
          <div style={{ padding: '18px', background: 'var(--bg)', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{pastDraws[0].month} — {pastDraws[0].mode} Mode</div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                  {pastDraws[0].winning_numbers?.map((n, ni) => <div key={ni} style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-dim)', border: '1px solid rgba(0,255,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>{n}</div>)}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--gold)', marginBottom: 8 }}>{pastDraws[0].pool_string}</div>
                <span className="badge badge-green">{pastDraws[0].status}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Past Draws */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>Past Draws (History)</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {pastDraws.length <= 1 && <div style={{ color: 'var(--muted)' }}>No past draws have been archived yet.</div>}
          {pastDraws.slice(1).map((d) => (
            <div key={d.id} style={{ padding: '18px', background: 'var(--bg)', borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.month} — {d.mode} Mode</div>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                    {d.winning_numbers?.map((n, ni) => <div key={ni} style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-dim)', border: '1px solid rgba(0,255,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>{n}</div>)}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--gold)', marginBottom: 8 }}>{d.pool_string}</div>
                  <span className="badge badge-muted">{d.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
