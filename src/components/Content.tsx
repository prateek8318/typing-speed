import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { TEST_PAGES } from '../config/site'

export interface Faq {
  q: string
  a: string
}

/** Readable SEO / help content shown below a typing test. */
export function Article({ children }: { children: ReactNode }) {
  return <article className="content mt-20 w-full max-w-3xl mx-auto">{children}</article>
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <section>
      <h2>Frequently asked questions</h2>
      <div className="space-y-3 mt-4">
        {faqs.map((f) => (
          <details key={f.q} className="bg-slate-800 rounded-lg px-5 py-3 border border-slate-700">
            <summary className="cursor-pointer font-semibold text-slate-200">{f.q}</summary>
            <p className="mt-2 mb-1">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function RelatedTests({ current }: { current: string }) {
  return (
    <section>
      <h2>More typing tests</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 !list-none !pl-0">
        {TEST_PAGES.filter((p) => p.path !== current).map((p) => (
          <li key={p.path}>
            <Link to={p.path} className="block bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-4 py-3 !no-underline !text-slate-300 hover:!text-primary-500 transition-colors">
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PageHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-3xl md:text-4xl font-black text-slate-200 tracking-tight">{title}</h1>
      <p className="text-slate-500 mt-2 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  )
}
