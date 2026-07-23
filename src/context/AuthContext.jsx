import { createContext, useContext, useState, useEffect } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from 'firebase/auth'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'
import { getLocationInfo } from '../utils/geolocation'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user)

      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid))
          const adminFlag = userDoc.exists() ? !!userDoc.data().isAdmin : false
          console.log("[AuthContext] isAdmin for", user.email, ":", adminFlag)
          setIsAdmin(adminFlag)
        } catch (err) {
          console.error("[AuthContext] Failed to fetch admin status:", err)
          setIsAdmin(false)
        }
      } else {
        setIsAdmin(false)
      }

      setLoading(false)
    })
    return unsubscribe
  }, [])

  // Creates the auth user, then seeds their Firestore profile + portfolio documents
  const signup = async (email, password, profileData) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password)

    console.log("[AuthContext] Fetching signup location")
    const signupLocation = await getLocationInfo()
    console.log("[AuthContext] Signup location:", signupLocation)

    await setDoc(doc(db, "users", user.uid), {
      ...profileData,
      email,
      createdAt: new Date().toISOString(),
      signupLocation,
      lastLoginLocation: signupLocation,
      lastLoginAt: new Date().toISOString(),
    })

    await setDoc(doc(db, "portfolios", user.uid), {
      accountBalance: 0,
      holdings: [],
      transactions: [],
    })

    // Sign the user back out immediately so they must log in manually next
    await signOut(auth)

    return user
  }

  const login = async (email, password) => {
    const result = await signInWithEmailAndPassword(auth, email, password)

    // Update last login location in the background — don't block login on this
    getLocationInfo()
      .then((location) => {
        console.log("[AuthContext] Updating lastLoginLocation:", location)
        return updateDoc(doc(db, "users", result.user.uid), {
          lastLoginLocation: location,
          lastLoginAt: new Date().toISOString(),
        })
      })
      .catch((err) => console.error("[AuthContext] Failed to update login location:", err))

    return result
  }

  const logout = () => signOut(auth)

  const changePassword = async (currentPassword, newPassword) => {
    if (!auth.currentUser) throw new Error("No authenticated user")

    console.log("[AuthContext] Re-authenticating before password change")
    const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword)
    await reauthenticateWithCredential(auth.currentUser, credential)

    console.log("[AuthContext] Re-authentication succeeded, updating password")
    await updatePassword(auth.currentUser, newPassword)
    console.log("[AuthContext] Password updated successfully")
  }

  return (
    <AuthContext.Provider value={{ currentUser, isAdmin, loading, signup, login, logout, changePassword }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}