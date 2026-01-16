import { Routes, Route } from 'react-router'
import { Homepage, Login, Registration, Navbar } from './Components/index'

import Dashboard from './Components/Dashboard'
import ProtectedRoute from './Components/ProtectedRoute'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' exact element={<Homepage />} />
        <Route path='/login' exact element={<Login />} />
        <Route path='/registration' exact element={<Registration />} />

        <Route element={<ProtectedRoute />}>
          <Route
            path='/dashboard'
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </>
  )
}

export default App
