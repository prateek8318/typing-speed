import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'

const PATH = '/cpct-typing-test'
const TITLE = 'CPCT Typing Test Practice – English & Hindi 15 Minute Test | TypingSpeedPro'
const DESC =
  'Free CPCT typing test practice online. 15 minute English and Hindi typing test with exam-style passages, net WPM and pass check for 30 WPM English / 20 WPM Hindi.'

const faqs: Faq[] = [
  { q: 'What is CPCT?', a: 'CPCT (Computer Proficiency Certification Test) is conducted by MPSEDC in Madhya Pradesh. The score is required for many MP government jobs such as Data Entry Operator, Assistant Grade 3 and stenographer posts.' },
  { q: 'How long is the CPCT typing test?', a: 'The CPCT exam has an English typing section and a Hindi typing section of 15 minutes each, after the computer proficiency MCQ section.' },
  { q: 'What typing speed is required in CPCT?', a: 'Requirements depend on the post. Many posts commonly ask for about 30 WPM in English and 20 WPM in Hindi (net speed). Always check the recruitment notice for your post.' },
  { q: 'Which Hindi keyboard is allowed in CPCT?', a: 'CPCT allows Hindi typing in the Inscript and Remington (GAIL) layouts using Unicode fonts.' },
]

export default function CPCTTypingTest() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path={PATH}
        breadcrumb="CPCT Typing Test"
        keywords="cpct typing test, cpct typing practice, cpct hindi typing test, cpct english typing test, mp cpct typing, cpct 15 minute typing test"
        jsonLd={[webAppJsonLd('CPCT Typing Test Practice', PATH, DESC), faqJsonLd(faqs)]}
      />
      <PageHeading
        title="CPCT Typing Test Practice"
        subtitle="15 minute English & Hindi typing test in CPCT exam style — know instantly if you meet 30 WPM English / 20 WPM Hindi."
      />
      <TypingTest
        id="cpct"
        languages={['en', 'hi']}
        timeOptions={[300, 600, 900]}
        defaultTime={900}
        defaultDifficulty="medium"
        defaultPunctuation
        targets={{ en: { wpm: 30, label: 'CPCT English' }, hi: { wpm: 20, label: 'CPCT Hindi' } }}
      />

      <Article>
        <section>
          <h2>CPCT typing test pattern</h2>
          <p>
            The <strong>CPCT typing test</strong> checks both English and Hindi typing after the computer proficiency section. The
            result is shown as net words per minute, and different MP government posts require different minimum speeds.
          </p>
          <table>
            <thead><tr><th>Section</th><th>Duration</th><th>Commonly required speed</th></tr></thead>
            <tbody>
              <tr><td>English typing</td><td>15 minutes</td><td>30 WPM</td></tr>
              <tr><td>Hindi typing (Inscript / Remington GAIL)</td><td>15 minutes</td><td>20 WPM</td></tr>
            </tbody>
          </table>
          <p>Speed requirements vary by post; check the official MPSEDC / recruitment notification.</p>
        </section>

        <section>
          <h2>How to prepare for CPCT typing</h2>
          <ul>
            <li>Practise the full 15 minutes — stamina matters as much as speed in CPCT.</li>
            <li>Switch to <strong>हिंदी</strong> above the test and practise with the same layout you will use in the exam.</li>
            <li>Accuracy counts: net WPM drops with every wrong word, so slow down on difficult words.</li>
            <li>Use shorter <Link to="/5-minute-typing-test">5 minute tests</Link> on busy days and the full test on weekends.</li>
          </ul>
          <p>
            New to Hindi typing? See how to enable Inscript or Remington on the{' '}
            <Link to="/hindi-typing-test">Hindi typing test</Link> page.
          </p>
        </section>

        <p className="text-sm">Disclaimer: TypingSpeedPro is an independent practice tool and is not affiliated with MPSEDC or CPCT.</p>

        <FaqList faqs={faqs} />
        <RelatedTests current={PATH} />
      </Article>
    </div>
  )
}
