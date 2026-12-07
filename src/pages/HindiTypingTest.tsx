import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'

const PATH = '/hindi-typing-test'
const TITLE = 'Hindi Typing Test Online – हिंदी टाइपिंग टेस्ट (Inscript, Remington) | TypingSpeedPro'
const DESC =
  'Free Hindi typing test online (हिंदी टाइपिंग टेस्ट) in Unicode Mangal font. Check your Hindi typing speed in WPM with Inscript, Remington GAIL or phonetic keyboard for SSC, CPCT & court exams.'

const faqs: Faq[] = [
  { q: 'Which keyboard can I use for this Hindi typing test?', a: 'Any keyboard that types Unicode Hindi works: Windows "Hindi Traditional" (Inscript), Remington (GAIL) through an Indic input tool, or a phonetic tool such as Google Input Tools on your phone or computer.' },
  { q: 'What is a good Hindi typing speed?', a: 'For most government exams, 25–30 WPM in Hindi is enough. SSC CHSL asks for 30 WPM in Hindi and CPCT commonly asks for 20 WPM in Hindi.' },
  { q: 'Is Mangal font the same as Unicode Hindi?', a: 'Yes. Mangal is a Unicode Devanagari font. Exams such as SSC and CPCT use Unicode (Mangal) Hindi, so practising here matches the exam format.' },
  { q: 'Can I take the Hindi typing test on mobile?', a: 'Yes. Switch your phone keyboard to Hindi (for example Gboard Hindi) and type in the box below the passage.' },
  { q: 'हिंदी टाइपिंग स्पीड कैसे बढ़ाएँ?', a: 'रोज़ 15–20 मिनट अभ्यास करें, कीबोर्ड की ओर देखे बिना टाइप करें और पहले शुद्धता पर ध्यान दें। गति अपने आप बढ़ जाएगी।' },
]

export default function HindiTypingTest() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path={PATH}
        breadcrumb="Hindi Typing Test"
        keywords="hindi typing test, हिंदी टाइपिंग टेस्ट, hindi typing speed test, mangal font typing test, inscript typing test, remington gail typing test, hindi typing practice"
        jsonLd={[webAppJsonLd('Hindi Typing Test', PATH, DESC, 'hi'), faqJsonLd(faqs)]}
      />
      <PageHeading
        title="Hindi Typing Test – हिंदी टाइपिंग टेस्ट"
        subtitle="Unicode (Mangal) Hindi passages. Type in the box below the text using Inscript, Remington GAIL or a phonetic keyboard."
      />
      <TypingTest id="hindi" languages={['hi']} timeOptions={[60, 120, 300, 600]} defaultTime={120} />

      <Article>
        <section>
          <h2>Online Hindi typing speed test</h2>
          <p>
            यह <strong>हिंदी टाइपिंग टेस्ट</strong> आपकी हिंदी टाइपिंग गति (WPM) और शुद्धता की जाँच करता है। पैराग्राफ यूनिकोड
            (मंगल फ़ॉन्ट) में हैं, जैसा कि SSC, CPCT, कोर्ट और अन्य सरकारी परीक्षाओं में होता है। 1, 2, 5 या 10 मिनट चुनें और
            टाइप करना शुरू करें।
          </p>
          <p>
            This <strong>Hindi typing test</strong> uses real Unicode Devanagari passages on topics like education, environment,
            Digital India and the Constitution — the same style of text used in government typing exams. Correct words turn white,
            wrong words are marked red, and you get your Hindi WPM and accuracy at the end.
          </p>
        </section>

        <section>
          <h2>How to type in Hindi on your computer</h2>
          <h3>Inscript (Windows built-in)</h3>
          <p>
            Open <em>Settings → Time &amp; Language → Language</em>, add <strong>Hindi</strong> and choose the{' '}
            <strong>Hindi Traditional</strong> keyboard. Switch keyboards with <kbd>Win</kbd> + <kbd>Space</kbd>.
          </p>
          <h3>Remington (GAIL)</h3>
          <p>
            Remington GAIL is the typewriter-style layout allowed in many exams. Install an Indic input tool that offers the
            Remington (GAIL) layout and select it before starting the test.
          </p>
          <h3>Phonetic typing</h3>
          <p>
            Beginners can use phonetic tools (type <em>bharat</em> → भारत). This is good for casual practice, but exams usually
            require Inscript or Remington.
          </p>
        </section>

        <section>
          <h2>Hindi typing speed required in exams</h2>
          <table>
            <thead><tr><th>Exam</th><th>Hindi speed</th></tr></thead>
            <tbody>
              <tr><td>SSC CHSL (LDC / JSA)</td><td>30 WPM (≈ 9,000 key depressions per hour)</td></tr>
              <tr><td>CPCT (Madhya Pradesh)</td><td>Commonly 20 WPM, depending on the post</td></tr>
              <tr><td>High court / district court clerk</td><td>Usually 25–30 WPM</td></tr>
            </tbody>
          </table>
          <p>
            Practise exam conditions on the <Link to="/ssc-typing-test">SSC typing test</Link> and{' '}
            <Link to="/cpct-typing-test">CPCT typing test</Link> pages, which include both English and Hindi.
          </p>
        </section>

        <FaqList faqs={faqs} />
        <RelatedTests current={PATH} />
      </Article>
    </div>
  )
}
