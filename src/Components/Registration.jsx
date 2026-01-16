import React, { useState } from 'react'
import { Banner } from './index'
import { useAuth } from '../context/AuthProvider'
import { useNavigate } from 'react-router'

const Login = () => {
  const { handleRegistration, handleSignUpWithGoogle } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await handleRegistration(email, password, name)

      navigate('/dashboard')
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log('This email is already registered.')
      } else {
        console.log(error.message)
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
      <Banner title='Registration' />

      <div className='login-container'>
        <form onSubmit={handleSubmit}>
          <div className='input-group'>
            <label htmlFor=''>Enter your Name</label>
            <input
              type='text'
              value={name}
              required
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className='input-group'>
            <label htmlFor=''>Enter your email</label>
            <input
              type='email'
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className='input-group'>
            <label htmlFor=''>Enter your password</label>
            <input
              type='password'
              required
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
