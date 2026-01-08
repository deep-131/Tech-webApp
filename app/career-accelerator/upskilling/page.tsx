'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Code, Cloud, Shield, Layers, ArrowRight, BookOpen } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function UpskillingPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Technical Upskilling
            </h1>
            <p className="text-xl text-slate-200 max-w-2xl mx-auto">
              Comprehensive curriculum designed by industry experts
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
              Learn What Companies Actually Need
            </h2>
            <p className="text-lg text-slate-200 mb-8 leading-relaxed max-w-3xl">
              Our curriculum is based on real-world problems we solve for companies. 
              Learn the skills that matter in today's tech industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: Code,
                title: 'Full-Stack Development',
                topics: ['Modern JavaScript & TypeScript', 'React, Next.js, Node.js', 'Database design & optimization', 'API development & integration', 'Cloud deployment (AWS, Azure)'],
                iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-500',
                iconColor: 'text-white',
              },
              {
                icon: Cloud,
                title: 'DevOps & Infrastructure',
                topics: ['CI/CD pipelines', 'Docker & Kubernetes', 'Server management', 'Monitoring & logging', 'Infrastructure as Code'],
                iconBg: 'bg-gradient-to-br from-purple-500 to-pink-500',
                iconColor: 'text-white',
              },
              {
                icon: Shield,
                title: 'Cybersecurity',
                topics: ['Security best practices', 'Vulnerability assessment', 'Penetration testing basics', 'Compliance & regulations', 'Incident response'],
                iconBg: 'bg-gradient-to-br from-orange-500 to-red-500',
                iconColor: 'text-white',
              },
              {
                icon: Layers,
                title: 'System Design',
                topics: ['Scalable architecture', 'Database design', 'Load balancing', 'Caching strategies', 'Microservices'],
                iconBg: 'bg-gradient-to-br from-green-500 to-emerald-500',
                iconColor: 'text-white',
              },
            ].map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.1 }}
              >
                <SpotlightCard className="rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] h-full">
                  <div className={`w-16 h-16 rounded-2xl ${course.iconBg} flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(56,189,248,0.3)]`}>
                    <course.icon className={`w-8 h-8 ${course.iconColor}`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-50">{course.title}</h3>
                  <ul className="space-y-2">
                    {course.topics.map((topic, j) => (
                      <li key={j} className="flex items-start gap-2 text-slate-200">
                        <span className="text-cyan-300 mt-1 font-bold">•</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] mb-16 overflow-hidden"
          >
            {<BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" />}
            <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              How Our Curriculum Works
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: BookOpen,
                  title: 'Real-World Projects',
                  description: 'Work on actual bugs and tickets from our corporate clients. Learn by solving real problems.',
                },
                {
                  icon: Code,
                  title: 'Mentor Guidance',
                  description: 'Get guidance from senior engineers who work on these problems daily in production environments.',
                },
                {
                  icon: Layers,
                  title: 'Portfolio Building',
                  description: 'Build a portfolio of real-world projects that demonstrate your skills to potential employers.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                    <item.icon className="w-8 h-8 text-slate-950" />
                  </div>
                  <h4 className="font-bold mb-2 text-lg text-slate-50">{item.title}</h4>
                  <p className="text-sm text-slate-300">{item.description}</p>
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
                    Ready to upskill? Check out our pricing packages.
                  </p>
                </div>
              </div>
            </div>
            <Link
              href="/career-accelerator/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-2xl font-semibold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(56,189,248,0.6)]"
            >
              View Curriculum & Pricing
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
