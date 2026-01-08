'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, FileSearch, Search, FileText, TrendingUp, ArrowRight } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function ResumeEngineeringPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Resume Engineering
            </h1>
            <p className="text-xl text-slate-200 max-w-2xl mx-auto">
              Beat the ATS and land more interviews
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              ATS-Optimized Resumes
            </h2>
            <p className="text-lg text-slate-200 mb-8 leading-relaxed max-w-3xl">
              Most resumes never reach human eyes. They're filtered out by Application Tracking Systems (ATS). 
              Our AI-powered resume engineering service ensures your resume passes ATS filters and stands out to recruiters.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-slate-50">What We Do</h3>
              <div className="space-y-6">
                {[
                  { icon: FileSearch, title: 'ATS Compatibility Check', desc: 'Analyze your resume against common ATS systems' },
                  { icon: Search, title: 'Keyword Optimization', desc: 'Identify and integrate relevant keywords for your target roles' },
                  { icon: FileText, title: 'Format Optimization', desc: 'Ensure proper formatting that ATS systems can parse' },
                  { icon: TrendingUp, title: 'Content Enhancement', desc: 'Improve impact statements and achievements' },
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
                      <h4 className="font-semibold mb-1 text-lg text-slate-50">{item.title}</h4>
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
                <h3 className="text-2xl font-bold mb-6 text-slate-50">AI Review Process</h3>
                <div className="space-y-6">
                  {[
                    { step: '1', title: 'Upload Your Resume', desc: 'Submit your current resume for analysis' },
                    { step: '2', title: 'AI Analysis', desc: 'Our AI reviews against ATS standards and job descriptions' },
                    { step: '3', title: 'Expert Review', desc: 'Senior engineers provide additional insights' },
                    { step: '4', title: 'Optimized Resume', desc: 'Receive your ATS-optimized resume with detailed feedback' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 border-l-4 border-cyan-500 pl-4">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center flex-shrink-0">
                        <span className="text-cyan-300 font-bold">{item.step}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1 text-slate-50">{item.title}</h4>
                        <p className="text-sm text-slate-300">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] mb-16 overflow-hidden"
          >
            {<BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" />}
            <h3 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Results You Can Expect
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { number: '3x', label: 'More Interview Calls' },
                { number: '95%', label: 'ATS Pass Rate' },
                { number: '48hrs', label: 'Turnaround Time' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-5xl font-bold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-300">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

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
                    Ready to optimize your resume?
                  </p>
                </div>
              </div>
            </div>
            <Link
              href="/career-accelerator/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-2xl font-semibold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(56,189,248,0.6)]"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
