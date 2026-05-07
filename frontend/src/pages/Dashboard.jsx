import React from 'react'
import AdminDashboard from './AdminDashboard.jsx'
import CustomerDashboard from './CustomerDashboard.jsx'

const Dashboard = () => {
  const isAdmin = localStorage.getItem('isAdmin') === 'true'

  return (
    <>
      {isAdmin ? <AdminDashboard /> : <CustomerDashboard />}
    </>
  )
}

export default Dashboard
