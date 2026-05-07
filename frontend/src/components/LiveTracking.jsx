import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Phone, MessageSquare, Car, Clock, ShieldCheck, User } from 'lucide-react'

const LiveTracking = ({ vehicleName = 'Toyota Innova Crysta', registration = 'TN 60 AZ 1234' }) => {
  const [progress, setProgress] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 0.2 : 100))
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row h-full min-h-[600px]">
      {/* Map Section */}
      <div className="flex-grow relative bg-slate-100 overflow-hidden">
        {/* Simple Simulated Map Grid */}
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}></div>
        
        {/* Simulated Road Path */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 600">
          <path 
            d="M 100 500 Q 200 450 300 480 T 500 400 T 700 100" 
            fill="none" 
            stroke="#e2e8f0" 
            strokeWidth="20" 
            strokeLinecap="round" 
          />
          <path 
            d="M 100 500 Q 200 450 300 480 T 500 400 T 700 100" 
            fill="none" 
            stroke="#f59e0b" 
            strokeWidth="4" 
            strokeDasharray="10 10" 
            strokeLinecap="round" 
          />
          
          {/* Destination Marker */}
          <g transform="translate(700, 100)">
            <motion.circle 
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              r="20" 
              fill="#f59e0b" 
              fillOpacity="0.2" 
            />
            <circle r="6" fill="#f59e0b" />
            <MapPin className="text-slate-900" size={32} x="-16" y="-40" />
          </g>

          {/* User Location */}
          <g transform="translate(100, 500)">
             <circle r="8" fill="#3b82f6" />
             <div className="absolute -top-10 -left-10 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">Your Home</div>
          </g>

          {/* Moving Car */}
          <motion.g 
            style={{ 
              offsetPath: "path('M 100 500 Q 200 450 300 480 T 500 400 T 700 100')",
              offsetDistance: `${progress}%`
            }}
          >
             <motion.div 
               animate={{ y: [0, -5, 0] }}
               transition={{ repeat: Infinity, duration: 1 }}
               className="bg-slate-900 text-white p-3 rounded-2xl shadow-2xl flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
             >
                <Car size={24} />
             </motion.div>
          </motion.g>
        </svg>

        {/* GPS Status Overlay */}
        <div className="absolute top-6 left-6 flex flex-col gap-3">
           <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-black text-slate-900 uppercase tracking-widest">Live GPS Tracking</span>
           </div>
           <div className="bg-slate-900/90 backdrop-blur text-white px-4 py-2 rounded-2xl shadow-lg flex items-center gap-3">
              <Navigation size={14} className="text-amber-500" />
              <span className="text-xs font-bold">Heading North-East</span>
           </div>
        </div>
      </div>

      {/* Info Sidebar */}
      <div className="w-full md:w-[380px] bg-white p-8 border-l border-slate-100 flex flex-col justify-between">
         <div>
            <div className="flex justify-between items-start mb-10">
               <div>
                  <h2 className="text-2xl font-black text-slate-900 mb-1">Arriving Soon</h2>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Estimated Arrival: 12:45 PM</p>
               </div>
               <div className="bg-amber-50 p-4 rounded-2xl text-amber-600 flex flex-col items-center">
                  <span className="text-2xl font-black leading-none">8</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">Mins</span>
               </div>
            </div>

            <div className="space-y-8">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl overflow-hidden p-2 flex items-center justify-center border border-slate-100">
                     <Car size={32} className="text-slate-400" />
                  </div>
                  <div>
                     <h4 className="text-lg font-black text-slate-900">{vehicleName}</h4>
                     <p className="text-slate-500 font-bold text-sm tracking-widest">{registration}</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                     <Clock size={18} className="mx-auto mb-2 text-slate-400" />
                     <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Distance</p>
                     <p className="font-black text-slate-900">2.4 KM</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                     <ShieldCheck size={18} className="mx-auto mb-2 text-green-500" />
                     <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Safety</p>
                     <p className="font-black text-slate-900">Verified</p>
                  </div>
               </div>

               <div className="p-6 bg-slate-900 rounded-[2rem] text-white flex items-center gap-6 shadow-xl">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center overflow-hidden border border-white/20">
                     <User size={32} />
                  </div>
                  <div className="flex-grow">
                     <p className="text-xs font-bold text-slate-400 mb-1">Your Captain</p>
                     <h4 className="text-lg font-black">Rajesh Kumar</h4>
                  </div>
               </div>
            </div>
         </div>

         <div className="flex gap-4 pt-8 border-t border-slate-100 mt-8">
            <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 p-4 rounded-2xl transition-all flex items-center justify-center gap-2 font-bold">
               <MessageSquare size={20} /> Chat
            </button>
            <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white p-4 rounded-2xl transition-all flex items-center justify-center gap-2 font-bold shadow-lg">
               <Phone size={20} /> Call
            </button>
         </div>
      </div>
    </div>
  )
}

export default LiveTracking
