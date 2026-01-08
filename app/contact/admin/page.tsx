'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mail, User, MessageSquare, Calendar, Trash2, Download, Lock, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'
import { Button } from '@/components/ui/button'

interface Submission {
  id: string
  firstName: string
  lastName: string
  email: string
  message: string
  timestamp: string
}

// Simple password - Change this to your desired password
// In a real app, you'd use environment variables, but for simplicity this works
const ADMIN_PASSWORD = 'admin123' // CHANGE THIS PASSWORD!

export default function AdminSubmissionsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // Check if already authenticated (session)
  useEffect(() => {
    const authStatus = sessionStorage.getItem('adminAuthenticated')
    if (authStatus === 'true') {
      setIsAuthenticated(true)
      loadSubmissions()
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem('adminAuthenticated', 'true')
      setError('')
      loadSubmissions()
    } else {
      setError('Incorrect password. Please try again.')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('adminAuthenticated')
    setSubmissions([])
    setPassword('')
  }

  const loadSubmissions = async () => {
    setIsLoading(true)
    try {
      // Try Firebase first (centralized storage)
      const { collection, getDocs, query, orderBy } = await import('firebase/firestore')
      const { db } = await import('@/lib/firebase')
      
      try {
        const q = query(collection(db, 'contactSubmissions'), orderBy('timestamp', 'desc'))
        const querySnapshot = await getDocs(q)
        const firebaseSubmissions: Submission[] = []
        querySnapshot.forEach((doc) => {
          firebaseSubmissions.push({
            id: doc.id,
            ...doc.data()
          } as Submission)
        })
        
        setSubmissions(firebaseSubmissions)
        setIsLoading(false)
        return
      } catch (firebaseError) {
        console.log('Firebase not configured, using localStorage')
      }

      // Fallback to localStorage
      const data = localStorage.getItem('contactSubmissions')
      if (data) {
        const parsed = JSON.parse(data)
        const sorted = parsed.sort((a: Submission, b: Submission) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        )
        setSubmissions(sorted)
      }
    } catch (error) {
      console.error('Error loading submissions:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Auto-refresh submissions every 5 seconds
  // useEffect(() => {
  //   if (!isAuthenticated) return
    
  //   loadSubmissions()
  //   const interval = setInterval(loadSubmissions, 5000)
  //   return () => clearInterval(interval)
  // }, [isAuthenticated])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this submission?')) return

    try {
      // Try Firebase first
      const { doc, deleteDoc } = await import('firebase/firestore')
      const { db } = await import('@/lib/firebase')
      
      try {
        await deleteDoc(doc(db, 'contactSubmissions', id))
        loadSubmissions()
        return
      } catch (firebaseError) {
        // Fallback to localStorage
      }

      // Fallback to localStorage
      const updated = submissions.filter(sub => sub.id !== id)
      setSubmissions(updated)
      localStorage.setItem('contactSubmissions', JSON.stringify(updated))
    } catch (error) {
      console.error('Error deleting submission:', error)
    }
  }

  const handleDeleteAll = async () => {
    if (!confirm('Are you sure you want to delete ALL submissions? This cannot be undone.')) return

    try {
      // Try Firebase
      const { collection, getDocs, deleteDoc } = await import('firebase/firestore')
      const { db } = await import('@/lib/firebase')
      
      try {
        const querySnapshot = await getDocs(collection(db, 'contactSubmissions'))
        const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref))
        await Promise.all(deletePromises)
        setSubmissions([])
        return
      } catch (firebaseError) {
        // Fallback to localStorage
      }

      // Fallback
      setSubmissions([])
      localStorage.removeItem('contactSubmissions')
    } catch (error) {
      console.error('Error deleting all:', error)
    }
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(submissions, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `contact-submissions-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleExportCSV = () => {
    const headers = ['First Name', 'Last Name', 'Email', 'Message', 'Timestamp']
    const csv = [
      headers.join(','),
      ...submissions.map(sub => [
        `"${sub.firstName}"`,
        `"${sub.lastName}"`,
        `"${sub.email}"`,
        `"${sub.message.replace(/"/g, '""')}"`,
        `"${new Date(sub.timestamp).toLocaleString()}"`
      ].join(','))
    ].join('\n')

    const dataBlob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `contact-submissions-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  // Login Form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#020617] text-slate-100 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative max-w-md w-full mx-4 rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden"
        >
          <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" />
          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-slate-950" />
              </div>
              <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Admin Access
              </h1>
              <p className="text-slate-300">Enter password to view submissions</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-4 pr-12 py-3 border-2 border-cyan-500/30 bg-[#020617] text-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                    placeholder="Enter admin password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-sm text-red-400">{error}</p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Login
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/contact"
                className="text-sm text-cyan-300 hover:text-cyan-200"
              >
                ← Back to Contact
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  // Submissions View
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-xl text-slate-200">Contact form submissions</p>
            </div>
            <div className="flex gap-4">
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-cyan-500/30 bg-[#0a1120] hover:bg-white/5 text-slate-200"
              >
                Logout
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Action Buttons */}
          {submissions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 flex flex-wrap gap-4 justify-end"
            >
              <Button
                onClick={handleExportCSV}
                variant="outline"
                className="border-cyan-500/30 bg-[#0a1120] hover:bg-white/5 text-slate-200"
              >
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <Button
                onClick={handleExport}
                variant="outline"
                className="border-cyan-500/30 bg-[#0a1120] hover:bg-white/5 text-slate-200"
              >
                <Download className="w-4 h-4 mr-2" />
                Export JSON
              </Button>
              <Button
                onClick={handleDeleteAll}
                variant="outline"
                className="border-red-500/30 bg-[#0a1120] hover:bg-red-500/10 text-red-300 hover:text-red-200"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete All
              </Button>
            </motion.div>
          )}

          {/* Submissions List */}
          {isLoading ? (
            <div className="text-center py-20">
              <p className="text-slate-400">Loading submissions...</p>
            </div>
          ) : submissions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <MessageSquare className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-slate-300 mb-2">No submissions yet</h2>
              <p className="text-slate-400 mb-6">Contact form submissions will appear here.</p>
            </motion.div>
          ) : (
            <div className="space-y-6">
              <div className="mb-4">
                <p className="text-slate-300">
                  Total submissions: <span className="font-semibold text-cyan-300">{submissions.length}</span>
                </p>
              </div>
              {submissions.map((submission, index) => (
                <motion.div
                  key={submission.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <SpotlightCard className="relative rounded-2xl p-6 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden hover:border-cyan-300/50 transition-all">
                    <BorderBeam size={200} duration={10} colorFrom="#22d3ee" colorTo="#22c55e" />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                            <User className="w-6 h-6 text-slate-950" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                              {submission.firstName} {submission.lastName}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Mail className="w-4 h-4 text-cyan-400" />
                              <span className="text-cyan-200 text-sm font-medium">{submission.email}</span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(submission.id)}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          aria-label="Delete submission"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <MessageSquare className="w-4 h-4 text-emerald-400" />
                          <span className="text-sm font-semibold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">Message</span>
                        </div>
                        <p className="text-slate-100 bg-[#020617] p-4 rounded-xl border border-cyan-500/30 leading-relaxed">
                          {submission.message}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-sky-400" />
                        <span className="text-sky-300 font-medium">{new Date(submission.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

