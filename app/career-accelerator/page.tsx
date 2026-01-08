'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Users, TrendingUp, Sparkles, Zap, Award } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function CareerAcceleratorPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Hero Section */}
      <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-cyan-400/40 text-slate-200 mb-8 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span className="text-sm font-medium">Career Acceleration Platform</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-50 mb-6 leading-tight">
              Don't Just Code.
              <br />
              <span className="bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Interview Like a Pro.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              1:1 Mock Interviews with Senior Engineers from Top Tech Companies.
              <br />
              <span className="text-lg text-slate-300">Practice with bugs and tickets from real corporate projects.</span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="/career-accelerator/mock-interviews"
                className="group px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-2xl font-semibold text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(56,189,248,0.6)] flex items-center gap-2"
              >
                Book Mock Interview
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/career-accelerator/pricing"
                className="px-8 py-4 border-2 border-cyan-500/50 bg-white/5 hover:bg-white/10 text-slate-200 rounded-2xl font-semibold text-lg transition-all hover:scale-105 backdrop-blur-md"
              >
                View Pricing
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Unique Advantage */}
      <section className="py-24 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden"
          >
            <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" />
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 mb-6 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                <Zap className="w-8 h-8 text-slate-950" />
              </div>
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">Our Unique Advantage</h2>
            </div>
            <p className="text-xl text-slate-200 text-center max-w-3xl mx-auto leading-relaxed">
              <strong className="text-cyan-300">Real-World Simulations:</strong> Practice with bugs and tickets from real corporate projects. 
              We solve problems for companies, then teach students how we did it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Features */}
      <section className="py-24 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">What We Offer</h2>
            <p className="text-xl text-slate-300">Everything you need to ace your tech interviews</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Mock Interviews',
                description: 'Live & AI-powered mock interviews with senior engineers. Practice with real-world scenarios.',
                color: 'from-cyan-500 to-emerald-500',
                link: '/career-accelerator/mock-interviews',
              },
              {
                icon: Award,
                title: 'Resume Engineering',
                description: 'Beat the ATS (Application Tracking System) with our AI-powered resume review and optimization.',
                color: 'from-sky-500 to-cyan-500',
                link: '/career-accelerator/resume-engineering',
              },
              {
                icon: TrendingUp,
                title: 'Technical Upskilling',
                description: 'Comprehensive curriculum designed by industry experts. Learn what companies actually need.',
                color: 'from-emerald-500 to-teal-500',
                link: '/career-accelerator/upskilling',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={feature.link} className="group block h-full">
                  <SpotlightCard className="rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] h-full hover:border-cyan-300/70 transition-all">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.5)]`}>
                      <feature.icon className="w-8 h-8 text-slate-950" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-50">{feature.title}</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">{feature.description}</p>
                    <div className="flex items-center text-cyan-300 font-semibold group-hover:gap-2 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">Pricing & Packages</h2>
            <p className="text-xl text-slate-300">Choose the plan that fits your career goals</p>
          </motion.div>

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
                  {['1-on-1 mock interview', 'Detailed feedback', 'Interview recording', 'Follow-up tips'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-slate-200">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/career-accelerator/pricing"
                  className="block w-full text-center px-6 py-3 bg-white/5 hover:bg-white/10 border border-cyan-500/30 text-slate-200 rounded-xl font-semibold transition-colors"
                >
                  Book Now
                </Link>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SpotlightCard className="rounded-3xl p-8 border-2 border-cyan-500/50 bg-[#0a1120] relative h-full">
                <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 px-4 py-1 rounded-bl-2xl rounded-tr-3xl text-sm font-semibold">
                  Best Value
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
                <Link
                  href="/career-accelerator/pricing"
                  className="block w-full text-center px-6 py-3 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(56,189,248,0.5)]"
                >
                  Get Started
                </Link>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">Students Placed At</h2>
            <p className="text-xl text-slate-300">Join hundreds of successful placements</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['TCS', 'Crest Data', 'Simform', '500+ Students'].map((company, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <SpotlightCard className="rounded-2xl p-8 text-center border-2 border-cyan-500/30 bg-[#0a1120]">
                  <div className="text-2xl font-bold text-slate-50">{company}</div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-50 mb-6">
              Ready to Crack Your Dream Tech Job?
            </h2>
            <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
              Join hundreds of students who have successfully landed their dream positions.
            </p>
            <Link
              href="/career-accelerator/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-2xl font-semibold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(56,189,248,0.6)]"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
