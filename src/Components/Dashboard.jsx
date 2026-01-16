import React from 'react'
import { Banner } from './index'
import { useAuth } from '../context/AuthProvider'

const Dashboard = () => {
  const { user } = useAuth()
  console.log(user)
  return (
    <div>
      <Banner title='Dashboard' />

      <h1>{user ? user.displayName : 'User'}</h1>
      <img src={user.photoURL} alt='' />
    </div>
  )
}

export default Dashboard
