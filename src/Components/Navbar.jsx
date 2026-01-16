import React, { useEffect } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthProvider'

const Navbar = () => {
  const { isAuthenticated, handleLogout, loading } = useAuth()

  useEffect(() => {
    const listItem = document.querySelectorAll('.list-item')
    listItem.forEach((item) => {
      item.addEventListener('click', (e) => {
        listItem.forEach((anotherItem) =>
          anotherItem.classList.remove('active')
        )
        console.log(item)
        e.preventDefault()
        item.classList.add('active')
      })
    })
  }, [])

  return loading ? (
    <div className='loading'>Loading</div>
  ) : (
    <div className='navbar'>
      <Link to='/' className='navbar-logo'>
        Firebase
      </Link>

      <ul className='navbar-list'>
        <li className='list-item active'>
          <Link className='list-link' to='/'>
            Home
          </Link>
        </li>
        <li className='list-item'>
          <Link className='list-link' to='/'>
            Contact Us
          </Link>
        </li>
        <li className='list-item'>
          <Link className='list-link' to='/'>
            About Us
          </Link>
        </li>
      </ul>
      <div className='btn-group'>
        {!isAuthenticated ? (
          <>
            <button
              className='btn'
              onClick={() => (window.location.href = '/login')}
            >
              Login
            </button>
            <button
              className='btn'
              onClick={() => (window.location.href = '/registration')}
            >
              Registration
            </button>
          </>
        ) : (
          <button className='btn' onClick={() => handleLogout()}>
            Logout
          </button>
        )}
      </div>
    </div>
  )
}

export default Navbar
