import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'

const PATH = '/2-minute-typing-test'
const TITLE = '2 Minute Typing Test – Free Online WPM Test | TypingSpeedPro'
const DESC =
  'Free 2 minute typing test to measure your typing speed and accuracy. Get your WPM, raw speed and a progress graph after 120 seconds of typing.'

const faqs: Faq[] = [
  { q: 'Why is a 2 minute test better than a 1 minute test?', a: 'Two minutes is long enough to smooth out lucky bursts, so your WPM is closer to your real everyday typing speed while still being quick to repeat.' },
  { q: 'What is a good score in a 2 minute typing test?', a: 'Around 40 WPM with 95% accuracy is a good score. Many job applications ask for 35–45 WPM.' },
  { q: 'Can I use punctuation and capital letters?', a: 'Yes. Turn on punctuation mode above the test to practise capital letters, commas and full stops, just like real documents.' },
]

export default function TwoMinuteTypingTest() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path={PATH}
        breadcrumb="2 Minute Typing Test"
        keywords="2 minute typing test, two minute typing test, 120 second typing test, typing speed test, wpm test"
        jsonLd={[webAppJsonLd('2 Minute Typing Test', PATH, DESC), faqJsonLd(faqs)]}
      />
      <PageHeading title="2 Minute Typing Test" subtitle="A balanced test of speed and consistency. Type for 120 seconds and get your WPM and accuracy." />
      <TypingTest id="2min" timeOptions={[120]} defaultTime={120} />

      <Article>
        <section>
          <h2>About the 2 minute typing test</h2>
          <p>
            The <strong>2 minute typing test</strong> is the sweet spot between a quick check and a full exam-style test. Many
            employers and online job platforms use a two-minute test to judge typing ability because it rewards consistent,
            accurate typing rather than a single fast burst.
          </p>
          <p>
            Choose easy, medium or hard passages. Hard passages include longer words and technical vocabulary — great practice if
            you type reports, code or academic writing.
          </p>
        </section>
        <section>
          <h2>Build typing stamina</h2>
          <ul>
            <li>Relax your shoulders and hands — tension slows you down after the first minute.</li>
            <li>Watch the speed graph on the result screen: a falling line means you need more stamina practice.</li>
            <li>Alternate between this test and the <Link to="/1-minute-typing-test">1 minute test</Link> for speed bursts.</li>
            <li>Preparing for a government exam? Move on to the <Link to="/5-minute-typing-test">5 minute test</Link>.</li>
          </ul>
        </section>
        <FaqList faqs={faqs} />
        <RelatedTests current={PATH} />
      </Article>
    </div>
  )
}
