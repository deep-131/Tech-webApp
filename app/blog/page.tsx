'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, TrendingUp, BookOpen } from 'lucide-react'
import { SpotlightCard } from '@/components/magic/spotlight-card'
import { BorderBeam } from '@/components/magic/border-beam'

export default function BlogPage() {
  const blogPosts = [
    {
      title: "How to Prepare for Technical Interviews: A Complete Guide",
      excerpt: "Master the art of technical interviews with tips from our senior engineers who conduct hundreds of interviews.",
      category: "Career Tips",
      date: "March 15, 2024",
      readTime: "8 min read",
      featured: true,
    },
    {
      title: "5 Common Mistakes in Tech Interviews (And How to Avoid Them)",
      excerpt: "Learn about the most common mistakes candidates make and how to avoid them in your next interview.",
      category: "Career Tips",
      date: "March 10, 2024",
      readTime: "5 min read",
    },
    {
      title: "Resume Writing Tips: Beat the ATS System",
      excerpt: "Learn how to optimize your resume to pass Application Tracking Systems and land more interviews.",
      category: "Career Tips",
      date: "March 5, 2024",
      readTime: "7 min read",
    },
    {
      title: "System Design Interview: A Beginner's Guide",
      excerpt: "Understanding system design interviews and how to approach them effectively.",
      category: "Tech Trends",
      date: "February 28, 2024",
      readTime: "6 min read",
    },
    {
      title: "From Student to Software Engineer: Success Stories",
      excerpt: "Read inspiring stories from students who landed their dream jobs after our training programs.",
      category: "Career Tips",
      date: "February 20, 2024",
      readTime: "4 min read",
    },
    {
      title: "Mock Interviews: Why They're Essential for Success",
      excerpt: "Discover why mock interviews are crucial for interview success and how to make the most of them.",
      category: "Career Tips",
      date: "February 15, 2024",
      readTime: "5 min read",
    },
  ]

  const featuredPost = blogPosts.find(p => p.featured) || blogPosts[0]
  const otherPosts = blogPosts.filter(p => !p.featured)

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <div className="relative bg-gradient-to-br from-cyan-600/20 via-sky-600/20 to-emerald-600/20 py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Blog
            </h1>
            <p className="text-xl text-slate-200">Tech Trends & Career Tips</p>
          </motion.div>
        </div>
      </div>

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] overflow-hidden">
              <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" />
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 rounded-full text-sm font-semibold">
                  Featured
                </span>
                <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 rounded-full text-sm font-medium">
                  {featuredPost.category}
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                {featuredPost.title}
              </h2>
              <p className="text-xl text-slate-200 mb-6">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-6 text-sm text-slate-300 mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredPost.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{featuredPost.readTime}</span>
                </div>
              </div>
              <Link
                href={`/blog/${featuredPost.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.5)]"
              >
                Read More
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold">
                All Posts
              </button>
              <button className="px-6 py-2 border-2 border-cyan-500/30 bg-white/5 hover:bg-white/10 text-slate-200 rounded-xl font-semibold transition-colors">
                Career Tips
              </button>
              <button className="px-6 py-2 border-2 border-cyan-500/30 bg-white/5 hover:bg-white/10 text-slate-200 rounded-xl font-semibold transition-colors">
                Tech Trends
              </button>
            </div>
          </motion.div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {otherPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`} className="block h-full">
                  <SpotlightCard className="rounded-2xl p-6 border-2 border-cyan-500/30 bg-[#0a1120] h-full hover:border-cyan-300/70 transition-all">
                    <div className="flex items-center mb-4">
                      <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-slate-50">{post.title}</h3>
                    <p className="text-slate-300 mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-12 border-2 border-cyan-500/30 bg-[#0a1120] text-center overflow-hidden"
          >
            <BorderBeam size={250} duration={12} colorFrom="#22d3ee" colorTo="#22c55e" className="w-[250px] h-[250px] top-[-250px] left-[-250px] z-0" /> 
            <BookOpen className="w-12 h-12 text-cyan-300 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-slate-200 mb-8 max-w-2xl mx-auto">
              Get the latest tech trends and career tips delivered to your inbox.
            </p>
            <form className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border-2 border-cyan-500/30 bg-[#0a1120] text-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 placeholder:text-slate-500"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 text-slate-950 rounded-xl font-semibold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.5)]"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
