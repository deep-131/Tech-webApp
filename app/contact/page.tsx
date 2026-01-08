'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, User, MessageSquare, Send, CheckCircle2, X, Phone, MapPin } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'
import { Button } from '@/components/ui/button'

interface FormData {
  firstName: string
  lastName: string
  email: string
  message: string
}

interface SubmittedData extends FormData {
  timestamp: string
  id: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  })
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null)
  const [showSubmittedData, setShowSubmittedData] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const newSubmission: SubmittedData = {
      ...formData,
      timestamp: new Date().toISOString(),
      id: Date.now().toString(),
    }

    try {
      // Save to Firebase (centralized storage - see all submissions from all browsers)
      const { collection, addDoc } = await import('firebase/firestore')
      const { db } = await import('@/lib/firebase')
      await addDoc(collection(db, 'contactSubmissions'), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        message: formData.message,
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      // Fallback to localStorage if Firebase not configured
      console.log('Firebase not configured, using localStorage')
      const existingData = localStorage.getItem('contactSubmissions')
      const submissions = existingData ? JSON.parse(existingData) : []
      submissions.push(newSubmission)
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions))
    }

    // Set submitted data to display
    setSubmittedData(newSubmission)
    setShowSubmittedData(true)
    setIsSubmitting(false)

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      message: '',
    })
  }

  const closeSubmittedData = () => {
    setShowSubmittedData(false)
    setSubmittedData(null)
  }

  // Handle Escape key to close modal
  useEffect(() => {
    if (!showSubmittedData) return
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSubmittedData(false)
        setSubmittedData(null)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [showSubmittedData])

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Contact Us
            </h1>
            <p className="text-xl text-slate-200">Get in touch with our team</p>
          </motion.div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <SpotlightCard className="rounded-2xl p-6 border-2 border-cyan-500/30 bg-[#0a1120]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-slate-950" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-50">Email</h3>
                    <p className="text-sm text-slate-300">info@techinterview.com</p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-2xl p-6 border-2 border-cyan-500/30 bg-[#0a1120]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-slate-950" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-50">Phone</h3>
                    <p className="text-sm text-slate-300">+91 123 456 7890</p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-2xl p-6 border-2 border-cyan-500/30 bg-[#0a1120]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-slate-950" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-50">Address</h3>
                    <p className="text-sm text-slate-300">Gujarat, India</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="relative rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden">
                <BorderBeam
                  size={250}
                  duration={12}
                  colorFrom="#22d3ee"
                  colorTo="#22c55e"
                />
                <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-200 mb-2">
                        First Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border-2 border-cyan-500/30 bg-[#020617] text-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 placeholder:text-slate-500"
                          placeholder="John"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-200 mb-2">
                        Last Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border-2 border-cyan-500/30 bg-[#020617] text-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 placeholder:text-slate-500"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border-2 border-cyan-500/30 bg-[#020617] text-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 placeholder:text-slate-500"
                        placeholder="john.doe@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-2">
                      Message
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                      <textarea
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full pl-10 pr-4 py-3 border-2 border-cyan-500/30 bg-[#020617] text-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 placeholder:text-slate-500 resize-none"
                        placeholder="Your message here..."
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(56,189,248,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: '#22d3ee', // solid cyan so button is always clearly visible
                      color: '#020617', // dark text for contrast
                    }}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Submitted Data Modal */}
      <AnimatePresence>
        {showSubmittedData && submittedData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeSubmittedData}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden z-[101]"
            >
              <div className="pointer-events-none absolute inset-0">
                <BorderBeam
                  size={250}
                  duration={12}
                  colorFrom="#22d3ee"
                  colorTo="#22c55e"
                />
              </div>
              <button
                onClick={closeSubmittedData}
                type="button"
                className="absolute top-4 right-4 z-[102] text-slate-400 hover:text-slate-200 transition-colors p-2 rounded-lg hover:bg-white/5"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-slate-950" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                  Message Sent Successfully!
                </h2>
              </div>

              <p className="text-slate-300 mb-6">
                Your message has been stored. Here's what you submitted:
              </p>

              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl border border-cyan-500/20 bg-[#020617]">
                  <div className="text-xs text-slate-400 mb-1">First Name</div>
                  <div className="text-slate-200 font-medium">{submittedData.firstName}</div>
                </div>
                <div className="p-4 rounded-xl border border-cyan-500/20 bg-[#020617]">
                  <div className="text-xs text-slate-400 mb-1">Last Name</div>
                  <div className="text-slate-200 font-medium">{submittedData.lastName}</div>
                </div>
                <div className="p-4 rounded-xl border border-cyan-500/20 bg-[#020617]">
                  <div className="text-xs text-slate-400 mb-1">Email</div>
                  <div className="text-slate-200 font-medium">{submittedData.email}</div>
                </div>
                <div className="p-4 rounded-xl border border-cyan-500/20 bg-[#020617]">
                  <div className="text-xs text-slate-400 mb-1">Message</div>
                  <div className="text-slate-200 font-medium">{submittedData.message}</div>
                </div>
                <div className="p-4 rounded-xl border border-cyan-500/20 bg-[#020617]">
                  <div className="text-xs text-slate-400 mb-1">Submitted At</div>
                  <div className="text-slate-200 font-medium">
                    {new Date(submittedData.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                <p className="text-sm text-cyan-200">
                  <strong>Note:</strong> Your message has been saved successfully! 
                </p>
              </div>

              <Button
                onClick={closeSubmittedData}
                type="button"
                className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                Close
              </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

