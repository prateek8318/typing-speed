import Seo from '../components/Seo'

export default function Terms() {
  return (
    <div className="max-w-2xl mx-auto w-full fade-in pt-8">
      <Seo
        title="Terms of Use | TypingSpeedPro"
        description="Terms of use for TypingSpeedPro, the free online typing speed test."
        path="/terms"
        breadcrumb="Terms of Use"
      />

      <div className="mb-10 border-b border-slate-700 pb-4">
        <h1 className="text-3xl font-bold text-slate-200 tracking-tight">Terms of Use</h1>
        <p className="text-sm text-slate-500 mt-1">Last updated: December 2026</p>
      </div>

      <div className="space-y-8 text-slate-400 leading-relaxed">
        <section>
          <h2 className="text-lg text-primary-500 mb-3">1. Free use</h2>
          <p>TypingSpeedPro is a free tool for personal and educational typing practice. You may use it without creating an account.</p>
        </section>
        <section>
          <h2 className="text-lg text-primary-500 mb-3">2. No official results</h2>
          <p>
            Scores shown here are for practice only. We are not affiliated with SSC, MPSEDC/CPCT or any recruitment body, and our
            results are not an official certificate. Exam rules and speeds may change — always follow the official notification.
          </p>
        </section>
        <section>
          <h2 className="text-lg text-primary-500 mb-3">3. Acceptable use</h2>
          <p>Do not attempt to disrupt, overload or misuse the website.</p>
        </section>
        <section>
          <h2 className="text-lg text-primary-500 mb-3">4. Disclaimer</h2>
          <p>The website is provided "as is" without warranties of any kind. We are not liable for any loss arising from its use.</p>
        </section>
      </div>
    </div>
  )
}
