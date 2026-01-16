import React, { useState } from 'react'
import { Banner } from './index'
import { useAuth } from '../context/AuthProvider'
import { useNavigate } from 'react-router'

const Login = () => {
  const { handleLogin, handleSignUpWithGoogle } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await handleLogin(email, password)
      navigate('/dashboard')
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        console.log('No account found with this email. Please sign in')
      } else if (error.code === 'auth/wrong-password') {
        console.log('Incorrect password. Please try again.')
      } else {
        console.log('An Error occured. Please try again later.')
      }
    }
  }

  const handleGoogle = async () => {
    try {
      await handleSignUpWithGoogle()
      navigate('/dashboard')
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <Banner title='Login' />

      <div className='login-container'>
        <form onSubmit={handleSubmit}>
          <div className='input-group'>
            <label htmlFor=''>Enter your email</label>
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className='input-group'>
            <label htmlFor=''>Enter your password</label>
            <input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <input type='submit' value='Login' className='btn' />
          <div className='divider'>
            <span>OR</span>
          </div>
          <div className='sign-up-google'>
            <button className='btn' onClick={handleGoogle}>
              Sign-Up with Google
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
