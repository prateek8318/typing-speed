import Seo from '../components/Seo'

export default function PrivacyPolicy() {
  return (
    <div className="max-w-2xl mx-auto w-full fade-in pt-8">
      <Seo
        title="Privacy Policy | TypingSpeedPro"
        description="Privacy policy of TypingSpeedPro. The typing test runs entirely in your browser; we do not collect or store what you type."
        path="/privacy-policy"
        breadcrumb="Privacy Policy"
      />

      <div className="mb-10 border-b border-slate-700 pb-4">
        <h1 className="text-3xl font-bold text-slate-200 tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mt-1">Last updated: December 2026</p>
      </div>

      <div className="space-y-8 text-slate-400 leading-relaxed">
        <section>
          <h2 className="text-lg text-primary-500 mb-3">1. Data collection</h2>
          <p>
            TypingSpeedPro runs completely in your browser. We do not collect, transmit or store the text you type, your typing
            results or any personal information on our servers.
          </p>
        </section>
        <section>
          <h2 className="text-lg text-primary-500 mb-3">2. Local storage</h2>
          <p>
            Your personal best scores are saved in your browser's local storage so you can see your progress. You can clear them at
            any time by clearing your browser data.
          </p>
        </section>
        <section>
          <h2 className="text-lg text-primary-500 mb-3">3. Cookies and analytics</h2>
          <p>We do not use tracking cookies. Our hosting provider may keep standard, anonymous server logs for security.</p>
        </section>
        <section>
          <h2 className="text-lg text-primary-500 mb-3">4. Changes</h2>
          <p>If this policy changes we will update this page and the date above.</p>
        </section>
      </div>
    </div>
  )
}
