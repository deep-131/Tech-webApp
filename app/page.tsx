'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  Sparkles,
  Users,
  TrendingUp,
  Award,
  Code,
  CheckCircle2,
  Star,
  Play,
  Target,
  Rocket,
  MessageSquare,
  Calendar,
} from 'lucide-react'

import { AnimatedText } from '@/components/magic/animated-text'
import { AuroraBackground } from '@/components/magic/aurora-background'
import { Particles } from '@/components/magic/particles'
import { ShinyCard } from '@/components/magic/shiny-card'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'
import { Button } from '@/components/ui/button'
import { InteractiveRobotSpline } from '@/components/ui/interactive-3d-robot'

type Stat = {
  number: string
  label: string
  icon: LucideIcon
}

type Step = {
  step: string
  title: string
  description: string
  icon: LucideIcon
}

type Testimonial = {
  name: string
  role: string
  content: string
  rating: number
}

const STATS: Stat[] = [
  { number: '500+', label: 'Students Placed', icon: Users },
  { number: '95%', label: 'Success Rate', icon: TrendingUp },
  { number: '50+', label: 'Expert Mentors', icon: Award },
  { number: '24/7', label: 'Support', icon: MessageSquare },
]

const HOW_IT_WORKS_STEPS: Step[] = [
  {
    step: '01',
    title: 'Get Started',
    description: 'Choose your interview track and explore our programs',
    icon: Rocket,
  },
  {
    step: '02',
    title: 'Book Session',
    description: 'Schedule your mock interview with an expert mentor',
    icon: Calendar,
  },
  {
    step: '03',
    title: 'Practice',
    description: 'Solve real-world problems in a live interview setting',
    icon: Code,
  },
  {
    step: '04',
    title: 'Get Placed',
    description: 'Receive feedback and land your dream tech job',
    icon: Target,
  },
]

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer at TCS',
    content:
      'The mock interviews were incredibly realistic. I practiced with actual production bugs, which gave me confidence in real interviews.',
    rating: 5,
  },
  {
    name: 'Raj Patel',
    role: 'Full-Stack Developer at Simform',
    content:
      'The mentors are amazing! They helped me understand system design concepts I never would have learned on my own.',
    rating: 5,
  },
  {
    name: 'Amit Kumar',
    role: 'DevOps Engineer at Crest Data',
    content:
      'From resume review to final placement, the entire journey was smooth. Highly recommend to anyone serious about tech careers.',
    rating: 5,
  },
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden relative bg-[#020617] text-slate-100 font-['Space_Grotesk',system-ui,sans-serif]">
      {/* Global background helpers */}
      <AuroraBackground />
      <Particles count={110} />


      {/* HERO */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%),linear-gradient(to_bottom,#020617,#020617)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left column */}
            <div className="text-center lg:text-left space-y-6">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-cyan-400/40 shadow-[0_0_30px_rgba(34,211,238,0.4)] backdrop-blur-md">
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span className="text-[11px] sm:text-xs font-semibold tracking-wide uppercase text-cyan-100">
                    New • AI-Powered Career Coach
                  </span>
                </div>
              </motion.div>

              <AnimatedText
                text="Crack Tech Interviews with Real Production Scenarios"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight bg-gradient-to-r from-cyan-200 via-emerald-200 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,197,235,0.45)]"
                delay={0.15}
              />

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-sm sm:text-base md:text-lg text-slate-200/90 max-w-3xl mx-auto lg:mx-0"
              >
                Practice on real tickets, production bugs, and system design challenges used
                by top engineering teams.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0"
              >
                Paired with 1-on-1 mentorship from senior engineers at FAANG and leading
                product companies to sharpen your thinking end-to-end.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex flex-wrap justify-center lg:justify-start gap-3"
              >
                <Button
                  asChild
                  size="lg"
                  className="group relative overflow-hidden text-sm sm:text-base px-6 sm:px-7 py-3 sm:py-4 rounded-2xl border border-cyan-300/60 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 shadow-[0_0_32px_rgba(56,189,248,0.6)] hover:shadow-[0_0_50px_rgba(45,212,191,0.8)] hover:-translate-y-0.5 transition-all"
                >
                  <Link href="/career-accelerator/mock-interviews">
                    <span className="relative z-10 flex items-center gap-2 font-semibold">
                      Start Free Trial
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="glass text-sm sm:text-base px-6 sm:px-7 py-3 sm:py-4 rounded-2xl border border-cyan-200/40 bg-white/5 hover:bg-white/10 text-slate-100 hover:-translate-y-0.5 transition-all backdrop-blur-md"
                >
                  <Link href="/career-accelerator/pricing" className="flex items-center gap-2">
                    <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                    Watch Demo
                  </Link>
                </Button>
              </motion.div>

              {/* Mini stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>500+ product offers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Average hike: 2.3x CTC</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0">
                  {STATS.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.05 + i * 0.06, duration: 0.35 }}
                    >
                      <ShinyCard className="relative h-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0a1120] backdrop-blur-xl">
                        <div className="flex flex-col items-center justify-center px-3 py-4 text-center space-y-1.5">
                          <stat.icon className="w-5 h-5 text-cyan-300" />
                          <div className="text-lg sm:text-xl font-semibold text-emerald-200">
                            {stat.number}
                          </div>
                          <div className="text-[11px] sm:text-xs text-slate-200/90">
                            {stat.label}
                          </div>
                        </div>
                      </ShinyCard>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right column – 3D robot */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative h-[260px] sm:h-[340px] md:h-[380px] lg:h-[440px] w-full"
            >
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-cyan-500/30 via-emerald-500/25 to-sky-500/25 opacity-40 blur-3xl" />
              <div className="relative h-full w-full rounded-[20px] sm:rounded-[24px] overflow-hidden border border-white/12 bg-[#020617]/95 shadow-[0_30px_90px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                <InteractiveRobotSpline
                  scene="https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode"
                  className="w-full h-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-14 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-200 via-emerald-200 to-emerald-300 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
              Get interview-ready in 4 focused steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {HOW_IT_WORKS_STEPS.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
              >
                <div className="relative p-6 h-full rounded-2xl border border-cyan-500/30 bg-[#0a1120] hover:border-cyan-300/70 hover:-translate-y-1.5 transition-all duration-300 hover:shadow-[0_16px_50px_rgba(56,189,248,0.3)] overflow-hidden">
                  <BorderBeam
                    size={200}
                    duration={10}
                    colorFrom="#22d3ee"
                    colorTo="#22c55e"
                  />
                  <div className="absolute top-3 right-3 text-3xl sm:text-4xl font-bold text-slate-600/20">
                    {item.step}
                  </div>
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center mb-4 relative z-10">
                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-200" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-1.5 relative z-10 text-slate-50">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed relative z-10">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-200 via-emerald-200 to-emerald-300 bg-clip-text text-transparent">
              Success Stories
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
              Real journeys from service-based to product-based, freshers to senior roles.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard className="p-5 sm:p-6 h-full bg-[#0a1120] border border-cyan-500/30 rounded-2xl hover:border-emerald-300/70 shadow-[0_16px_50px_rgba(56,189,248,0.3)]">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 fill-emerald-300 text-emerald-300"
                      />
                    ))}
                  </div>
                  <p className="text-slate-200 mb-4 leading-relaxed text-xs sm:text-sm">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold text-slate-50 text-sm sm:text-base">
                      {testimonial.name}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-300">
                      {testimonial.role}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-18 md:py-20 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.18)_0,_transparent_55%),linear-gradient(to_bottom,#020617,#020617)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-block mb-4 sm:mb-5"
            >
              <Rocket className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-300" />
            </motion.div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-slate-50">
              Ready to Land Your Dream Job?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-200 mb-6 max-w-xl mx-auto">
              Join a community that treats interview prep like real engineering work—not
              just LeetCode grinding.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 hover:shadow-[0_0_50px_rgba(56,189,248,0.8)] hover:-translate-y-0.5 transition-all text-sm sm:text-base px-6 sm:px-7 py-3 sm:py-4 rounded-2xl border border-cyan-300/70 font-semibold"
              >
                <Link href="/career-accelerator/pricing" className="flex items-center gap-2">
                  Get Started Today
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="glass border border-white/30 bg-white/5 hover:bg-white/10 hover:-translate-y-0.5 transition-all text-sm sm:text-base px-6 sm:px-7 py-3 sm:py-4 rounded-2xl text-slate-50"
              >
                <Link href="/career-accelerator/mock-interviews">Book Free Trial</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
