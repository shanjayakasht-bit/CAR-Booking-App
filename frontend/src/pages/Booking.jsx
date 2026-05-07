import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, Wallet, Calendar, MapPin, User, Mail, Phone, ChevronRight } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Booking = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    customer: '',
    email: '',
    phone: '',
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
    payment: 'card'
  })

  useEffect(() => {
    // Check for route params from Home page
    const params = new URLSearchParams(location.search)
    const from = params.get('from')
    const to = params.get('to')
    
    if (from && to) {
      setFormData(prev => ({
        ...prev,
        pickup: from,
        dropoff: to
      }))
      // If route is pre-selected, maybe the user wants to see the price immediately
    }
  }, [location])
  const [car, setCar] = useState(null)
  const [distance, setDistance] = useState(0)
  const [estimatedPrice, setEstimatedPrice] = useState(0)

  useEffect(() => {
    // Pre-fill user data if logged in
    const loggedUser = localStorage.getItem('user')
    if (loggedUser) {
      const user = JSON.parse(loggedUser)
      setFormData(prev => ({
        ...prev,
        customer: user.name,
        email: user.email
      }))
    }
  }, [])

  // Real Distance Table (Common Routes from Theni/Madurai)
  const routeDistances = {
    'theni-madurai': 75,
    'madurai-theni': 75,
    'theni-chennai': 530,
    'chennai-theni': 530,
    'theni-coimbatore': 165,
    'coimbatore-theni': 165,
    'theni-kodaikanal': 85,
    'kodaikanal-theni': 85,
    'theni-kochi': 225,
    'kochi-theni': 225,
    'madurai-kodaikanal': 115,
    'kodaikanal-madurai': 115
  }

  useEffect(() => {
    fetch(`http://localhost:5000/api/vehicles/${id}`)
      .then(res => res.json())
      .then(data => setCar(data))
      .catch(err => console.error(err))
  }, [id])

  useEffect(() => {
    if (formData.pickup && formData.dropoff) {
      const routeKey = `${formData.pickup.toLowerCase().trim()}-${formData.dropoff.toLowerCase().trim()}`
      let dist = routeDistances[routeKey]
      
      if (!dist) {
        // Fallback: More realistic pseudo-random distance based on characters but scaled better
        dist = Math.floor((formData.pickup.length + formData.dropoff.length) * 8)
      }
      
      setDistance(dist)
      if (car) {
        setEstimatedPrice(dist * car.price)
      } else {
        setEstimatedPrice(dist * 12) // Default 12/km if car not loaded
      }
    }
  }, [formData.pickup, formData.dropoff, car])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleBooking = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          carId: id,
          price: `₹${(estimatedPrice + (estimatedPrice * 0.18)).toLocaleString()}`,
          distance: `${distance} km`
        })
      })

      if (!response.ok) throw new Error('Booking failed')

      setLoading(false)
      toast.success('Booking Successful! Check your dashboard.')
      
      // WhatsApp notification
      const msg = `Hello ${formData.customer}, Your booking for car ID: ${id} on ${formData.date} at ${formData.time} has been RECEIVED by Naga Cars & Travels. \n\nRoute: ${formData.pickup} to ${formData.dropoff}\nEst. Distance: ${distance} km\nTotal Fare: ₹${(estimatedPrice + (estimatedPrice * 0.18)).toLocaleString()}\n\nWe will approve it shortly!`
      const encodedMsg = encodeURIComponent(msg)
      window.open(`https://wa.me/${formData.phone}?text=${encodedMsg}`, '_blank')

      navigate('/dashboard')
    } catch (error) {
      console.error('Booking error:', error)
      setLoading(false)
      toast.error('Booking failed. Please try again.')
    }
  }

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Complete Your Booking</h1>
          <p className="text-slate-600">You're just a few steps away from your premium ride.</p>
        </div>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
          <div className={`absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-500`} style={{ width: `${(step-1)*50}%` }}></div>
          
          {[1, 2, 3].map(i => (
            <div key={i} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step >= i ? 'bg-primary text-white' : 'bg-white text-slate-400 border-4 border-slate-200'}`}>
              {i}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
           <form onSubmit={handleBooking}>
              <div className="p-8 md:p-12">
                 {step === 1 && (
                   <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                         <User className="text-primary" /> Personal Information
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                            <input required name="customer" value={formData.customer} onChange={handleChange} type="text" placeholder="John Doe" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                            <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@example.com" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                            <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91 98765 43210" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Aadhar Number (Optional)</label>
                            <input type="text" placeholder="XXXX XXXX XXXX" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                      </div>
                      <button type="button" onClick={() => setStep(2)} className="mt-12 btn-primary w-full flex items-center justify-center gap-2">
                        Next Step <ChevronRight size={20} />
                      </button>
                   </motion.div>
                 )}

                 {step === 2 && (
                   <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                         <MapPin className="text-primary" /> Trip Details
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Pickup Location</label>
                            <input required name="pickup" value={formData.pickup} onChange={handleChange} type="text" placeholder="Enter Pickup Address" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Drop-off Location</label>
                            <input required name="dropoff" value={formData.dropoff} onChange={handleChange} type="text" placeholder="Enter Destination" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Pickup Date</label>
                            <input required name="date" value={formData.date} onChange={handleChange} type="date" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Pickup Time</label>
                            <input required name="time" value={formData.time} onChange={handleChange} type="time" className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-primary/20 outline-none" />
                         </div>
                      </div>
                      <div className="flex gap-4 mt-12">
                        <button type="button" onClick={() => setStep(1)} className="flex-1 py-4 rounded-xl border border-slate-200 font-bold hover:bg-slate-50 transition-all">Back</button>
                        <button type="button" onClick={() => setStep(3)} className="flex-[2] btn-primary flex items-center justify-center gap-2">Next Step <ChevronRight size={20} /></button>
                      </div>
                   </motion.div>
                 )}

                 {step === 3 && (
                   <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                         <CreditCard className="text-primary" /> Payment Method
                      </h2>
                      <div className="space-y-4 mb-12">
                         {[
                           { id: 'card', name: 'Credit / Debit Card', icon: <CreditCard className="text-blue-500" /> },
                           { id: 'upi', name: 'UPI (PhonePe / GPay)', icon: <Wallet className="text-purple-500" /> },
                           { id: 'cash', name: 'Pay at Pickup', icon: <Wallet className="text-green-500" /> },
                         ].map(method => (
                           <label key={method.id} className="flex items-center gap-4 p-5 rounded-2xl border border-slate-100 hover:border-primary/50 cursor-pointer transition-all group has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
                              <input type="radio" name="payment" value={method.id} className="w-5 h-5 text-primary focus:ring-primary" defaultChecked={method.id === 'card'} />
                              <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-white transition-colors">{method.icon}</div>
                              <span className="font-bold text-slate-700">{method.name}</span>
                           </label>
                         ))}
                      </div>

                       <div className="bg-slate-900 rounded-2xl p-8 text-white mb-8">
                          <div className="flex justify-between items-center mb-4 text-slate-400">
                             <span>Estimated Distance</span>
                             <span className="text-white font-bold">{distance} km</span>
                          </div>
                          <div className="flex justify-between items-center mb-4 text-slate-400">
                             <span>Base Fare (₹12/km)</span>
                             <span>₹{estimatedPrice.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center mb-4 text-slate-400">
                             <span>GST (18%)</span>
                             <span>₹{(estimatedPrice * 0.18).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center pt-4 border-t border-slate-700 font-bold text-xl">
                             <span>Grand Total</span>
                             <span className="text-accent">₹{(estimatedPrice + (estimatedPrice * 0.18)).toLocaleString()}</span>
                          </div>
                       </div>

                      <div className="flex gap-4">
                        <button type="button" onClick={() => setStep(2)} className="flex-1 py-4 rounded-xl border border-slate-200 font-bold hover:bg-slate-50 transition-all">Back</button>
                        <button 
                          type="submit" 
                          disabled={loading}
                          className="flex-[2] btn-accent flex items-center justify-center gap-2 text-lg font-bold disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          {loading ? 'Processing...' : 'Pay & Confirm Booking'}
                        </button>
                      </div>
                   </motion.div>
                 )}
              </div>
           </form>
        </div>
      </div>
    </div>
  )
}

export default Booking
