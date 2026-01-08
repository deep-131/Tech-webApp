'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Award, Code, Cloud, Shield } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function MentorsPage() {
  const mentors = [
    {
      name: "Rajesh Kumar",
      role: "Senior Software Engineer",
      company: "Ex-Amazon",
      expertise: ["System Design", "Backend Development", "Cloud Architecture"],
      experience: "10+ years",
      icon: Code,
      color: 'from-cyan-500 to-emerald-500',
    },
    {
      name: "Priya Sharma",
      role: "Tech Lead",
      company: "Ex-Microsoft",
      expertise: ["Full-Stack Development", "React", "Node.js"],
      experience: "8+ years",
      icon: Code,
      color: 'from-sky-500 to-cyan-500',
    },
    {
      name: "Amit Patel",
      role: "DevOps Engineer",
      company: "Ex-Google",
      expertise: ["DevOps", "Kubernetes", "AWS"],
      experience: "12+ years",
      icon: Cloud,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      name: "Sneha Desai",
      role: "Security Engineer",
      company: "Ex-IBM",
      expertise: ["Cybersecurity", "Compliance", "Penetration Testing"],
      experience: "9+ years",
      icon: Shield,
      color: 'from-teal-500 to-cyan-500',
    },
  ]

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Mentor Panel
            </h1>
            <p className="text-xl text-slate-200">Learn from senior engineers at top tech companies</p>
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
            <h2 className="text-4xl font-bold mb-6 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Our Expert Mentors
            </h2>
            <p className="text-lg text-slate-200 text-center max-w-3xl mx-auto">
              Our mentors are senior engineers from top tech companies who bring real-world experience 
              and industry insights to help you succeed in your tech career.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {mentors.map((mentor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <SpotlightCard className="rounded-3xl p-8 border-2 border-cyan-500/30 bg-[#0a1120] h-full">
                  <div className="flex items-start gap-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${mentor.color} flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.5)]`}>
                      <mentor.icon className="w-10 h-10 text-slate-950" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2 text-slate-50">{mentor.name}</h3>
                      <p className="text-cyan-300 font-semibold mb-1">{mentor.role}</p>
                      <p className="text-slate-300 mb-3">{mentor.company}</p>
                      <p className="text-sm text-slate-400 mb-4">{mentor.experience} of experience</p>
                      <div className="flex flex-wrap gap-2">
                        {mentor.expertise.map((skill, skillIndex) => (
                          <span key={skillIndex} className="bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 px-3 py-1 rounded-full text-sm font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] mb-16 overflow-hidden"
          >
            <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0"/>

            <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Why Our Mentors Are Different
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '🏢',
                  title: 'Real Corporate Experience',
                  description: 'They work on actual production systems and solve real business problems daily.',
                },
                {
                  icon: '📚',
                  title: 'Teaching Experience',
                  description: 'They know how to break down complex concepts and help you understand them.',
                },
                {
                  icon: '🎯',
                  title: 'Interview Expertise',
                  description: 'They\'ve conducted hundreds of interviews and know what companies look for.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h4 className="font-bold mb-2 text-lg text-slate-50">{item.title}</h4>
                  <p className="text-sm text-slate-300">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="text-center">
            <p className="text-lg text-slate-200 mb-6">Ready to learn from the best?</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/career-accelerator/mock-interviews"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-2xl font-semibold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(56,189,248,0.6)] flex items-center gap-2"
              >
                Book Mock Interview
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/career-accelerator/pricing"
                className="px-8 py-4 border-2 border-cyan-500/50 bg-white/5 hover:bg-white/10 text-slate-200 rounded-2xl font-semibold hover:scale-105 transition-transform backdrop-blur-md"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
