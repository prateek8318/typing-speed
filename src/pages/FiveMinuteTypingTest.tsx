import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'

const PATH = '/5-minute-typing-test'
const TITLE = '5 Minute Typing Test – Typing Speed Test for Exams & Jobs | TypingSpeedPro'
const DESC =
  'Take a free 5 minute typing test with real paragraphs, punctuation and capital letters. Measure your net WPM and accuracy like in job and government typing exams.'

const faqs: Faq[] = [
  { q: 'Who should take a 5 minute typing test?', a: 'Anyone preparing for a job or government typing exam, such as data entry, clerk, LDC or stenographer posts, where tests usually last 5–15 minutes.' },
  { q: 'Why is my WPM lower in a 5 minute test?', a: 'Longer tests measure stamina. It is normal for speed to drop by a few WPM compared to a 1 minute test. Regular long practice reduces that drop.' },
  { q: 'Does the 5 minute test include punctuation?', a: 'Yes, punctuation and capital letters are on by default to match real exam passages. You can switch them off above the test.' },
]

export default function FiveMinuteTypingTest() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path={PATH}
        breadcrumb="5 Minute Typing Test"
        keywords="5 minute typing test, five minute typing test, typing test for jobs, typing exam practice, paragraph typing test"
        jsonLd={[webAppJsonLd('5 Minute Typing Test', PATH, DESC), faqJsonLd(faqs)]}
      />
      <PageHeading title="5 Minute Typing Test" subtitle="Exam-style paragraphs with punctuation. Type for 5 minutes to measure your real, sustained typing speed." />
      <TypingTest id="5min" timeOptions={[180, 300]} defaultTime={300} defaultPunctuation />

      <Article>
        <section>
          <h2>Practise like a real typing exam</h2>
          <p>
            Most recruitment typing tests in India and abroad last between 5 and 15 minutes and use full paragraphs with capital
            letters and punctuation. This <strong>5 minute typing test</strong> recreates that format so you know exactly where you
            stand before the real exam.
          </p>
          <p>
            Your <strong>net WPM</strong> counts only correctly typed words, while <strong>raw WPM</strong> shows your gross
            speed. Exams usually judge net speed, so keep an eye on accuracy.
          </p>
        </section>
        <section>
          <h2>Common typing exam speed requirements</h2>
          <table>
            <thead><tr><th>Job / exam</th><th>Typical speed</th></tr></thead>
            <tbody>
              <tr><td>Data entry operator</td><td>8,000 – 10,000 key depressions per hour (about 27–35 WPM)</td></tr>
              <tr><td>SSC CHSL (LDC / JSA)</td><td>35 WPM English or 30 WPM Hindi</td></tr>
              <tr><td>Office clerk / assistant</td><td>30 – 40 WPM</td></tr>
              <tr><td>Transcriptionist / typist</td><td>50 – 80 WPM</td></tr>
            </tbody>
          </table>
          <p>
            Always check the official notification for the exact rules. For dedicated practice see the{' '}
            <Link to="/ssc-typing-test">SSC typing test</Link> and <Link to="/cpct-typing-test">CPCT typing test</Link>.
          </p>
        </section>
        <FaqList faqs={faqs} />
        <RelatedTests current={PATH} />
      </Article>
    </div>
  )
}
