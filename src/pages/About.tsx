import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { Info } from 'lucide-react'

export default function About() {
  return (
    <div className="max-w-3xl mx-auto w-full fade-in">
      <Seo
        title="About TypingSpeedPro – Free Typing Speed Test"
        description="TypingSpeedPro is a free, minimalist typing speed test for English and Hindi. Learn who we are and how we help students and job seekers improve their WPM."
        path="/about"
        breadcrumb="About"
      />
      
      <div className="flex items-center space-x-3 mb-8">
        <Info size={28} className="text-primary-500" />
        <h1 className="text-3xl font-black text-slate-200">About typingspeedpro</h1>
      </div>
      
      <div className="space-y-6 text-slate-400 text-lg leading-relaxed bg-slate-800 p-8 rounded-xl border border-slate-700">
        <p>
          Welcome to <span className="font-bold text-slate-200">typingspeedpro</span>, a minimalist typing test application designed for pure focus and performance.
        </p>
        <p>
          Our platform is built to help you improve your typing speed and accuracy without unnecessary distractions. Just raw metrics and a smooth typing experience.
        </p>
        <p>
          Whether you're practicing for an exam or just want to increase your daily productivity, we provide the tools you need to track your progress over time.
        </p>
        <p>
          We offer a general <Link to="/" className="text-primary-500 underline">typing speed test</Link>, timed{' '}
          <Link to="/1-minute-typing-test" className="text-primary-500 underline">1</Link>,{' '}
          <Link to="/2-minute-typing-test" className="text-primary-500 underline">2</Link> and{' '}
          <Link to="/5-minute-typing-test" className="text-primary-500 underline">5 minute tests</Link>, a{' '}
          <Link to="/hindi-typing-test" className="text-primary-500 underline">Hindi typing test</Link>, exam practice for{' '}
          <Link to="/ssc-typing-test" className="text-primary-500 underline">SSC</Link> and{' '}
          <Link to="/cpct-typing-test" className="text-primary-500 underline">CPCT</Link>, and a fun{' '}
          <Link to="/game" className="text-primary-500 underline">typing game</Link>. Everything is free and runs in your browser.
        </p>
        <p>
          TypingSpeedPro is designed and built by <span className="font-bold text-primary-500">Prateek</span> — a developer
          who wanted a fast, clean and free place for students and job seekers to practise English and Hindi typing.
        </p>
      </div>
    </div>
  )
}