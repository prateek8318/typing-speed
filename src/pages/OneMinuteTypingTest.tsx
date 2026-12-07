import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'

const PATH = '/1-minute-typing-test'
const TITLE = '1 Minute Typing Test – Check Your WPM in 60 Seconds | TypingSpeedPro'
const DESC =
  'Take a free 1 minute typing test online. Find your typing speed in WPM and accuracy in just 60 seconds with easy, medium and hard passages.'

const faqs: Faq[] = [
  { q: 'How many words can you type in 1 minute?', a: 'An average typist types about 35–40 words in one minute. A good typist manages 50–60 words, and fast typists exceed 70 words per minute.' },
  { q: 'Is a 1 minute typing test accurate?', a: 'A one-minute test gives a quick, reliable snapshot of your speed. For exam preparation, also try the 5 minute test because longer tests measure consistency and stamina.' },
  { q: 'What is 40 WPM in a 1 minute test?', a: '40 WPM means you typed 200 correct characters (40 × 5) in one minute, including spaces.' },
]

export default function OneMinuteTypingTest() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path={PATH}
        breadcrumb="1 Minute Typing Test"
        keywords="1 minute typing test, one minute typing test, 60 second typing test, typing speed test 1 minute, wpm test"
        jsonLd={[webAppJsonLd('1 Minute Typing Test', PATH, DESC), faqJsonLd(faqs)]}
      />
      <PageHeading title="1 Minute Typing Test" subtitle="Type as many words as you can in 60 seconds. The timer starts with your first key press." />
      <TypingTest id="1min" timeOptions={[60]} defaultTime={60} />

      <Article>
        <section>
          <h2>Why take a one minute typing test?</h2>
          <p>
            The <strong>1 minute typing test</strong> is the most popular way to check typing speed. It is short enough to repeat
            many times, yet long enough to give an honest WPM score. Use it to warm up before work, track your daily progress, or
            compare your speed with friends.
          </p>
          <p>
            Your result shows net WPM (only correct words count), raw WPM, accuracy and a second-by-second speed graph, so you can
            see where you slowed down. Your best score is saved in your browser so you can beat it next time.
          </p>
        </section>
        <section>
          <h2>How to get a better score in 60 seconds</h2>
          <ul>
            <li>Read one or two words ahead instead of the letter you are typing.</li>
            <li>Keep a steady rhythm — bursts followed by mistakes lower your net WPM.</li>
            <li>Fix errors quickly with backspace; wrong words do not count towards your WPM.</li>
            <li>Turn on <em>punctuation</em> mode once you are comfortable, to practise capitals and symbols.</li>
          </ul>
          <p>
            Ready for a longer challenge? Try the <Link to="/2-minute-typing-test">2 minute typing test</Link> or the{' '}
            <Link to="/5-minute-typing-test">5 minute typing test</Link>.
          </p>
        </section>
        <FaqList faqs={faqs} />
        <RelatedTests current={PATH} />
      </Article>
    </div>
  )
}
