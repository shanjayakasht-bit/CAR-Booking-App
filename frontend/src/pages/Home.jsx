import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Star, ShieldCheck, Sparkles, MapPin, Users, Wind, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const routes = [
  { from: "Theni", to: "Madurai", km: 72, time: "1h 30m", price: 1500 },
  { from: "Theni", to: "Coimbatore", km: 118, time: "2h 45m", price: 3200 },
  { from: "Madurai", to: "Kodaikanal", km: 120, time: "3h", price: 3500 },
  { from: "Theni", to: "Chennai", km: 535, time: "9h", price: 12000 }
]

const Home = () => {
  const [vehicles, setVehicles] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/vehicles')
      .then(res => res.json())
      .then(data => setVehicles(data.slice(0, 3)))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-slate-50/50">
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-amber-50 border border-amber-100 text-amber-600 text-xs font-bold uppercase tracking-widest mb-8">
              <Sparkles className="w-3.5 h-3.5" /> #1 Travel Service in Tamil Nadu
            </div>
            <h1 className="font-playfair text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.05]">
              Your Journey, <br/>
              <span className="text-gradient">Our Passion.</span>
            </h1>
            <p className="text-lg text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
              Experience luxury redefined with Naga Cars & Travels. Premium rentals, professional drivers, and seamless journeys across South India.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/vehicles" className="btn-primary flex items-center justify-center gap-2 text-lg group">
                Explore Our Fleet <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="btn-outline">
                View Popular Routes
              </button>
            </div>

            <div className="mt-16 flex items-center gap-10">
              <div>
                <p className="text-4xl font-black text-slate-900">15+</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Years Experience</p>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div>
                <p className="text-4xl font-black text-slate-900">50+</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Premium Vehicles</p>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div>
                <p className="text-4xl font-black text-slate-900">5K+</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Happy Clients</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-3xl scale-125"></div>
            <img 
              src="https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=2000" 
              alt="Premium Car" 
              className="relative z-10 w-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] transform hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute -bottom-10 right-0 lg:-right-10 z-20 glass p-6 rounded-3xl shadow-2xl max-w-[240px]">
                <div className="flex items-center gap-4 mb-3">
                    <div className="bg-green-100 p-2.5 rounded-xl text-green-600">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-slate-800 text-sm">Verified & Safe</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">All our vehicles undergo strict sanitization and 20-point safety checks.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-amber-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">📍 Local Favorites</span>
              <h2 className="font-playfair text-4xl md:text-5xl font-black text-slate-900 leading-tight">Popular Routes from Theni</h2>
            </div>
            <p className="text-slate-500 max-w-sm mb-1 font-medium">Fixed-price packages for our most frequently travelled destinations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {routes.map((route, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-xl transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                    <div className="bg-white p-3 rounded-2xl text-slate-900 shadow-sm">
                        <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black bg-white px-3 py-1 rounded-full text-slate-400 border border-slate-100 uppercase tracking-widest">{route.time}</span>
                </div>
                <div className="mb-8">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{route.from}</p>
                    <div className="flex items-center gap-3">
                        <span className="text-xl font-bold text-slate-900">{route.to}</span>
                        <ArrowRight className="w-4 h-4 text-amber-500" />
                    </div>
                </div>
                <div className="flex justify-between items-end pt-6 border-t border-slate-200">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Est. Fare</p>
                        <p className="text-2xl font-black text-slate-900">₹{route.price.toLocaleString()}</p>
                    </div>
                    <Link to={`/booking/1?from=${route.from}&to=${route.to}`} className="text-xs font-bold text-amber-600 underline cursor-pointer hover:text-amber-700">Book Now</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fleet */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
              <span className="text-amber-500 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">🚗 Premium Collection</span>
              <h2 className="font-playfair text-4xl md:text-6xl font-black text-slate-900 mb-6">Our Premium Fleet</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {vehicles.map((car) => (
              <div key={car.id} className="card-premium group">
                  <div className="h-64 overflow-hidden relative p-6 bg-slate-100/50">
                      <img src={car.img} alt={car.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-8">
                      <div className="flex justify-between items-start mb-6">
                          <div>
                              <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-1">{car.type}</p>
                              <h3 className="text-2xl font-black text-slate-900">{car.name}</h3>
                          </div>
                          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full">
                              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                              <span className="text-sm font-bold text-slate-700">{car.rating}</span>
                          </div>
                      </div>

                      <div className="flex gap-6 mb-8">
                          <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                                  <Users className="w-4 h-4" />
                              </div>
                              <span className="text-sm font-bold text-slate-600">{car.seats} Seats</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                                  <Wind className="w-4 h-4" />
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
                              <ChevronRight className="w-6 h-6" />
                          </Link>
                      </div>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
