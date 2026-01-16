import React, {
  useState,
  createContext,
  useContext,
  useMemo,
  useEffect,
} from 'react'
// import { useNavigate } from 'react-router'
import { auth, db } from '../firebase'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  // const navigate = useNavigate()
  const [user, setUser] = useState(null)
  console.log(user)
  // const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      // 1. Keep loading true while we fetch Firestore data
      setLoading(true)

      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid))
          if (userDoc.exists()) {
            // 2. Set the user with combined Auth and Firestore data
            setUser({ ...currentUser, ...userDoc.data() })
          } else {
            // Fallback if Firestore doc is missing
            setUser(currentUser)
          }
        } catch (error) {
          console.error('Firestore Error:', error)
          setUser(currentUser)
        }
      } else {
        setUser(null)
      }

      // 3. ONLY set loading to false AFTER all async work is done
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const handleLogin = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password)
  }

  const handleRegistration = async (email, password, name) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password)

      // Save to Firestore
      const newData = await setDoc(doc(db, 'users', res.user.uid), {
        displayName: name,
        email: email,
        uid: res.user.uid,
      })

      setUser(newData)

      console.log('User registered and saved to Firestore!!')
    } catch (err) {
      console.error('Registration Error:', err.message)
      throw err // CRITICAL: This allows your Register.jsx to catch the error
    }
  }

  const handleSignUpWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    try {
      const result = await signInWithPopup(auth, provider)
      const user = result.user

      const userDocRef = doc(db, 'users', user.uid)
      const userDoc = await getDoc(userDocRef)

      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          displayName: user.displayName,
          email: user.email,
          uid: user.uid,
          photoURL: user.photoURL,
          createdAt: new Date(),
        })
      }
    } catch (error) {
      console.log('Google with error', error.message)
    }
  }

  const handleLogout = () => signOut(auth)

  const value = useMemo(
    () => ({
      user,
      setUser,
      isAuthenticated: !!user,
      handleLogin,
      handleLogout,
      handleRegistration,
      loading,
      handleSignUpWithGoogle,
    }),
    [user, loading]
  )

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : <div className='Loading'>Loading...</div>}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
