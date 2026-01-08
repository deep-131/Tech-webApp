'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Users, BookOpen, Code } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function CareersPage() {
  const openPositions = [
    {
      title: "Technical Mentor",
      location: "Remote/On-site",
      type: "Part-time/Full-time",
      department: "Career Services",
      description: "Conduct mock interviews and mentor students in technical skills.",
      icon: Users,
    },
    {
      title: "Full-Stack Developer",
      location: "Ahmedabad",
      type: "Full-time",
      department: "Product Development",
      description: "Build and maintain our platform and student dashboard.",
      icon: Code,
    },
    {
      title: "Curriculum Developer",
      location: "Remote",
      type: "Full-time",
      department: "Content",
      description: "Create and update technical curriculum based on industry needs.",
      icon: BookOpen,
    },
  ]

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
              Careers
            </h1>
            <p className="text-xl text-slate-200">Join our team and be part of the Talent Flywheel</p>
          </motion.div>
        </div>
      </div>

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Why Work With Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Why Work With Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '🔄',
                  title: 'The Flywheel Effect',
                  description: 'Work on real problems that become teaching material. See your solutions help train the next generation.',
                },
                {
                  icon: '📚',
                  title: 'Real-World Impact',
                  description: 'Solve critical challenges for companies. Your work directly impacts business operations and student success.',
                },
                {
                  icon: '🚀',
                  title: 'Continuous Learning',
                  description: 'Access to our curriculum and mentorship programs. Grow your skills while helping others grow theirs.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-slate-50">{item.title}</h3>
                  <p className="text-slate-300">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Open Positions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Open Positions
            </h2>
            <div className="space-y-6">
              {openPositions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SpotlightCard className="rounded-2xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] hover:border-cyan-300/70 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                            <position.icon className="w-6 h-6 text-slate-950" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold mb-2 text-slate-50">{position.title}</h3>
                            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                              <span>📍 {position.location}</span>
                              <span>⏰ {position.type}</span>
                              <span>🏢 {position.department}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-slate-200">{position.description}</p>
                      </div>
                      <div>
                        <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* General Application */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] text-center overflow-hidden"
          >
            <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0"/>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Don't See a Role That Fits?
            </h3>
            <p className="text-slate-200 mb-6 max-w-2xl mx-auto">
              We're always looking for talented individuals who share our vision. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.5)]">
              Submit General Application
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
