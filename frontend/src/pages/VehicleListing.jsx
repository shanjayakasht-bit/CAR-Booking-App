import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, ChevronDown, Users, Wind, ShieldCheck, Star, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const VehicleListing = () => {
  const [vehiclesData, setVehiclesData] = useState([])
  const [filterType, setFilterType] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/vehicles')
        const data = await res.json()
        setVehiclesData(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching vehicles:', error)
        setLoading(false)
      }
    }
    fetchVehicles()
  }, [])

  const filteredVehicles = vehiclesData.filter(v => 
    (filterType === 'All' || v.type.includes(filterType)) &&
    (v.name.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <span className="text-amber-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">🚗 Premium Fleet</span>
          <h1 className="font-playfair text-4xl md:text-6xl font-black text-slate-900 mb-6">Explore Our Fleet</h1>
          <p className="text-slate-500 max-w-2xl font-medium">Choose from our wide range of meticulously maintained vehicles, perfect for any journey, group size, or terrain.</p>
        </div>

        {/* Search & Filters */}
        <div className="bg-slate-50 p-4 rounded-[2rem] border border-slate-100 flex flex-col md:flex-row gap-4 mb-16">
          <div className="flex-grow relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for vehicles (e.g. Innova)..." 
              className="w-full pl-14 pr-6 py-4 bg-white rounded-2xl border-none focus:ring-2 focus:ring-slate-200 outline-none transition-all font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <select 
                className="appearance-none pl-6 pr-12 py-4 bg-white rounded-2xl border-none focus:ring-2 focus:ring-slate-200 outline-none cursor-pointer font-bold text-slate-700"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="All">All Types</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Van">Van</option>
                <option value="Bus">Bus</option>
              </select>
              <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredVehicles.map((car, index) => (
            <motion.div 
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card-premium group"
            >
              <div className="h-64 overflow-hidden relative p-6 bg-slate-100/50">
                 <img src={car.img} alt={car.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black text-slate-900 shadow-sm border border-slate-100 flex items-center gap-2">
                       <ShieldCheck size={14} className="text-green-500" /> Verified
                    </span>
                 </div>
              </div>
              <div className="p-8">
                 <div className="flex justify-between items-start mb-6">
                    <div>
                       <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-1">{car.type}</p>
                       <h3 className="text-2xl font-black text-slate-900">{car.name}</h3>
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full">
                       <Star size={14} className="fill-amber-500 text-amber-500" />
                       <span className="text-sm font-bold text-slate-700">{car.rating}</span>
                    </div>
                 </div>

                 <div className="flex gap-6 mb-8">
                    <div className="flex items-center gap-2.5">
                       <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                          <Users size={16} />
                       </div>
                       <span className="text-sm font-bold text-slate-600">{car.seats} Seats</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                       <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                          <Wind size={16} />
                       </div>
                       <span className="text-sm font-bold text-slate-600">{car.ac ? 'AC' : 'Non-AC'}</span>
                    </div>
                 </div>

                 <div className="flex justify-between items-center pt-8 border-t border-slate-100">
                    <div>
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Starting from</p>
                       <div className="flex items-end gap-1">
                          <span className="text-3xl font-black text-slate-900">₹{car.price}</span>
                          <span className="text-slate-400 font-bold text-sm pb-1">/km</span>
                       </div>
                    </div>
                    <Link to={`/vehicle/${car.id}`} className="bg-slate-900 text-white w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg">
                       <ChevronRight size={24} />
                    </Link>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VehicleListing
