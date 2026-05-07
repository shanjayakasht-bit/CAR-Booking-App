import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Car, CreditCard, User, LogOut, FileText, LayoutDashboard, Plus, TrendingUp, Users, Calendar, MapPin, Navigation, Trash2, Edit, CheckCircle, XCircle, Share2, Download, Eye } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts'
import LiveTracking from '../components/LiveTracking.jsx'
import { toast } from 'react-hot-toast'

const COLORS = ['#0f172a', '#f59e0b', '#64748b', '#fbbf24']

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('admin')
  const [showInvoice, setShowInvoice] = useState(null)
  const [bookingFilter, setBookingFilter] = useState('All')
  const [showVehicleModal, setShowVehicleModal] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [newVehicle, setNewVehicle] = useState({
    name: '',
    type: 'Luxury',
    price: 3500,
    seats: 5,
    ac: true,
    img: '',
    reg: '',
    status: 'Available',
    rating: 5.0
  })
  const [bookings, setBookings] = useState([])
  const [vehicles, setVehicles] = useState([])
  const [revenueData, setRevenueData] = useState([
    { month: 'Jan', revenue: 42000 },
    { month: 'Feb', revenue: 58000 },
    { month: 'Mar', revenue: 51000 },
    { month: 'Apr', revenue: 67000 },
    { month: 'May', revenue: 89000 },
    { month: 'Jun', revenue: 124000 },
  ])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, vehiclesRes] = await Promise.all([
          fetch('http://localhost:5000/api/bookings').then(r => r.json()),
          fetch('http://localhost:5000/api/vehicles').then(r => r.json())
        ])
        setBookings(bookingsRes)
        setVehicles(vehiclesRes)
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }
    fetchData()
  }, [])

  const drivers = ['Rajesh Kumar', 'Suresh Raina', 'Amit Singh', 'Vikram Rathore']

  const sendWhatsApp = (phone, message) => {
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const handleDownloadPDF = async () => {
    const element = document.getElementById('invoice-content')
    if (!element) return
    
    try {
      const canvas = await html2canvas(element, { scale: 2 })
      const imgData = canvas.toDataURL('image/png')
      const { jsPDF } = window.jspdf
      const pdf = new jsPDF('p', 'mm', 'a4')
      const imgProps = pdf.getImageProperties(imgData)
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`Invoice_${showInvoice.id}.pdf`)
      toast.success('PDF Downloaded')
    } catch (err) {
      console.error('PDF error:', err)
      toast.error('Failed to generate PDF')
    }
  }

  const handleApprove = async (booking) => {
    try {
      await fetch(`http://localhost:5000/api/bookings/${booking.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Approved' })
      })
      setBookings(bookings.map(b => b.id === booking.id ? { ...b, status: 'Approved' } : b))
      toast.success('Booking Approved')
      
      const msg = `Hello ${booking.customer}, Your booking for ${booking.car} on ${booking.date} has been APPROVED by Naga Cars & Travels. Your trip is confirmed!`
      sendWhatsApp(booking.phone, msg)
    } catch (error) {
      toast.error('Failed to approve booking')
    }
  }

  const handleAssignDriver = async (bookingId, driver, autoApprove = false) => {
    if (!driver || driver === 'Select Available Driver') {
      toast.error('Please select a driver')
      return
    }
    try {
      // 1. Update Booking (and approve if needed)
      const updateData = { driver }
      if (autoApprove) updateData.status = 'Approved'
      
      const bRes = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      })
      const updatedBooking = await bRes.json()

      // 2. Update local state
      setBookings(bookings.map(b => b.id === bookingId ? updatedBooking : b))
      
      // 3. Find a vehicle to assign the driver to (simplified logic)
      const vehicleToUpdate = vehicles.find(v => v.name === updatedBooking.car && (v.status === 'Available' || !v.driver))
      if (vehicleToUpdate) {
        const vRes = await fetch(`http://localhost:5000/api/vehicles/${vehicleToUpdate.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ driver, status: 'On Route' })
        })
        const updatedVehicle = await vRes.json()
        setVehicles(vehicles.map(v => v.id === vehicleToUpdate.id ? updatedVehicle : v))
      }

      toast.success(autoApprove ? `Booking Approved & Driver ${driver} assigned` : `Driver ${driver} assigned successfully`)
      
      if (autoApprove) {
        const msg = `Hello ${updatedBooking.customer}, Your booking for ${updatedBooking.car} has been APPROVED and Driver ${driver} has been assigned! trip starts soon.`
        sendWhatsApp(updatedBooking.phone, msg)
      }
    } catch (error) {
      toast.error('Failed to assign driver')
    }
  }

  const handleAddVehicle = async (e) => {
    e.preventDefault()
    if (!newVehicle.name || !newVehicle.reg) {
      toast.error('Please fill name and registration')
      return
    }
    try {
      const res = await fetch('http://localhost:5000/api/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newVehicle)
      })
      const data = await res.json()
      setVehicles([...vehicles, data])
      setShowVehicleModal(false)
      setNewVehicle({
        name: '', type: 'Luxury', price: 3500, seats: 5, ac: true, img: '', reg: '', status: 'Available', rating: 5.0
      })
      toast.success('Vehicle added to fleet')
    } catch (error) {
      toast.error('Failed to add vehicle')
    }
  }

  const handleDeleteVehicle = async (id) => {
    if (!window.confirm('Are you sure you want to remove this vehicle from the fleet?')) return
    try {
      await fetch(`http://localhost:5000/api/vehicles/${id}`, {
        method: 'DELETE'
      })
      setVehicles(vehicles.filter(v => v.id !== id))
      toast.success('Vehicle removed from fleet')
    } catch (error) {
      toast.error('Failed to delete vehicle')
    }
  }

  const handleUpdateVehicle = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(`http://localhost:5000/api/vehicles/${editingVehicle.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingVehicle)
      })
      
      if (!res.ok) {
        if (res.status === 404) {
          toast.error('Vehicle session expired. Refreshing...')
          setTimeout(() => window.location.reload(), 1500)
          return
        }
        throw new Error('Server error')
      }

      const data = await res.json()
      setVehicles(vehicles.map(v => v.id === editingVehicle.id ? data : v))
      setShowVehicleModal(false)
      setEditingVehicle(null)
      toast.success('Vehicle updated successfully')
    } catch (error) {
      console.error('Update error:', error)
      toast.error('Failed to update vehicle. Check console for details.')
    }
  }
  
  const openEditModal = (v) => {
    setEditingVehicle(v)
    setShowVehicleModal(true)
  }

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl text-center text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
               <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white/20 shadow-xl">
                  <User size={48} className="text-amber-500" />
               </div>
               <h3 className="text-2xl font-black mb-1 tracking-tight">Owner Portal</h3>
               <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Naga Command Center</p>
            </div>

            <nav className="bg-white rounded-[2rem] p-4 shadow-sm border border-slate-100 space-y-2">
               <button onClick={() => setActiveTab('admin')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${activeTab === 'admin' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>
                  <LayoutDashboard size={20} />
                  <span>Command Center</span>
               </button>
               <button onClick={() => setActiveTab('manage_bookings')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${activeTab === 'manage_bookings' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>
                  <Calendar size={20} />
                  <span>Manage Bookings</span>
               </button>
               <button onClick={() => setActiveTab('vehicles')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${activeTab === 'vehicles' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>
                  <Car size={20} />
                  <span>Fleet Control</span>
               </button>
               <button onClick={() => setActiveTab('distribution')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${activeTab === 'distribution' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>
                  <Share2 size={20} />
                  <span>Distribution</span>
               </button>
               <div className="h-px bg-slate-100 my-4"></div>
               <button 
                 onClick={() => { localStorage.removeItem('isAdmin'); window.location.href = '/'; }}
                 className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold"
               >
                  <LogOut size={20} />
                  <span>Exit System</span>
               </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
             <AnimatePresence mode="wait">
                {activeTab === 'admin' && (
                  <motion.div key="admin" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                     <div className="flex justify-between items-end mb-12">
                        <div>
                           <h2 className="font-playfair text-5xl font-black text-slate-900 mb-2">Outcome Overview</h2>
                           <p className="text-slate-500 font-medium">Real-time revenue and booking intelligence.</p>
                        </div>
                        <div className="flex gap-4">
                           <div className="bg-amber-500 text-slate-900 px-6 py-4 rounded-2xl font-black flex items-center gap-3 shadow-xl shadow-amber-200">
                              <TrendingUp size={20} /> Total: ₹2,48,500
                           </div>
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                        {[
                          { label: 'Today Revenue', value: '₹12,400', icon: <CreditCard />, color: 'text-green-500', bg: 'bg-green-50' },
                          { label: 'New Bookings', value: '14', icon: <Calendar />, color: 'text-blue-500', bg: 'bg-blue-50' },
                          { label: 'Active Trips', value: '08', icon: <Navigation />, color: 'text-amber-500', bg: 'bg-amber-50' },
                          { label: 'Pending Approvals', value: '03', icon: <CheckCircle />, color: 'text-purple-500', bg: 'bg-purple-50' },
                        ].map(stat => (
                          <div key={stat.label} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all">
                             <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                                {stat.icon}
                             </div>
                             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
                             <h4 className="text-2xl font-black text-slate-900">{stat.value}</h4>
                          </div>
                        ))}
                     </div>

                     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
                           <h3 className="font-black text-slate-900 text-xl mb-10">Monthly Revenue Stream</h3>
                           <div className="h-80">
                              <ResponsiveContainer width="100%" height="100%">
                                 <AreaChart data={revenueData}>
                                    <defs>
                                       <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                          <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1}/>
                                          <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                                       </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                                    <YAxis hide />
                                    <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} />
                                    <Area type="monotone" dataKey="revenue" stroke="#0f172a" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                                 </AreaChart>
                              </ResponsiveContainer>
                           </div>
                        </div>
                        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 flex flex-col items-center justify-center">
                           <h3 className="font-black text-slate-900 text-xl mb-10 self-start">Fleet Load</h3>
                           <div className="h-64 w-full">
                              <ResponsiveContainer width="100%" height="100%">
                                 <PieChart>
                                    <Pie data={vehicles.map(v => ({ name: v.name, value: 1 }))} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                       {vehicles.map((entry, index) => (
                                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                       ))}
                                    </Pie>
                                    <Tooltip />
                                 </PieChart>
                              </ResponsiveContainer>
                           </div>
                           <div className="grid grid-cols-2 gap-4 w-full mt-6">
                              {vehicles.slice(0, 4).map((f, i) => (
                                 <div key={i} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                    <span className="text-xs font-bold text-slate-500 line-clamp-1">{f.name}</span>
                                 </div>
                              ))}
                           </div>
                        </div>
                     </div>
                  </motion.div>
                )}

                {activeTab === 'manage_bookings' && (
                  <motion.div key="manage_bookings" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                     <div className="flex justify-between items-center mb-10">
                        <h2 className="font-playfair text-4xl font-black text-slate-900">Booking Management</h2>
                        <div className="flex gap-4">
                           {['All', 'Pending', 'Approved'].map(filter => (
                             <button 
                               key={filter} 
                               onClick={() => setBookingFilter(filter)}
                               className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${bookingFilter === filter ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-400 hover:bg-slate-50'}`}
                             >
                               {filter}
                             </button>
                           ))}
                        </div>
                     </div>

                     <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                        <table className="w-full text-left">
                           <thead>
                              <tr className="border-b border-slate-50">
                                 <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer & Vehicle</th>
                                 <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Fare</th>
                                 <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                 <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-slate-50">
                              {bookings.filter(b => bookingFilter === 'All' || b.status === bookingFilter).map((b, i) => (
                                <tr key={i} className="group hover:bg-slate-50/50 transition-all">
                                   <td className="px-10 py-8">
                                      <div className="flex items-center gap-4">
                                         <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white overflow-hidden shadow-lg group-hover:scale-110 transition-transform">
                                            <img src="https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80" alt="" className="w-full h-full object-cover" />
                                         </div>
                                         <div>
                                            <p className="font-black text-slate-900 text-lg">{b.customer || 'Guest User'}</p>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{b.car || 'Premium Sedan'}</p>
                                         </div>
                                      </div>
                                   </td>
                                   <td className="px-10 py-8">
                                      <p className="font-black text-slate-900 mb-1">{b.date}</p>
                                      <p className="text-sm font-black text-amber-500">{b.price}</p>
                                   </td>
                                   <td className="px-10 py-8">
                                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                         b.status === 'Pending' ? 'bg-amber-50 text-amber-500 border-amber-100' : 
                                         b.status === 'Approved' ? 'bg-green-50 text-green-500 border-green-100' :
                                         'bg-slate-50 text-slate-400 border-slate-100'
                                      }`}>
                                         {b.status}
                                      </span>
                                   </td>
                                   <td className="px-10 py-8">
                                      <div className="flex gap-2">
                                         {b.status !== 'Approved' && b.status !== 'Rejected' ? (
                                           <>
                                             <button onClick={() => handleApprove(b)} className="p-3 bg-green-500 text-white rounded-xl hover:shadow-lg transition-all"><CheckCircle size={18} /></button>
                                             <button onClick={() => handleReject(b)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"><XCircle size={18} /></button>
                                           </>
                                         ) : (
                                           <>
                                             <button onClick={() => setShowInvoice(b)} className="p-3 bg-slate-900 text-white rounded-xl flex items-center gap-2 px-5 font-bold text-xs uppercase">
                                                <FileText size={14} /> Invoice
                                             </button>
                                             <button className="p-3 bg-slate-100 text-slate-900 rounded-xl hover:bg-slate-200 transition-all"><Eye size={18} /></button>
                                           </>
                                         )}
                                      </div>
                                   </td>
                                </tr>
                              ))}
                           </tbody>
                        </table>
                     </div>
                  </motion.div>
                )}

                {activeTab === 'distribution' && (
                  <motion.div key="distribution" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                     <div className="mb-10">
                        <h2 className="font-playfair text-4xl font-black text-slate-900 mb-2">Customer Distribution</h2>
                        <p className="text-slate-500 font-medium">Assign drivers and balance fleet workload.</p>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
                           <h3 className="font-black text-slate-900 text-xl mb-8 flex items-center gap-3">
                              <Users className="text-amber-500" /> Unassigned Bookings
                           </h3>
                           <div className="space-y-6">
                              {bookings.filter(b => (b.status === 'Approved' || b.status === 'Pending' || b.status === 'Upcoming') && !b.driver).length > 0 ? (
                                 bookings.filter(b => (b.status === 'Approved' || b.status === 'Pending' || b.status === 'Upcoming') && !b.driver).map(b => (
                                   <div key={b.id} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-4">
                                      <div className="flex justify-between items-center">
                                         <div>
                                            <p className="font-black text-slate-900 text-lg">{b.customer}</p>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{b.car} • {b.date}</p>
                                         </div>
                                         <span className={`px-4 py-1.5 rounded-full text-[10px] font-black border border-slate-100 uppercase tracking-widest ${b.status === 'Approved' ? 'bg-green-50 text-green-500' : 'bg-amber-50 text-amber-500'}`}>
                                            {b.status === 'Approved' ? 'Ready for Driver' : 'Needs Approval'}
                                         </span>
                                      </div>
                                      <div className="flex gap-3">
                                         <select 
                                           id={`driver-select-${b.id}`}
                                           className="flex-grow bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-700 outline-none"
                                         >
                                            <option>Select Available Driver</option>
                                            {drivers.map(d => <option key={d}>{d}</option>)}
                                         </select>
                                         <button 
                                           onClick={() => {
                                             const driver = document.getElementById(`driver-select-${b.id}`).value
                                             handleAssignDriver(b.id, driver, b.status !== 'Approved')
                                           }} 
                                           className={`px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all ${b.status === 'Approved' ? 'bg-slate-900 text-white hover:bg-blue-600' : 'bg-amber-500 text-white hover:bg-amber-600'}`}
                                         >
                                           {b.status === 'Approved' ? 'Assign Driver' : 'Approve & Assign'}
                                         </button>
                                      </div>
                                   </div>
                                 ))
                              ) : (
                                 <div className="text-center py-12 text-slate-400">
                                    <Users size={48} className="mx-auto mb-4 opacity-20" />
                                    <p className="font-bold">No approved bookings awaiting driver assignment.</p>
                                 </div>
                              )}
                           </div>
                        </div>

                        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
                           <h3 className="font-black text-slate-900 text-xl mb-8 flex items-center gap-3">
                              <Navigation className="text-blue-500" /> Current Driver Workload
                           </h3>
                           <div className="space-y-6">
                              {vehicles.filter(v => v.driver && v.driver !== 'None').length > 0 ? (
                                 vehicles.filter(v => v.driver && v.driver !== 'None').map(v => (
                                   <div key={v.id} className="p-6 border border-slate-100 rounded-2xl flex justify-between items-center hover:bg-slate-50 transition-all">
                                      <div className="flex items-center gap-4">
                                         <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white">
                                            <Car size={20} />
                                         </div>
                                         <div>
                                            <p className="font-black text-slate-900">{v.driver}</p>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{v.name}</p>
                                         </div>
                                      </div>
                                      <div className="text-right">
                                         <p className="text-[10px] font-black text-green-500 bg-green-50 px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-1">Active</p>
                                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{v.reg}</p>
                                      </div>
                                   </div>
                                 ))
                              ) : (
                                 <div className="text-center py-12 text-slate-400">
                                    <Navigation size={48} className="mx-auto mb-4 opacity-20" />
                                    <p className="font-bold">No drivers are currently active on routes.</p>
                                 </div>
                              )}
                           </div>
                        </div>
                     </div>
                  </motion.div>
                )}

                {activeTab === 'vehicles' && (
                   <motion.div key="vehicles" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                      <div className="flex justify-between items-center mb-10">
                         <h2 className="font-playfair text-4xl font-black text-slate-900">Fleet Control</h2>
                         <button onClick={() => setShowVehicleModal(true)} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl">
                            <Plus size={20} /> Add Vehicle
                         </button>
                      </div>
                      <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm">
                         <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                               <tr>
                                  <th className="px-10 py-6">Vehicle</th>
                                  <th className="px-10 py-6">Status</th>
                                  <th className="px-10 py-6">Registration</th>
                                  <th className="px-10 py-6">Actions</th>
                               </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                               {vehicles.map(v => (
                                 <tr key={v.id} className="hover:bg-slate-50/50 transition-all">
                                    <td className="px-10 py-8 font-black text-slate-900">{v.name}</td>
                                    <td className="px-10 py-8">
                                       <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                          v.status === 'Available' ? 'bg-green-100 text-green-600' : 
                                          v.status === 'Maintenance' ? 'bg-amber-100 text-amber-600' : 
                                          'bg-blue-100 text-blue-600'
                                       }`}>
                                          {v.status || 'Available'}
                                       </span>
                                    </td>
                                    <td className="px-10 py-8 font-bold text-slate-500">{v.reg}</td>
                                    <td className="px-10 py-8 flex gap-2">
                                       <button onClick={() => openEditModal(v)} className="p-3 bg-slate-100 rounded-xl hover:bg-slate-900 hover:text-white transition-all"><Edit size={18} /></button>
                                       <button onClick={() => handleDeleteVehicle(v.id)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 size={18} /></button>
                                    </td>
                                 </tr>
                               ))}
                            </tbody>
                         </table>
                      </div>
                    </motion.div>
                 )}
              </AnimatePresence>
           </div>
         </div>
       </div>

       <AnimatePresence>
          {showInvoice && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
               <motion.div initial={{ y: 50, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.9 }} className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative">
                  <button onClick={() => setShowInvoice(null)} className="absolute top-8 right-8 p-3 bg-slate-50 rounded-full text-slate-400 hover:text-slate-900 transition-all">
                     <XCircle size={24} />
                  </button>
                  <div className="p-12" id="invoice-content">
                     <div className="flex justify-between items-start mb-16">
                        <div>
                           <div className="flex items-center gap-3 mb-4">
                              <div className="bg-slate-900 p-2 rounded-xl text-white">
                                 <Car size={24} />
                              </div>
                              <span className="text-2xl font-black text-slate-900 tracking-tighter">NAGA</span>
                           </div>
                           <p className="text-slate-400 text-sm font-medium">Naga Cars & Travels, Theni<br/>Tamil Nadu, 625531</p>
                        </div>
                        <div className="text-right">
                           <h2 className="text-4xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Invoice</h2>
                           <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">#{showInvoice.id}</p>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-12 mb-16">
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Bill To</p>
                           <p className="font-black text-slate-900 text-xl mb-1">{showInvoice.customer}</p>
                           <p className="text-slate-500 font-medium">{showInvoice.email}</p>
                        </div>
                        <div className="text-right">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Trip Details</p>
                           <p className="font-black text-slate-900 text-lg mb-1">{showInvoice.car}</p>
                           <p className="text-slate-500 font-medium">Travel Date: {showInvoice.date}</p>
                        </div>
                     </div>
                     <div className="border-y border-slate-100 py-8 mb-16">
                        <div className="flex justify-between items-center font-black text-slate-900 text-2xl">
                           <span className="tracking-tight">Grand Total</span>
                           <span className="text-amber-500">{showInvoice.price}</span>
                        </div>
                     </div>
                  </div>
                  <div className="px-12 pb-12">
                     <button onClick={handleDownloadPDF} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl hover:bg-slate-800 transition-all">
                        <Download size={20} /> Download PDF
                     </button>
                  </div>
               </motion.div>
            </motion.div>
          )}
       </AnimatePresence>

       <AnimatePresence>
          {showVehicleModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
               <motion.div initial={{ y: 50, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.9 }} className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden">
                  <div className="p-12">
                     <h2 className="font-playfair text-3xl font-black text-slate-900 mb-8">{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
                     <form onSubmit={editingVehicle ? handleUpdateVehicle : handleAddVehicle} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                           <div className="col-span-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Vehicle Name</label>
                              <input 
                                type="text" 
                                className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition-all font-bold"
                                placeholder="Toyota Innova Crysta"
                                value={editingVehicle ? editingVehicle.name : newVehicle.name}
                                onChange={(e) => editingVehicle ? setEditingVehicle({...editingVehicle, name: e.target.value}) : setNewVehicle({...newVehicle, name: e.target.value})}
                              />
                           </div>
                           <div>
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Registration Number</label>
                              <input 
                                type="text" 
                                className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition-all font-bold"
                                placeholder="TN 60 XX 0000"
                                value={editingVehicle ? editingVehicle.reg : newVehicle.reg}
                                onChange={(e) => editingVehicle ? setEditingVehicle({...editingVehicle, reg: e.target.value}) : setNewVehicle({...newVehicle, reg: e.target.value})}
                              />
                           </div>
                           <div>
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Status</label>
                              <select 
                                className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition-all font-bold appearance-none"
                                value={editingVehicle ? editingVehicle.status : newVehicle.status}
                                onChange={(e) => editingVehicle ? setEditingVehicle({...editingVehicle, status: e.target.value}) : setNewVehicle({...newVehicle, status: e.target.value})}
                              >
                                 <option>Available</option>
                                 <option>Maintenance</option>
                                 <option>On Route</option>
                              </select>
                           </div>
                           <div className="col-span-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Vehicle Image URL</label>
                              <input 
                                type="text" 
                                className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition-all font-bold text-xs"
                                placeholder="https://images.unsplash.com/..."
                                value={editingVehicle ? editingVehicle.img : newVehicle.img}
                                onChange={(e) => editingVehicle ? setEditingVehicle({...editingVehicle, img: e.target.value}) : setNewVehicle({...newVehicle, img: e.target.value})}
                              />
                           </div>
                        </div>
                        <div className="flex gap-4 pt-6">
                           <button type="button" onClick={() => { setShowVehicleModal(false); setEditingVehicle(null); }} className="flex-1 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition-all">Cancel</button>
                           <button type="submit" className="flex-2 bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:bg-slate-800 transition-all">
                              {editingVehicle ? 'Update Vehicle' : 'Add to Fleet'}
                           </button>
                        </div>
                     </form>
                  </div>
               </motion.div>
            </motion.div>
          )}
       </AnimatePresence>
    </div>
  )
}

export default AdminDashboard
