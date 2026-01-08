'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Rocket, ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isProgramsOpen, setIsProgramsOpen] = useState(false)
  const [isMobileProgramsOpen, setIsMobileProgramsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/career-accelerator', label: 'Programs' },
    { href: '/career-accelerator/mentors', label: 'Mentors' },
    { href: '/career-accelerator/pricing', label: 'Pricing' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ]

  const programLinks = [
    { href: '/career-accelerator/mock-interviews', label: 'Mock Interviews' },
    { href: '/career-accelerator/resume-engineering', label: 'Resume Engineering' },
    { href: '/career-accelerator/upskilling', label: 'Upskilling' },
  ]

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#020617]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
          : 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-sky-500 to-emerald-400 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.5)]"
            >
              <Rocket className="w-5 h-5 sm:w-6 sm:h-6 text-slate-950" />
            </motion.div>
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Tech Interview Accelerator
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 1).map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setIsProgramsOpen(true)}
                onMouseLeave={() => setIsProgramsOpen(false)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all duration-200"
                >
                  {link.label}
                  <ChevronDown className="w-4 h-4" />
                </Link>
                <AnimatePresence>
                  {isProgramsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-56 rounded-xl border border-white/10 bg-[#050816]/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden"
                    >
                      <div className="p-2">
                        {programLinks.map((program) => (
                          <Link
                            key={program.href}
                            href={program.href}
                            className="block px-4 py-2.5 rounded-lg text-sm text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all duration-200"
                          >
                            {program.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="ml-2 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] hover:-translate-y-0.5 transition-all text-sm font-semibold px-5 py-2 rounded-xl"
            >
              <Link href="/career-accelerator/mock-interviews">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-slate-200 hover:text-cyan-200 transition-colors p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/10 bg-[#020617]/98 backdrop-blur-xl"
          >
            <div className="px-4 py-6 space-y-1">
              {/* Programs Dropdown for Mobile */}
              <div>
                <button
                  onClick={() => setIsMobileProgramsOpen(!isMobileProgramsOpen)}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all font-medium"
                >
                  Programs
                  {isMobileProgramsOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                <AnimatePresence>
                  {isMobileProgramsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-4 pl-4 border-l border-white/10 space-y-1">
                        <Link
                          href="/career-accelerator"
                          onClick={() => {
                            setIsOpen(false)
                            setIsMobileProgramsOpen(false)
                          }}
                          className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all"
                        >
                          Overview
                        </Link>
                        {programLinks.map((program) => (
                          <Link
                            key={program.href}
                            href={program.href}
                            onClick={() => {
                              setIsOpen(false)
                              setIsMobileProgramsOpen(false)
                            }}
                            className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all"
                          >
                            {program.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Other Navigation Links */}
              <Link
                href="/career-accelerator/mentors"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all font-medium"
              >
                Mentors
              </Link>
              <Link
                href="/career-accelerator/pricing"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all font-medium"
              >
                Pricing
              </Link>
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all font-medium"
              >
                About
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all font-medium"
              >
                Blog
              </Link>
              <Link
                href="/careers"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all font-medium"
              >
                Careers
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-slate-200 hover:text-cyan-200 hover:bg-white/5 transition-all font-medium"
              >
                Contact
              </Link>
              <div className="pt-2 space-y-2">
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] font-semibold py-3 rounded-xl"
                >
                  <Link href="/career-accelerator/mock-interviews" onClick={() => setIsOpen(false)}>
                    Get Started
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}