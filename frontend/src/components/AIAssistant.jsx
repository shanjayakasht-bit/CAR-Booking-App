import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Send, User, X, Sparkles, Car, MapPin, Calendar, Info } from 'lucide-react'

const AIAssistant = ({ isOpen, onClose, userData, bookings }) => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: `Hello ${userData?.name || 'there'}! I'm your Naga AI Concierge. How can I assist your journey today?` }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const generateResponse = (query) => {
    const q = query.toLowerCase()
    
    if (q.includes('booking') || q.includes('trip')) {
      if (bookings.length > 0) {
        return `You have ${bookings.length} active bookings. Your next trip is to ${bookings[0].dropoff} on ${bookings[0].date}. Would you like me to check the status or get driver details?`
      }
      return "You don't have any active bookings right now. I can help you book a premium car like the Toyota Innova Crysta for your next trip!"
    }
    
    if (q.includes('price') || q.includes('cost')) {
      return "Our premium fleet starts from ₹12/km. For a specific route like Theni to Madurai, the estimated fare is around ₹1,500. Shall I show you the full fare chart?"
    }

    if (q.includes('car') || q.includes('vehicle')) {
      return "We have a curated collection of MUVs, SUVs, and Luxury Sedans. Our most popular choice is the Toyota Innova Crysta. You can view them all in the 'Vehicles' section."
    }

    if (q.includes('hello') || q.includes('hi')) {
      return `Hi ${userData?.name}! I'm here to make your travel seamless. You can ask me about your bookings, vehicle options, or travel estimates.`
    }

    return "That's an interesting question! While I'm still learning, I can definitely help you with bookings, routes, or information about our fleet. What would you like to explore first?"
  }

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = input
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking
    setTimeout(() => {
      const aiMsg = generateResponse(userMsg)
      setMessages(prev => [...prev, { role: 'ai', text: aiMsg }])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.9 }}
          className="fixed bottom-10 right-10 w-[400px] h-[600px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-slate-100 flex flex-col z-[100] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-900 p-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Bot className="text-slate-900" size={24} />
              </div>
              <div>
                <h3 className="text-white font-black text-sm uppercase tracking-widest">Naga AI</h3>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Online & Ready</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: msg.role === 'ai' ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[80%] flex gap-3 ${msg.role === 'ai' ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === 'ai' ? 'bg-amber-100 text-amber-600' : 'bg-slate-900 text-white'}`}>
                    {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm ${msg.role === 'ai' ? 'bg-white text-slate-700' : 'bg-amber-500 text-slate-900'}`}>
                    {msg.text}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl flex gap-1">
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-150"></div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-300"></div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="p-4 flex gap-2 overflow-x-auto no-scrollbar">
            {[
              { text: 'Check My Trip', icon: <MapPin size={12}/> },
              { text: 'Vehicle Rates', icon: <Sparkles size={12}/> },
              { text: 'Support', icon: <Info size={12}/> }
            ].map((action, i) => (
              <button 
                key={i} 
                onClick={() => setInput(action.text)}
                className="whitespace-nowrap px-4 py-2 rounded-xl bg-white border border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:border-amber-500 hover:text-amber-500 transition-all shadow-sm flex items-center gap-2"
              >
                {action.icon} {action.text}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-6 bg-white border-t border-slate-100">
            <div className="relative group">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about your journey..."
                className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-6 pr-14 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none transition-all"
              />
              <button 
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-amber-500 transition-colors shadow-lg"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default AIAssistant
