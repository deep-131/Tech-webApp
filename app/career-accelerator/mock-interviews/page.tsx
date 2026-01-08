'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, Video, Brain, Code, ArrowRight, Calendar, MessageSquare, FileText, TrendingUp } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function MockInterviewsPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Mock Interviews
            </h1>
            <p className="text-xl text-slate-200 max-w-2xl mx-auto">
              Live & AI-powered interview practice with real-world scenarios
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Real-World Simulations
              </h2>
              <p className="text-lg text-slate-200 mb-8 leading-relaxed">
                Practice with bugs and tickets from real corporate projects. We solve problems for companies, then teach students how we did it.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Video, title: 'Live Mock Interviews', desc: '1-on-1 sessions with senior engineers from top tech companies' },
                  { icon: Brain, title: 'AI-Powered Practice', desc: 'Practice anytime with our AI interview simulator' },
                  { icon: Code, title: 'Real Corporate Scenarios', desc: 'Interview questions based on actual production bugs and tickets' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                      <item.icon className="w-6 h-6 text-slate-950" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1 text-slate-50">{item.title}</h3>
                      <p className="text-slate-300">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SpotlightCard className="rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120]">
                <h3 className="text-2xl font-bold mb-6 text-slate-50">What You Get</h3>
                <ul className="space-y-4">
                  {[
                    'Detailed performance feedback',
                    'Interview recording for review',
                    'Personalized improvement plan',
                    'Technical and behavioral assessment',
                    'Follow-up tips and resources',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-slate-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl p-12 mb-16 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden"
          >
            { <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" />}
            <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              How It Works
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '1', title: 'Book a Slot', desc: 'Choose your preferred time with our mentors', icon: Calendar },
                { step: '2', title: 'Attend Interview', desc: 'Join live session via video call', icon: Video },
                { step: '3', title: 'Get Feedback', desc: 'Receive detailed performance analysis', icon: MessageSquare },
                { step: '4', title: 'Improve & Repeat', desc: 'Practice until you\'re interview-ready', icon: TrendingUp },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 text-slate-950 flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                    {item.step}
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6 text-cyan-300" />
                  </div>
                  <h4 className="font-bold mb-2 text-slate-50">{item.title}</h4>
                  <p className="text-sm text-slate-300">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="max-w-4xl mx-auto mb-6">
              <div className="relative rounded-3xl overflow-hidden border border-cyan-500/30">
                <div className="bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 h-32 sm:h-40 md:h-48 flex items-center justify-center">
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-slate-950 px-6 text-center">
                    Ready to practice? Book your mock interview session now.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/career-accelerator/pricing"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-2xl font-semibold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(56,189,248,0.6)] flex items-center gap-2"
              >
                View Pricing
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 border-2 border-cyan-500/50 bg-white/5 hover:bg-white/10 text-cyan-200 rounded-2xl font-semibold hover:scale-105 transition-transform backdrop-blur-md">
                Book Interview (Calendly)
              </button>
            </div>
            <p className="text-sm text-slate-400 mt-4">Integration with Calendly/SavvyCal for booking</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
