import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[50vh] fade-in text-center">
      <Seo title="Page not found | TypingSpeedPro" description="This page does not exist." path="/404" noindex />

      <h1 className="text-8xl font-black text-slate-200 mb-6 tracking-tighter">404</h1>
      <p className="text-slate-500 mb-8 max-w-md">This page could not be found. Try the typing speed test instead!</p>

      <Link to="/" className="px-6 py-3 rounded-lg bg-primary-500 hover:bg-primary-600 text-slate-900 font-bold transition-colors">
        Take the typing test
      </Link>
    </div>
  )
}
