import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Car, User, Calendar, MapPin, Navigation, Plus, FileText, ChevronRight, Star, Clock, Bell, Settings } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import LiveTracking from '../components/LiveTracking.jsx'
import AIAssistant from '../components/AIAssistant.jsx'
import { Bot } from 'lucide-react'

const CustomerDashboard = () => {
  const [bookings, setBookings] = useState([])
  const [activeTab, setActiveTab] = useState('home')
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const loggedUser = localStorage.getItem('user')
    if (!loggedUser) {
      navigate('/login')
      return
    }
    const parsedUser = JSON.parse(loggedUser)
    setUser(parsedUser)

    const fetchBookings = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/bookings')
        const data = await res.json()
        // Filter bookings by logged-in user's email
        const userBookings = data.filter(b => b.email === parsedUser.email)
        setBookings(userBookings)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching bookings:', error)
        setLoading(false)
      }
    }
    fetchBookings()
  }, [])

  return (
    <div className="pt-32 pb-20 bg-[#f8fafc] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Navigation */}
          <div className="lg:col-span-3">
             <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 sticky top-32">
                <div className="flex items-center gap-4 mb-10 pb-8 border-b border-slate-50">
                   <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-amber-500 shadow-lg">
                      <User size={28} />
                   </div>
                   <div>
                      <h3 className="font-black text-slate-900 leading-tight text-lg">{user?.name || 'Customer'}</h3>
                      <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Premium Member</p>
                   </div>
                </div>

                <nav className="space-y-2">
                   <button onClick={() => setActiveTab('home')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${activeTab === 'home' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>
                      <Navigation size={20} />
                      <span>Home</span>
                   </button>
                   <button onClick={() => setActiveTab('trips')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${activeTab === 'trips' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>
                      <Car size={20} />
                      <span>My Trips</span>
                   </button>
                   <button onClick={() => setActiveTab('tracking')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${activeTab === 'tracking' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}>
                      <MapPin size={20} />
                      <span>Live Tracking</span>
                   </button>
                   <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all font-bold">
                      <Bell size={20} />
                      <span>Notifications</span>
                   </button>
                   <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all font-bold">
                      <Settings size={20} />
                      <span>Settings</span>
                   </button>
                </nav>
             </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9"> 
             <AnimatePresence mode="wait">
                {activeTab === 'home' && (
                  <motion.div key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                     {/* Welcome Header */}
                     <div className="flex justify-between items-center mb-10">
                        <div>
                           <h1 className="text-5xl font-black text-slate-900 font-playfair mb-2">Hello, {user?.name?.split(' ')[0] || 'Guest'}</h1>
                           <p className="text-slate-500 font-medium">Where would you like to go today?</p>
                        </div>
                        <Link to="/vehicles" className="bg-amber-500 text-slate-900 px-8 py-4 rounded-[1.5rem] font-black flex items-center gap-3 shadow-xl shadow-amber-200 hover:scale-105 transition-all">
                           <Plus size={20} /> New Booking
                        </Link>
                     </div>

                     {/* Active Trip Card */}
                     <div className="bg-slate-900 rounded-[3rem] p-10 text-white mb-12 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                        <div className="relative z-10">
                           <div className="flex justify-between items-start mb-10">
                              <div>
                                 <span className="bg-amber-500 text-slate-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">On Duty Now</span>
                                 <h2 className="text-3xl font-black mb-2">Driver is arriving soon</h2>
                                 <p className="text-slate-400 font-medium">Your Toyota Innova (TN 60 AZ 1234) is 2.4km away.</p>
                              </div>
                              <div className="text-right">
                                 <p className="text-4xl font-black text-amber-500 mb-1">08 min</p>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estimated Arrival</p>
                              </div>
                           </div>
                           <div className="flex gap-4">
                              <button onClick={() => setActiveTab('tracking')} className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-amber-500 transition-all">
                                 <Navigation size={18} /> View on Map
                              </button>
                              <button className="bg-white/10 text-white px-8 py-4 rounded-2xl font-bold border border-white/10 hover:bg-white/20 transition-all">
                                 Contact Driver
                              </button>
                           </div>
                        </div>
                     </div>

                     {/* Weather & Alerts */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white flex items-center justify-between shadow-xl shadow-blue-100">
                           <div>
                              <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Destination Weather</p>
                              <h4 className="text-3xl font-black mb-1">28°C • Madurai</h4>
                              <p className="text-sm font-medium opacity-80">Sunny skies, perfect for travel.</p>
                           </div>
                           <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white">
                              <Star size={32} />
                           </div>
                        </div>
                        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex items-center gap-6">
                           <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-amber-500">
                              <Bell size={24} />
                           </div>
                           <div>
                              <p className="font-black text-slate-900">1 New Message</p>
                              <p className="text-sm text-slate-500 font-medium">Driver Rajesh has reached pickup.</p>
                           </div>
                        </div>
                     </div>

                     {/* Stats & History Grid */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm overflow-hidden">
                           <div className="flex justify-between items-center mb-8">
                              <h3 className="text-xl font-black text-slate-900">Payment History</h3>
                              <button onClick={() => setActiveTab('trips')} className="text-amber-500 font-bold text-sm flex items-center gap-1">Invoices <ChevronRight size={16} /></button>
                           </div>
                           <div className="space-y-6">
                              {bookings.slice(0, 3).map((b, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer border-b border-slate-50 last:border-none">
                                   <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                                      <FileText size={18} />
                                   </div>
                                   <div className="flex-grow">
                                      <p className="font-black text-slate-900 text-sm">#{b.id}</p>
                                      <p className="text-[10px] font-bold text-slate-400 uppercase">{b.date}</p>
                                   </div>
                                   <div className="text-right">
                                      <p className="text-sm font-black text-slate-900">{b.price}</p>
                                      <p className="text-[10px] font-bold text-green-500 uppercase">Paid</p>
                                   </div>
                                </div>
                              ))}
                           </div>
                        </div>

                        <div className="space-y-8">
                           <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-lg transition-all cursor-pointer group">
                              <div className="flex items-center gap-4">
                                 <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform">
                                    <Star size={24} fill="currentColor" />
                                 </div>
                                 <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Travel Loyalty</p>
                                    <h4 className="text-xl font-black text-slate-900">Gold Status</h4>
                                 </div>
                              </div>
                              <ChevronRight className="text-slate-300" />
                           </div>

                           <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
                              <div className="absolute bottom-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mb-16 blur-3xl"></div>
                              <h4 className="text-lg font-black mb-4">AI Concierge Support</h4>
                              <p className="text-slate-400 text-sm font-medium mb-6 leading-relaxed">Your personal travel assistant is online. Need to change your route or add a stop?</p>
                              <button 
                                onClick={() => setIsAIChatOpen(true)}
                                className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-sm hover:bg-amber-500 transition-colors flex items-center justify-center gap-2"
                              >
                                <Bot size={18} className="text-amber-500" /> Start Naga AI
                              </button>
                           </div>
                        </div>
                     </div>

                     {/* Frequent Routes */}
                     <div className="mt-12">
                        <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                           <MapPin className="text-blue-500" size={20} /> Frequent Routes
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           {[
                              { from: 'Theni', to: 'Madurai', price: '₹1,200', time: '1.5 hrs' },
                              { from: 'Theni', to: 'Kochi', price: '₹4,500', time: '4 hrs' },
                              { from: 'Theni', to: 'Chennai', price: '₹9,800', time: '9 hrs' },
                           ].map((route, i) => (
                              <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                                 <div className="flex justify-between items-start mb-4">
                                    <div className="bg-slate-50 p-3 rounded-xl text-slate-400 group-hover:text-blue-500 transition-colors">
                                       <Navigation size={20} />
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{route.time}</span>
                                 </div>
                                 <p className="font-black text-slate-900 mb-1">{route.from} → {route.to}</p>
                                 <div className="flex justify-between items-center mt-6">
                                    <span className="font-black text-blue-600">{route.price}</span>
                                    <button className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">Quick Book</button>
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>
                  </motion.div>
                )}

                {activeTab === 'trips' && (
                   <motion.div key="trips" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h2 className="text-4xl font-black text-slate-900 font-playfair mb-10">My Trip History</h2>
                      <div className="space-y-6">
                         {bookings.map(b => (
                            <div key={b.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 hover:shadow-xl transition-all group">
                               <div className="w-48 h-32 rounded-2xl overflow-hidden bg-slate-50 p-4 shrink-0">
                                  <img src={b.img || 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80'} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                               </div>
                               <div className="flex-grow">
                                  <div className="flex justify-between items-start mb-6">
                                     <div>
                                        <h3 className="text-2xl font-black text-slate-900 mb-1">{b.car}</h3>
                                        <div className="flex items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
                                           <span className="flex items-center gap-1"><Calendar size={14} /> {b.date}</span>
                                           <span className="flex items-center gap-1"><Clock size={14} /> 10:30 AM</span>
                                        </div>
                                     </div>
                                     <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                        b.status === 'Approved' ? 'bg-green-100 text-green-600' : 
                                        b.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'
                                     }`}>
                                        {b.status}
                                     </span>
                                  </div>
                                  <div className="flex gap-4">
                                     <button className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-all">View Invoice</button>
                                     <button className="px-8 py-3 bg-slate-50 text-slate-900 rounded-2xl font-bold border border-slate-100 hover:bg-slate-100 transition-all">Re-book Ride</button>
                                  </div>
                               </div>
                            </div>
                         ))}
                      </div>
                   </motion.div>
                )}

                {activeTab === 'tracking' && (
                   <motion.div key="tracking" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                      <LiveTracking />
                   </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>
      </div>

      {/* AI Assistant Overlay */}
      <AIAssistant 
        isOpen={isAIChatOpen} 
        onClose={() => setIsAIChatOpen(false)} 
        userData={user}
        bookings={bookings}
      />

      {/* Floating AI Button */}
      {!isAIChatOpen && (
        <motion.button
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setIsAIChatOpen(true)}
          className="fixed bottom-10 right-10 w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-2xl z-50 border-4 border-white hover:bg-amber-500 transition-colors group"
        >
          <Bot size={28} className="group-hover:text-slate-900 transition-colors" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
        </motion.button>
      )}
    </div>
  )
}

export default CustomerDashboard
