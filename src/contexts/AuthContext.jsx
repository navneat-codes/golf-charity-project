import { createContext, useContext, useEffect, useState } from 'react'
import { firebaseClient } from '../lib/firebaseClient'

const AuthContext = createContext()
const AUTH_STORAGE_KEY = 'golfdraw_auth_profile'

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  function mapUserProfile(data) {
    const normalizedRole = String(data.role || 'user').toLowerCase()
    return {
      id: data.id,
      email: data.email,
      name: data.name,
      role: normalizedRole,
      planType: data.plan_type,
      credits: data.credits,
      isSubscriptionActive: data.is_subscription_active,
      activeCharityId: data.active_charity_id,
      activePct: data.active_pct,
      pendingCharityId: data.pending_charity_id,
      pendingPct: data.pending_pct,
      scores: data.scores || [],
      totalWinnings: data.total_winnings,
      createdAt: data.created_at
    }
  }

  function persistProfile(profile) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(profile))
  }

  function clearPersistedProfile() {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  async function refreshProfile(uidOverride) {
    const uid = uidOverride || currentUser?.uid
    if (!uid) return null

    const { data, error } = await firebaseClient
      .from('users')
      .select('*')
      .eq('id', uid)
      .single()

    if (error) throw error
    const mapped = mapUserProfile(data)
    setCurrentUser({ uid: mapped.id, email: mapped.email })
    setUserProfile(mapped)
    persistProfile(mapped)
    return mapped
  }

  // Sign up via users collection only (no Firebase Auth)
  async function signup(email, password, name, planType, chosenCharityId = 'pending', pct = 12) {
    let credits = 2
    if (planType === '6m') credits = 6
    if (planType === '12m') credits = 12

    const { data: existing, error: existingError } = await firebaseClient
      .from('users')
      .select('*')
      .eq('email', email)
      .single()
    if (existingError && existingError.message !== 'No rows found') throw existingError
    if (existing) throw new Error('User with this email already exists.')
    const uid = crypto.randomUUID()

    const profileRow = {
      id: uid,
      email,
      name,
      role: 'user',
      plan_type: planType,
      credits,
      is_subscription_active: true,
      active_charity_id: chosenCharityId === 'pending' ? null : chosenCharityId,
      active_pct: pct,
      pending_charity_id: null,
      pending_pct: null,
      password,
      scores: [],
      total_winnings: 0,
      created_at: new Date().toISOString()
    }

    const { error: insertError } = await firebaseClient
      .from('users')
      .insert(profileRow)

    if (insertError) throw insertError

    await firebaseClient.from('signup_events').insert({
      user_id: uid,
      email,
      name,
      plan_type: planType,
      created_at: profileRow.created_at
    })

    const mappedProfile = mapUserProfile(profileRow)
    setCurrentUser({ uid, email })
    setUserProfile(mappedProfile)
    persistProfile(mappedProfile)
    return mappedProfile
  }

  // Login via users collection only (no Firebase Auth)
  async function login(email, password) {
    const { data: profileData, error: profileError } = await firebaseClient
      .from('users')
      .select('*')
      .eq('email', email)
      .single()

    if (profileError) throw profileError
    if (!profileData.password) {
      throw new Error('Account password is not configured. Please contact admin.')
    }
    if (profileData.password !== password) {
      throw new Error('Invalid login credentials.')
    }
    const mappedProfile = mapUserProfile(profileData)
    setCurrentUser({ uid: profileData.id, email })
    setUserProfile(mappedProfile)
    persistProfile(mappedProfile)
    return mappedProfile
  }

  // Logout by clearing local session
  async function logout() {
    setCurrentUser(null)
    setUserProfile(null)
    clearPersistedProfile()
  }

  // Restore local session
  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY)
      if (stored) {
        const profile = JSON.parse(stored)
        setUserProfile(profile)
        setCurrentUser({ uid: profile.id, email: profile.email })
        refreshProfile(profile.id).catch(() => {})
      }
    } catch (err) {
      console.error('Failed to restore local auth session:', err)
      clearPersistedProfile()
    } finally {
      setLoading(false)
    }
  }, [])

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    refreshProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
