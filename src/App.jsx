import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { DashboardProvider } from './contexts/DashboardContext'
import DashboardLayout from './components/layout/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Challenges from './pages/Challenges'
import Settings from './pages/Settings'

function App() {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="challenges" element={<Challenges />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </DashboardProvider>
  )
}

export default App