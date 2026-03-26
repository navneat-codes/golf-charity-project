import { useState, useEffect } from 'react'
import { Heart, ChevronDown, Loader2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { firebaseClient } from '../../lib/firebaseClient'
import { recordPlatformStatsSnapshot } from '../../lib/platformStats'

export default function CharityPage() {
  const { userProfile, currentUser } = useAuth()
  
  const [charities, setCharities] = useState([])
  const [donationHistory, setDonationHistory] = useState([])
  const [activeCharityId, setActiveCharityId] = useState(userProfile?.activeCharityId || '')
  const [activePct, setActivePct] = useState(userProfile?.activePct || 12)
  const [pendingNextCharityId, setPendingNextCharityId] = useState(userProfile?.pendingCharityId || '')
  const [pendingPct, setPendingPct] = useState(userProfile?.pendingPct || null)
  
  const [selectedCharityId, setSelectedCharityId] = useState(userProfile?.pendingCharityId || userProfile?.activeCharityId || '')
  const [newPct, setNewPct] = useState(userProfile?.pendingPct || userProfile?.activePct || 12)
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [oneOffAmount, setOneOffAmount] = useState('')
  const [isDonating, setIsDonating] = useState(false)

  useEffect(() => {
    async function loadCharities() {
      try {
        const { data: cList, error: cErr } = await firebaseClient.from('charities').select('*')
        if (cErr) throw cErr
        setCharities(cList || [])
        
        if (!userProfile?.activeCharityId || userProfile.activeCharityId === 'pending') {
          if (cList && cList.length > 0) {
            setSelectedCharityId(cList[0].id)
            setActiveCharityId(cList[0].id)
          }
        }

        if (currentUser) {
          const { data: dList, error: dErr } = await firebaseClient
            .from('donations')
            .select('*')
            .eq('user_id', currentUser.uid)
            .order('created_at', { ascending: false })
            
          if (dErr) throw dErr
          setDonationHistory(dList || [])
        }

      } catch (e) { console.error(e) }
      setLoading(false)
    }
    loadCharities()
  }, [userProfile])

  const saveSettings = async () => {
    setIsSaving(true)
    setSaveMessage('')
    try {
      await firebaseClient.from('users').update({
        pending_charity_id: selectedCharityId,
        pending_pct: newPct
      }).eq('id', currentUser.uid)

      setPendingNextCharityId(selectedCharityId)
      setPendingPct(newPct)
      setSaveMessage("Charity updated successfully!")
    } catch (e) {
      console.error(e)
      setSaveMessage("Failed to update charity.")
    }
    setIsSaving(false)
  }

  const handleOneOffDonation = async () => {
    if (!oneOffAmount || isNaN(oneOffAmount) || Number(oneOffAmount) <= 0) return alert('Enter a valid amount');
    if (!activeCharityId || activeCharityId === 'pending') return alert('Please set your current charity first.');
    
    setIsDonating(true);
    const amount = Number(oneOffAmount);
    
    try {
      // 1. Send money to charity (requires manual sum without RPC)
      const { data: targetCharity } = await firebaseClient
        .from('charities')
        .select('total_raised')
        .eq('id', activeCharityId)
        .single()
        
      await firebaseClient.from('charities').update({
        total_raised: (targetCharity?.total_raised || 0) + amount
      }).eq('id', activeCharityId);
      
      // 2. Write receipt to history
      const newDnt = {
        type: 'One-Off Donation',
        month: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
        charity_id: activeCharityId,
        amount: amount,
        user_id: currentUser.uid,
        created_at: new Date().toISOString()
      };
      const { data: insertedDoc } = await firebaseClient.from('donations').insert([newDnt]).select().single();
      
      if (insertedDoc) {
        setDonationHistory([insertedDoc, ...donationHistory]);
      } else {
        setDonationHistory([newDnt, ...donationHistory]); // fallback for optimistic UI
      }
      await recordPlatformStatsSnapshot('one_off_donation', { one_off_amount: amount })
      setOneOffAmount('');
      alert(`Successfully donated £${amount.toFixed(2)} independently!`);
    } catch (e) {
      console.error(e);
      alert('Transaction failed. Try again.');
    }
    setIsDonating(false);
  }

  const current = charities.find(c => c.id === activeCharityId)

  if (loading) return <div style={{padding:60, display:'flex', justifyContent:'center'}}><Loader2 className="spin" /></div>
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 6 }}>My Charity</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Manage your charity selection and contribution percentage.</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Current charity */}
        <div className="card card-accent">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Heart size={24} color="var(--accent)" />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 4 }}>CURRENT CHARITY</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.1rem' }}>{current?.name}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{current?.cat}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Your contribution</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--accent)' }}>{activePct}%</div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Monthly amount</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem' }}>£{(9.99 * activePct / 100).toFixed(2)}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Total donated</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--gold)' }}>£{(9.99 * activePct / 100).toFixed(2)}</div>
            </div>
          </div>

          {/* Pending Update Banner */}
          {(pendingNextCharityId && pendingNextCharityId !== activeCharityId) || (pendingPct && pendingPct !== activePct) ? (
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 700, marginBottom: 16 }}>UPDATED SETTING</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Heart size={16} color="var(--accent)" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1rem' }}>{charities.find(c => c.id === pendingNextCharityId)?.name || current?.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Takes effect next billing cycle</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 20 }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Updated contribution</div>
                  <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--accent)' }}>{pendingPct}%</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Updated monthly amount</div>
                  <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.3rem' }}>£{(9.99 * pendingPct / 100).toFixed(2)}</div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Change settings */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 18 }}>Update Settings</h3>
          <div className="form-group" style={{ marginBottom: 18 }}>
            <label className="form-label">Change Charity</label>
            <select className="select" value={selectedCharityId} onChange={e => setSelectedCharityId(e.target.value)}>
              {charities.length === 0 && <option value="">No charities available yet</option>}
              {charities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 20 }}>
            <label className="form-label">Contribution: {newPct}% — £{(9.99 * newPct / 100).toFixed(2)}/mo</label>
            <input type="range" min={10} max={50} value={newPct} onChange={e => setNewPct(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--muted)' }}>
              <span>10% (minimum)</span><span>50%</span>
            </div>
          </div>
          <button disabled={charities.length === 0 || isSaving} className="btn btn-primary" onClick={saveSettings} style={{ width: '100%', justifyContent: 'center' }}>
            {isSaving ? <Loader2 className="spin" size={16} /> : 'Save Changes'}
          </button>
          {saveMessage ? (
            <div style={{ marginTop: 16, padding: '12px', background: 'var(--accent-dim)', color: 'var(--text)', borderRadius: 8, fontSize: '0.8rem', border: '1px solid rgba(0,255,136,0.3)' }}>
              {saveMessage}
            </div>
          ) : (
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 10 }}>Charity changes take effect from your next billing cycle.</p>
          )}
        </div>
      </div>

      {/* Donation History */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 20 }}>Donation History</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Charity</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {donationHistory.length === 0 && (
              <tr>
                <td colSpan="4" style={{textAlign:'center', color:'var(--muted)', padding:20}}>No donations history yet.</td>
              </tr>
            )}
            {donationHistory.map((d, i) => {
              const cName = charities.find(c => c.id === (d.charity_id || d.charityId))?.name || 'Unknown Charity';
              return (
                <tr key={i}>
                  <td>{d.month}</td>
                  <td style={{ fontWeight: 600 }}>{cName}</td>
                  <td>
                    <span className="badge" style={{ background: d.type === 'One-Off Donation' ? 'rgba(212,175,55,0.15)' : 'var(--bg-card)', color: d.type === 'One-Off Donation' ? 'var(--gold)' : 'var(--muted)'}}>
                      {d.type}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>£{d.amount?.toFixed(2)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Independent donation */}
      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 12 }}>Make a One-Off Donation</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 20 }}>Support your chosen charity with an independent donation, outside your subscription.</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: '1 1 160px' }}>
            <label className="form-label">Amount (£)</label>
            <input className="input" type="number" min={1} placeholder="e.g. 10.00" value={oneOffAmount} onChange={e => setOneOffAmount(e.target.value)} disabled={isDonating} />
          </div>
          <button disabled={isDonating} onClick={handleOneOffDonation} className="btn btn-gold">
            {isDonating ? 'Processing...' : 'Donate Now'}
          </button>
        </div>
      </div>
    </div>
  )
}
