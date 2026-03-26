import { createContext, useContext, useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null); // Just storing the basic session
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up by directly writing to the Database (No Firebase Auth)
  async function signup(email, password, name, planType) {
    // We use the email as the unique Document ID so there are no duplicates
    const docRef = doc(db, 'users', email.toLowerCase());
    const existingDoc = await getDoc(docRef);

    if (existingDoc.exists()) {
      throw new Error("An account with this email already exists in the database.");
    }

    const newProfile = {
      name: name,
      email: email.toLowerCase(),
      password: password, // Storing directly in DB as requested
      role: 'user', 
      planType: planType, 
      scores: [], 
      chosenCharityId: 'pending',
      createdAt: new Date().toISOString()
    };

    // Save directly to Firestore database
    await setDoc(docRef, newProfile);
    
    // Log the user in locally
    const sessionData = { uid: email.toLowerCase(), email: email };
    localStorage.setItem('golf_session', JSON.stringify(sessionData));
    
    setCurrentUser(sessionData);
    setUserProfile(newProfile);
    return sessionData;
  }

  // Login by checking the Database directly
  async function login(email, password) {
    const docRef = doc(db, 'users', email.toLowerCase());
    const profileDoc = await getDoc(docRef);

    if (!profileDoc.exists()) {
      throw new Error("No user found with this email in the database.");
    }

    const data = profileDoc.data();
    if (data.password !== password) {
      throw new Error("Incorrect password.");
    }

    // Success! Log them in locally
    const sessionData = { uid: email.toLowerCase(), email: email };
    localStorage.setItem('golf_session', JSON.stringify(sessionData));
    
    setCurrentUser(sessionData);
    setUserProfile(data);
    return data; // Return full DB profile instead of just session
  }

  // Logout by clearing local storage
  function logout() {
    localStorage.removeItem('golf_session');
    setCurrentUser(null);
    setUserProfile(null);
  }

  // Check for active manual session on load
  useEffect(() => {
    async function checkSession() {
      const stored = localStorage.getItem('golf_session');
      
      // Auto-seed admin demo account
      try {
        const adminRef = doc(db, 'users', 'admin@test.com');
        const adminSnap = await getDoc(adminRef);
        if (!adminSnap.exists()) {
          await setDoc(adminRef, {
            name: "Admin User",
            email: "admin@test.com",
            password: "admin",
            role: "admin",
            planType: "yearly",
            isSubscriptionActive: true,
            scores: [0,0,0,0,0],
            chosenCharityId: 'none',
            createdAt: new Date().toISOString()
          })
        }
      } catch (e) { console.error("Could not seed admin user", e) }

      if (stored) {
        const session = JSON.parse(stored);
        setCurrentUser(session);
        
        // Fetch their database profile
        try {
          const profileDoc = await getDoc(doc(db, 'users', session.uid));
          if (profileDoc.exists()) setUserProfile(profileDoc.data());
        } catch (e) {
          console.error(e);
        }
      }
      setLoading(false);
    }
    
    checkSession();
  }, []);

  const value = {
    currentUser,
    userProfile,
    loading,
    signup,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
