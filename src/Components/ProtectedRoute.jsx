import { useAuth } from '../context/AuthProvider'
import { Navigate, Outlet } from 'react-router'
import Dashboard from './Dashboard'

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth()
  console.log(isAuthenticated, loading)

  if (loading) {
    return <div className='loading'>Loading...</div>
  }

  return isAuthenticated ? <Dashboard /> : <Navigate to='/login' replace />
}

export default ProtectedRoute
