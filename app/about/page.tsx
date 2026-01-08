'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Target, Users, BookOpen, Rocket } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function AboutPage() {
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
              About Us
            </h1>
            <p className="text-xl text-slate-200">The Talent Flywheel Story</p>
          </motion.div>
        </div>
      </div>

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* The Talent Flywheel Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden mb-16">
              <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" />
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 mb-6 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                  <Rocket className="w-8 h-8 text-slate-950" />
                </div>
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                  The Talent Flywheel
                </h2>
              </div>
              <p className="text-xl text-slate-200 text-center max-w-4xl mx-auto leading-relaxed">
                <strong className="text-cyan-300">We are the only company in Gujarat where real corporate IT challenges become training material for candidates.</strong> 
                We solve problems for companies, then teach students how we did it.
              </p>
            </div>

            {/* How It Works */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                How It Works
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Target,
                    title: 'Solve Real Problems',
                    description: 'We work with companies, solving their critical IT infrastructure challenges.',
                    color: 'from-cyan-500 to-emerald-500',
                  },
                  {
                    icon: BookOpen,
                    title: 'Document & Teach',
                    description: 'These real-world problems become our curriculum. Students learn by solving actual bugs and tickets.',
                    color: 'from-sky-500 to-cyan-500',
                  },
                  {
                    icon: Users,
                    title: 'Place Talent',
                    description: 'Our trained students get placed at top companies, creating a pipeline of skilled professionals.',
                    color: 'from-emerald-500 to-teal-500',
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
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(56,189,248,0.5)]`}>
                      <item.icon className="w-10 h-10 text-slate-950" />
                    </div>
                    <h4 className="text-xl font-bold mb-3 text-slate-50">{item.title}</h4>
                    <p className="text-slate-300">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Why This Matters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl p-8 mb-12 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden"
            >
              <BorderBeam size={200} duration={10} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0"/>
              <h3 className="text-2xl font-bold mb-6 text-slate-50">Why This Matters</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-4 text-cyan-300 text-lg">For Students</h4>
                  <ul className="space-y-2 text-slate-200">
                    <li>• Learn from actual production problems, not theoretical examples</li>
                    <li>• Practice with bugs and tickets from real corporate projects</li>
                    <li>• Get mentored by engineers who solve these problems daily</li>
                    <li>• Higher placement rates at top tech companies</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4 text-emerald-300 text-lg">For Companies</h4>
                  <ul className="space-y-2 text-slate-200">
                    <li>• Access to IT professionals trained on real-world problems</li>
                    <li>• Candidates who understand production systems</li>
                    <li>• Local support and talent pipeline</li>
                    <li>• Cost-effective solutions</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Mission & Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Our Mission & Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <SpotlightCard className="rounded-2xl p-8 border-2 border-cyan-500/30 bg-[#0a1120]">
                <h3 className="text-xl font-bold mb-3 text-slate-50">Mission</h3>
                <p className="text-slate-200 leading-relaxed">
                  To bridge the gap between industry needs and technical education by creating a sustainable ecosystem 
                  where real-world IT challenges drive learning and career growth.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-2xl p-8 border-2 border-cyan-500/30 bg-[#0a1120]">
                <h3 className="text-xl font-bold mb-3 text-slate-50">Vision</h3>
                <p className="text-slate-200 leading-relaxed">
                  To become Gujarat's leading career accelerator, recognized for our unique 
                  approach to combining real-world problems with talent development.
                </p>
              </SpotlightCard>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-lg text-slate-200 mb-6">Want to be part of the Talent Flywheel?</p>
            <Link
              href="/career-accelerator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-2xl font-semibold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(56,189,248,0.6)]"
            >
              Start Your Career Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
