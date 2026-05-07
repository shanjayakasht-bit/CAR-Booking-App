import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Car, Menu, X, User, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true')
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')))
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Update user state when localStorage changes
  useEffect(() => {
    const checkUser = () => {
      const loggedUser = localStorage.getItem('user')
      setUser(loggedUser ? JSON.parse(loggedUser) : null)
    }
    window.addEventListener('storage', checkUser)
    // Check on every location change too
    checkUser()
    return () => window.removeEventListener('storage', checkUser)
  }, [location])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('isAdmin')
    setUser(null)
    setIsAdmin(false)
    navigate('/')
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Vehicles', path: '/vehicles' },
    { name: 'Dashboard', path: '/dashboard' },
  ]

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-slate-900 p-2 rounded-xl text-white shadow-lg group-hover:rotate-6 transition-transform">
            <Car className="w-6 h-6" />
          </div>
          <div>
              <span className="text-2xl font-black tracking-tighter text-slate-900 block leading-none">NAGA</span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-amber-500 uppercase leading-none">Cars & Travels</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'text-slate-900' : ''}`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div layoutId="underline" className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber-500" />
              )}
            </Link>
          ))}
          <div className="h-6 w-px bg-slate-200"></div>
          <div className="flex items-center gap-6">
             <a href="tel:+919876543210" className="flex items-center gap-2 text-slate-900 font-bold hover:text-amber-600 transition-colors">
                <Phone size={18} className="text-amber-500" />
                <span>+91 98765 43210</span>
             </a>
             {user ? (
               <button 
                 onClick={handleLogout}
                 className="bg-red-50 text-red-600 px-8 py-2.5 rounded-full hover:bg-red-600 hover:text-white transition-all font-bold text-sm border border-red-100"
               >
                  Logout
               </button>
             ) : (
               <Link to="/login" className="bg-slate-900 text-white px-8 py-2.5 rounded-full hover:bg-slate-800 transition-all shadow-md font-bold text-sm">
                  Login
               </Link>
             )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold text-slate-700 hover:text-slate-900 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="my-2 border-slate-100" />
              <a href="tel:+919876543210" className="flex items-center gap-3 text-slate-900 font-bold">
                <Phone size={20} className="text-amber-500" />
                <span>Call Us Now</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
