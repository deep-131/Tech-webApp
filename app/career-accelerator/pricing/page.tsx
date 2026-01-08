'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function CareerPricingPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Pricing & Packages
            </h1>
            <p className="text-xl text-slate-200">Choose the plan that fits your career goals</p>
          </motion.div>
        </div>
      </div>

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Student Tier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="font-semibold">Student Tier</span>
              </div>
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Perfect for Students & Recent Graduates
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <SpotlightCard className="rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] h-full">
                  <h3 className="text-2xl font-bold mb-4 text-slate-50">Single Session</h3>
                  <div className="text-5xl font-bold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent mb-2">₹1,499</div>
                  <div className="text-slate-300 mb-8">1 Hour Expert Interview</div>
                  <ul className="space-y-4 mb-8">
                    {['1-on-1 mock interview', 'Detailed feedback report', 'Interview recording', 'Follow-up tips email'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                        <span className="text-slate-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full px-6 py-3 bg-white/5 hover:bg-white/10 border border-cyan-500/30 text-slate-200 rounded-xl font-semibold transition-colors">
                    Book Now (Razorpay)
                  </button>
                </SpotlightCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <SpotlightCard className="rounded-3xl p-8 border-2 border-cyan-500/50 bg-[#0a1120] relative h-full">
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 px-4 py-1 rounded-bl-2xl rounded-tr-3xl text-sm font-semibold">
                    Popular
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-50">Placement Pack</h3>
                  <div className="text-5xl font-bold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent mb-2">₹4,999</div>
                  <div className="text-slate-300 mb-8">Complete Package</div>
                  <ul className="space-y-4 mb-8">
                    {['Resume Engineering (ATS optimized)', '3 Mock Interviews', 'Technical Assessment Test', 'Personalized improvement plan', '30-day mentor support'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                        <span className="text-slate-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                    Get Started (Razorpay)
                  </button>
                </SpotlightCard>
              </motion.div>
            </div>
          </motion.div>

          {/* Pro Tier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="font-semibold">Pro Tier</span>
              </div>
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                For Professionals Looking to Advance
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: 'Monthly Pass',
                  price: '₹3,999',
                  period: 'per month',
                  features: ['4 Mock Interviews', 'Resume Review', 'Access to Curriculum'],
                },
                {
                  name: 'Quarterly Pass',
                  price: '₹9,999',
                  period: 'per quarter',
                  features: ['12 Mock Interviews', 'Resume Engineering', 'Full Curriculum Access', 'Priority Mentor Access'],
                  popular: true,
                },
                {
                  name: 'Annual Pass',
                  price: '₹29,999',
                  period: 'per year',
                  features: ['Unlimited Mock Interviews', 'Resume Engineering', 'Full Curriculum', '1-on-1 Mentorship'],
                },
              ].map((plan, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <SpotlightCard className={`rounded-3xl p-6 border-2 ${plan.popular ? 'border-cyan-500/50 bg-[#0a1120]' : 'border-cyan-500/30 bg-[#0a1120]'} h-full relative`}>
                    {plan.popular && (
                      <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 px-3 py-1 rounded-bl-xl rounded-tr-3xl text-xs font-semibold">
                        Best Value
                      </div>
                    )}
                    <h3 className="text-xl font-bold mb-4 text-slate-50">{plan.name}</h3>
                    <div className="text-4xl font-bold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent mb-2">{plan.price}</div>
                    <div className="text-slate-300 mb-6 text-sm">{plan.period}</div>
                    <ul className="space-y-2 mb-6 text-sm">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span className="text-slate-200">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 hover:shadow-lg hover:scale-105 shadow-[0_0_20px_rgba(56,189,248,0.5)]'
                        : 'bg-white/5 hover:bg-white/10 border border-cyan-500/30 text-slate-200'
                    }`}>
                      Subscribe
                    </button>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] text-center overflow-hidden"
          >
            {<BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" />}
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">Payment Options</h3>
            <p className="text-slate-200 mb-6">
              We accept payments via Razorpay and PhonePe Payment Links. All transactions are secure and encrypted.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Razorpay', 'PhonePe', 'UPI'].map((method, i) => (
                <div key={i} className="px-6 py-3 rounded-xl border-2 border-cyan-500/30 bg-[#0a1120] text-slate-200">
                  {method}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
