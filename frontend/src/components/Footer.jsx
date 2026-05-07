import React from 'react'
import { Car, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-slate-900 p-2 rounded-xl text-white shadow-lg">
                <Car className="w-6 h-6" />
              </div>
              <div>
                  <span className="text-2xl font-black tracking-tighter text-slate-900 block leading-none">NAGA</span>
                  <span className="text-[10px] font-bold tracking-[0.3em] text-amber-500 uppercase leading-none">Cars & Travels</span>
              </div>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed mb-8">
              Redefining premium travel across Tamil Nadu since 2010. Experience the difference of professional car rentals and unmatched comfort.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-8 text-slate-900">Navigation</h4>
            <ul className="space-y-4 text-slate-500 font-semibold">
              <li><Link to="/" className="hover:text-slate-900 transition-colors">Home</Link></li>
              <li><Link to="/vehicles" className="hover:text-slate-900 transition-colors">Our Fleet</Link></li>
              <li><Link to="/booking" className="hover:text-slate-900 transition-colors">Popular Routes</Link></li>
              <li><Link to="/dashboard" className="hover:text-slate-900 transition-colors">My Account</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-8 text-slate-900">Contact Us</h4>
            <ul className="space-y-6 text-slate-500 font-semibold">
              <li className="flex items-start gap-4">
                <MapPin className="text-amber-500 mt-1" size={20} />
                <span>123, Travel Lane, Theni, Tamil Nadu, 625531</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-amber-500" size={20} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-amber-500" size={20} />
                <span>info@nagacars.in</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-8 text-slate-900">Newsletter</h4>
            <p className="text-slate-500 text-sm font-medium mb-6">Get exclusive travel offers and route updates.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-slate-300 transition-all font-medium"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-slate-900 text-white px-6 rounded-xl font-bold text-sm hover:bg-slate-800">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">© {new Date().getFullYear()} Naga Cars & Travels. Built for Perfection.</p>
          <div className="flex gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Link to="/admin-login" className="opacity-20 hover:opacity-100 transition-opacity">Owner</Link>
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
