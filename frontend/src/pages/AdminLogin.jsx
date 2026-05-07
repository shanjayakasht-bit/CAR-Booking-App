import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, User, ArrowRight, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'

const AdminLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    // Simulated credentials
    if (email === 'admin@nagacars.com' && password === 'admin_naga_2024') {
      localStorage.setItem('isAdmin', 'true')
      toast.success('Owner Authentication Successful')
      navigate('/admin-portal')
    } else {
      toast.error('Invalid Credentials')
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50 flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-slate-900"></div>
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
             <ShieldCheck size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Owner Login</h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Naga Command Center Access</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@nagacars.com"
                className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-900 font-bold focus:ring-2 focus:ring-slate-900 transition-all outline-none"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-900 font-bold focus:ring-2 focus:ring-slate-900 transition-all outline-none"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl mt-8"
          >
            Authenticate <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-slate-100 text-center">
           <p className="text-slate-400 text-[10px] font-black uppercase tracking-tighter">
             Confidential Access • Naga Travels Admin v2.0
           </p>
        </div>
      </motion.div>
    </div>
  )
}

export default AdminLogin
