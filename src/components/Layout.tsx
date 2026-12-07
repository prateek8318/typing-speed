import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Keyboard } from 'lucide-react'
import { TEST_PAGES, SITE_NAME } from '../config/site'

const NAV = TEST_PAGES.filter((p) => ['/', '/hindi-typing-test', '/ssc-typing-test', '/cpct-typing-test', '/game'].includes(p.path))

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary-500 selection:text-slate-900">
      <header className="px-4 sm:px-6 py-6">
        <nav className="max-w-5xl mx-auto flex flex-wrap gap-4 justify-between items-center" aria-label="Main">
          <Link to="/" className="flex items-center gap-2 group" aria-label={`${SITE_NAME} home`}>
            <Keyboard size={30} className="text-primary-500" />
            <span className="text-2xl sm:text-3xl font-black tracking-tighter text-slate-400 group-hover:text-white transition-colors">
              typingspeed<span className="text-primary-500">pro</span>
            </span>
          </Link>

          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {NAV.map((p) => (
              <li key={p.path}>
                <NavLink
                  to={p.path}
                  end
                  className={({ isActive }) => `transition-colors ${isActive ? 'text-primary-500' : 'text-slate-500 hover:text-white'}`}
                >
                  {p.short}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-4">{children}</main>

      <footer className="px-4 sm:px-6 py-10 mt-16 border-t border-slate-800 text-sm text-slate-500">
        <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-bold text-slate-400 mb-2">typingspeed<span className="text-primary-500">pro</span></p>
            <p>Free online typing speed test in English and Hindi. Check your WPM, accuracy and practise for SSC, CPCT and other exams.</p>
          </div>
          <div>
            <p className="font-bold text-slate-400 mb-2">Typing tests</p>
            <ul className="space-y-1">
              {TEST_PAGES.map((p) => (
                <li key={p.path}>
                  <Link to={p.path} className="hover:text-white transition-colors">{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-slate-400 mb-2">Company</p>
            <ul className="space-y-1">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-8 flex flex-col sm:flex-row gap-2 justify-between">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}</p>
          <p>
            Made with <span className="text-red-500" aria-label="love">&hearts;</span> by{' '}
            <span className="text-primary-500 font-semibold">Prateek</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
