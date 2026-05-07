import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Shield, Users, Fuel, Settings, CheckCircle2, ChevronRight, Calendar, Clock } from 'lucide-react'

const VehicleDetails = () => {
  const { id } = useParams()
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/vehicles/${id}`)
        const data = await res.json()
        setCar(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching car details:', error)
        setLoading(false)
      }
    }
    fetchCar()
  }, [id])

  if (loading) return <div className="pt-32 text-center font-black">Loading...</div>
  if (!car) return <div className="pt-32 text-center font-black">Vehicle Not Found</div>

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={16} />
          <Link to="/vehicles" className="hover:text-primary">Vehicles</Link>
          <ChevronRight size={16} />
          <span className="text-slate-900 font-medium">{car.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100"
             >
                <img src={car.img} alt={car.name} className="w-full h-[500px] object-cover" />
                <div className="p-8">
                   <div className="flex justify-between items-start mb-6">
                      <div>
                        <h1 className="text-4xl font-bold text-slate-900 mb-2">{car.name}</h1>
                        <div className="flex items-center gap-2">
                           <div className="flex text-accent-dark">
                              {[1,2,3,4,5].map(i => <Star key={i} size={18} fill={i <= Math.floor(car.rating) ? "currentColor" : "none"} />)}
                           </div>
                           <span className="text-slate-600 font-bold">{car.rating}</span>
                           <span className="text-slate-400 font-normal">(128 reviews)</span>
                        </div>
                      </div>
                      <div className="bg-primary/10 text-primary px-4 py-2 rounded-xl font-bold">
                        {car.type}
                      </div>
                   </div>

                   <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                     {car.description}
                   </p>

                   <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-b border-slate-100">
                      <div className="text-center">
                         <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Users className="text-primary" size={24} />
                         </div>
                         <p className="text-xs text-slate-400 mb-1">Capacity</p>
                         <p className="font-bold text-slate-900">{car.seats} Seats</p>
                      </div>
                      <div className="text-center">
                         <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Fuel className="text-primary" size={24} />
                         </div>
                         <p className="text-xs text-slate-400 mb-1">Fuel Type</p>
                         <p className="font-bold text-slate-900">Diesel/Petrol</p>
                      </div>
                      <div className="text-center">
                         <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Settings className="text-primary" size={24} />
                         </div>
                         <p className="text-xs text-slate-400 mb-1">Transmission</p>
                         <p className="font-bold text-slate-900">Manual/Auto</p>
                      </div>
                      <div className="text-center">
                         <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Shield className="text-primary" size={24} />
                         </div>
                         <p className="text-xs text-slate-400 mb-1">Safety</p>
                         <p className="font-bold text-slate-900">5-Star Rated</p>
                      </div>
                   </div>

                   <div className="mt-8">
                      <h3 className="text-xl font-bold mb-4">Features</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                         {[
                           'Bluetooth Connectivity', 'Power Windows', 'ABS & Airbags',
                           'GPS Navigation', 'Backup Camera', 'Climate Control'
                         ].map(f => (
                           <div key={f} className="flex items-center gap-2 text-slate-600">
                              <CheckCircle2 className="text-green-500" size={18} />
                              <span>{f}</span>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </motion.div>

             <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold mb-6">Terms & Conditions</h3>
                <ul className="space-y-3 text-slate-600 list-disc pl-5">
                   <li>Minimum age requirement is 21 years.</li>
                   <li>Original ID proof (Aadhar/Voter ID) is required at the time of pickup.</li>
                   <li>Fuel charges are not included in the rental price.</li>
                   <li>Extra hours will be charged as per standard rates.</li>
                </ul>
             </div>
          </div>

          {/* Sidebar Booking Card */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 sticky top-28">
                <div className="flex justify-between items-end mb-6">
                   <div>
                      <p className="text-slate-400 text-sm">Total Price</p>
                      <p className="text-4xl font-bold text-slate-900">₹{car.price.toLocaleString()}</p>
                   </div>
                   <span className="text-slate-400 mb-1">/per day</span>
                </div>

                <div className="space-y-4 mb-8">
                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Pickup Date</label>
                      <div className="flex items-center gap-3">
                         <Calendar className="text-primary" size={20} />
                         <input 
                            type="date" 
                            className="bg-transparent border-none outline-none font-medium text-slate-700 w-full cursor-pointer"
                            defaultValue={new Date().toISOString().split('T')[0]}
                          />
                      </div>
                   </div>
                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Pickup Time</label>
                       <div className="flex items-center gap-3">
                          <Clock className="text-primary" size={20} />
                          <input 
                            type="time" 
                            className="bg-transparent border-none outline-none font-medium text-slate-700 w-full cursor-pointer"
                            defaultValue="10:00"
                          />
                       </div>
                    </div>
                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Duration</label>
                      <select className="w-full bg-transparent border-none outline-none font-medium text-slate-700">
                         <option>1 Day</option>
                         <option>2 Days</option>
                         <option>3 Days</option>
                         <option>1 Week</option>
                      </select>
                   </div>
                </div>

                <Link to={`/booking/${car.id}`} className="w-full btn-primary py-4 text-center block text-lg font-bold">
                  Book This Ride
                </Link>

                <p className="text-center text-slate-400 text-sm mt-4">
                  No hidden fees. Instant confirmation.
                </p>

                <hr className="my-8 border-slate-100" />

                <div className="space-y-4">
                   <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-50 rounded-lg">
                        <Clock className="text-blue-600" size={20} />
                      </div>
                      <span className="text-sm font-medium text-slate-700">24/7 Roadside Assistance</span>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="p-2 bg-green-50 rounded-lg">
                        <CheckCircle2 className="text-green-600" size={20} />
                      </div>
                      <span className="text-sm font-medium text-slate-700">Free Cancellation (24h before)</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VehicleDetails
