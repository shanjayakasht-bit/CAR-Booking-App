import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { LogIn, Mail, Lock, ArrowRight, Car, ShieldCheck, Sparkles } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-hot-toast'

const CustomerLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data))
        toast.success(`Welcome back, ${data.name}!`)
        navigate('/dashboard')
      } else {
        toast.error(data.message || 'Invalid credentials')
      }
    } catch (error) {
      toast.error('Connection error. Is the server running?')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side: Aesthetic Background */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover opacity-40 scale-110"
            alt="Luxury Car"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 p-20 text-white">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-amber-500 p-3 rounded-2xl text-slate-900 shadow-xl">
                <Car size={32} />
              </div>
              <span className="text-3xl font-black tracking-tighter">NAGA</span>
            </div>
            <h1 className="text-6xl font-black mb-6 leading-tight font-playfair">Experience the <br/><span className="text-amber-500">Gold Standard</span> <br/> of Travel.</h1>
            <p className="text-xl text-slate-300 font-medium max-w-md leading-relaxed mb-10">
              Join thousands of premium members who choose Naga for unmatched luxury and reliability.
            </p>
            
            <div className="flex gap-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <ShieldCheck className="text-amber-500" />
                </div>
                <div>
                  <p className="font-black">Secure</p>
                  <p className="text-xs text-slate-400">Encrypted data</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Sparkles className="text-amber-500" />
                </div>
                <div>
                  <p className="font-black">Premium</p>
                  <p className="text-xs text-slate-400">Elite fleet only</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4 font-playfair">Welcome Back</h2>
            <p className="text-slate-500 font-medium">Please enter your details to access your account.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-white border-2 border-slate-100 rounded-3xl py-5 pl-14 pr-6 text-slate-900 font-bold focus:border-amber-500 transition-all outline-none shadow-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                <span className="text-[11px] font-bold text-amber-500 hover:underline cursor-pointer">Forgot?</span>
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border-2 border-slate-100 rounded-3xl py-5 pl-14 pr-6 text-slate-900 font-bold focus:border-amber-500 transition-all outline-none shadow-sm"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-3 px-1">
              <input type="checkbox" className="w-5 h-5 rounded-lg border-2 border-slate-200 text-amber-500 focus:ring-amber-500" />
              <span className="text-sm font-bold text-slate-500">Remember me for 30 days</span>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 hover:bg-amber-500 hover:text-slate-900 transition-all shadow-2xl shadow-slate-200 mt-10 group disabled:opacity-70"
            >
              {isLoading ? 'Signing In...' : (
                <>Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col items-center gap-4">
             <p className="text-slate-500 font-bold text-sm">
               Don't have an account? <Link to="/register" className="text-amber-500 hover:underline">Create an account</Link>
             </p>
             <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
               Secure Access Portal • Naga Travels v2.0
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CustomerLogin
