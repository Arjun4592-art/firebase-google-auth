import React from 'react'
import { useAuth } from '../context/AuthProvider'

const Homepage = () => {
  const { user } = useAuth()

  return (
    <div>
      <div className='hero-section'>
        <div className='hero-details'>
          <h1>Hello {user ? user.displayName : 'User'}</h1>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eaque,
            praesentium?
          </p>
          <a href='/dashboard'>
            <button className='btn'>Go to Dashboard</button>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Homepage
