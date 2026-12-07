import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'

const PATH = '/ssc-typing-test'
const TITLE = 'SSC Typing Test Practice – CHSL English & Hindi (35/30 WPM) | TypingSpeedPro'
const DESC =
  'Free SSC typing test practice for CHSL (LDC, JSA) and CGL. 10 minute English & Hindi typing test with exam-style passages and pass/fail check for 35 WPM English and 30 WPM Hindi.'

const faqs: Faq[] = [
  { q: 'What is the typing speed required for SSC CHSL?', a: 'SSC CHSL requires 35 words per minute in English (about 10,500 key depressions per hour) or 30 words per minute in Hindi (about 9,000 key depressions per hour).' },
  { q: 'How long is the SSC typing test?', a: 'The SSC CHSL typing test lasts 10 minutes. Candidates eligible for a scribe usually get extra time.' },
  { q: 'Is the SSC typing test qualifying?', a: 'Yes, the skill/typing test is qualifying in nature. You must reach the minimum speed, but the marks are not added to your final merit.' },
  { q: 'Can I choose Hindi for the SSC typing test?', a: 'Yes. You choose English or Hindi typing in your application form. This practice page supports both — switch language above the test.' },
]

export default function SSCTypingTest() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path={PATH}
        breadcrumb="SSC Typing Test"
        keywords="ssc typing test, ssc chsl typing test, ssc typing test practice, ssc cgl typing test, ldc typing test, ssc hindi typing test, 35 wpm typing test"
        jsonLd={[webAppJsonLd('SSC Typing Test Practice', PATH, DESC), faqJsonLd(faqs)]}
      />
      <PageHeading
        title="SSC Typing Test Practice"
        subtitle="10 minute exam-style typing test in English (35 WPM) and Hindi (30 WPM) for SSC CHSL — with instant pass/fail result."
      />
      <TypingTest
        id="ssc"
        languages={['en', 'hi']}
        timeOptions={[300, 600]}
        defaultTime={600}
        defaultDifficulty="hard"
        defaultPunctuation
        targets={{ en: { wpm: 35, label: 'SSC CHSL English' }, hi: { wpm: 30, label: 'SSC CHSL Hindi' } }}
      />

      <Article>
        <section>
          <h2>SSC CHSL typing test pattern</h2>
          <p>
            The Staff Selection Commission conducts a <strong>typing test</strong> for Lower Division Clerk (LDC), Junior
            Secretariat Assistant (JSA) and similar posts under CHSL. It is a computer-based, qualifying skill test.
          </p>
          <table>
            <thead><tr><th>Detail</th><th>English</th><th>Hindi</th></tr></thead>
            <tbody>
              <tr><td>Required speed</td><td>35 WPM</td><td>30 WPM</td></tr>
              <tr><td>Key depressions per hour</td><td>≈ 10,500</td><td>≈ 9,000</td></tr>
              <tr><td>Duration</td><td>10 minutes</td><td>10 minutes</td></tr>
              <tr><td>Nature</td><td colSpan={2}>Qualifying</td></tr>
            </tbody>
          </table>
          <p>
            For SSC CGL posts such as Tax Assistant, the Data Entry Skill Test (DEST) requires about 8,000 key depressions per hour
            (roughly 2,000 key depressions in 15 minutes) on an English passage. Always read the latest official SSC notice.
          </p>
        </section>

        <section>
          <h2>How to use this SSC typing practice test</h2>
          <ol>
            <li>Select <strong>English</strong> or <strong>हिंदी</strong> and keep the duration at 10 minutes.</li>
            <li>Type the passage with capitals and punctuation exactly as shown.</li>
            <li>After the test you'll see your net WPM and whether you meet the SSC speed.</li>
            <li>Repeat daily until you can cross the target with at least 5 WPM to spare — exam nerves cost a few words.</li>
          </ol>
          <p>
            Typing Hindi for the first time? Read the setup guide on the <Link to="/hindi-typing-test">Hindi typing test</Link>{' '}
            page.
          </p>
        </section>

        <section>
          <h2>Tips to clear the SSC typing test</h2>
          <ul>
            <li>Practise on a desktop keyboard — the exam centre will not use a laptop keyboard.</li>
            <li>Errors reduce your net speed, so do not rush; a steady 40 WPM is safer than a careless 50.</li>
            <li>Don't stop at a mistake — correct it quickly or move on, the clock keeps running.</li>
            <li>Take full 10 minute tests at least 3–4 times a week before the exam.</li>
          </ul>
        </section>

        <p className="text-sm">
          Disclaimer: {`TypingSpeedPro`} is an independent practice tool and is not affiliated with the Staff Selection Commission.
        </p>

        <FaqList faqs={faqs} />
        <RelatedTests current={PATH} />
      </Article>
    </div>
  )
}
