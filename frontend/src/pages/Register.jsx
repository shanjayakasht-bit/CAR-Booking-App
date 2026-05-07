import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { UserPlus, Mail, Lock, User, ArrowRight, Car, CheckCircle2, Navigation } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-hot-toast'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      })

      const data = await res.json()

      if (res.ok) {
        toast.success('Account created successfully!')
        navigate('/login')
      } else {
        toast.error(data.message || 'Registration failed')
      }
    } catch (error) {
      toast.error('Connection error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-row-reverse">
      {/* Right Side: Aesthetic Background (Flipped for variety) */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover opacity-50 scale-110 rotate-1"
            alt="Premium Interior"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-slate-900 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 p-20 text-white text-right">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8 justify-end">
              <span className="text-3xl font-black tracking-tighter">NAGA</span>
              <div className="bg-amber-500 p-3 rounded-2xl text-slate-900 shadow-xl">
                <Car size={32} />
              </div>
            </div>
            <h1 className="text-6xl font-black mb-6 leading-tight font-playfair">Your Premium <br/><span className="text-amber-500">Journey</span> Starts <br/>Right Here.</h1>
            <p className="text-xl text-slate-300 font-medium max-w-md leading-relaxed mb-10 ml-auto">
              Unlock exclusive access to our elite fleet and personalized travel assistance.
            </p>
            
            <div className="flex gap-8 justify-end">
              {[
                { label: 'Fast Booking', icon: <Navigation size={20}/> },
                { label: 'Real-time GPS', icon: <CheckCircle2 size={20}/> },
                { label: '24/7 Support', icon: <User size={20}/> }
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl">
                  <span className="text-amber-500">{feature.icon}</span>
                  <span className="text-sm font-bold uppercase tracking-wider">{feature.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Left Side: Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h2 className="text-4xl font-black text-slate-900 mb-4 font-playfair">Join Naga Travels</h2>
            <p className="text-slate-500 font-medium">Create your account to start your journey with us.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Shanjay Akash"
                  className="w-full bg-white border-2 border-slate-100 rounded-[1.5rem] py-4.5 pl-14 pr-6 text-slate-900 font-bold focus:border-amber-500 transition-all outline-none shadow-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="name@example.com"
                  className="w-full bg-white border-2 border-slate-100 rounded-[1.5rem] py-4.5 pl-14 pr-6 text-slate-900 font-bold focus:border-amber-500 transition-all outline-none shadow-sm"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input 
                    type="password" 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="••••••••"
                    className="w-full bg-white border-2 border-slate-100 rounded-[1.5rem] py-4.5 pl-14 pr-6 text-slate-900 font-bold focus:border-amber-500 transition-all outline-none shadow-sm"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input 
                    type="password" 
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    placeholder="••••••••"
                    className="w-full bg-white border-2 border-slate-100 rounded-[1.5rem] py-4.5 pl-14 pr-6 text-slate-900 font-bold focus:border-amber-500 transition-all outline-none shadow-sm"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 px-1 mt-2">
              <input type="checkbox" className="w-5 h-5 rounded-lg border-2 border-slate-200 text-amber-500 focus:ring-amber-500" required />
              <span className="text-xs font-bold text-slate-500">I agree to the Terms of Service and Privacy Policy.</span>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 hover:bg-amber-500 hover:text-slate-900 transition-all shadow-2xl shadow-slate-200 mt-6 group disabled:opacity-70"
            >
              {isLoading ? 'Creating Account...' : (
                <>Register Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col items-center gap-4">
             <p className="text-slate-500 font-bold text-sm">
               Already have an account? <Link to="/login" className="text-amber-500 hover:underline">Sign In</Link>
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Register
