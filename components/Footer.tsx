import Link from 'next/link'
import { GraduationCap, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-white/10 text-slate-100 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                <GraduationCap className="w-6 h-6 text-slate-950" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Tech Interview Accelerator
              </span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed">
              Helping you crack your dream tech job with real-world interview practice and expert mentorship.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-lg text-slate-50">Programs</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link href="/career-accelerator" className="hover:text-cyan-300 transition-colors">Overview</Link></li>
              <li><Link href="/career-accelerator/mock-interviews" className="hover:text-cyan-300 transition-colors">Mock Interviews</Link></li>
              <li><Link href="/career-accelerator/resume-engineering" className="hover:text-cyan-300 transition-colors">Resume Engineering</Link></li>
              <li><Link href="/career-accelerator/upskilling" className="hover:text-cyan-300 transition-colors">Technical Upskilling</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-lg text-slate-50">Company</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link href="/about" className="hover:text-cyan-300 transition-colors">About Us</Link></li>
              <li><Link href="/career-accelerator/mentors" className="hover:text-cyan-300 transition-colors">Mentors</Link></li>
              <li><Link href="/careers" className="hover:text-cyan-300 transition-colors">Careers</Link></li>
              <li><Link href="/blog" className="hover:text-cyan-300 transition-colors">Blog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-lg text-slate-50">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-300" />
                <span>Ahmedabad, Gujarat</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-300" />
                <span>support@radiancetech.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-cyan-500/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-300 text-center md:text-left">
              © {new Date().getFullYear()} Radiance Tech. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-300">
              <Link href="#" className="hover:text-cyan-300 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-cyan-300 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
