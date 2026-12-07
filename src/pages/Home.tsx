import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'
import { SITE_NAME, SITE_URL } from '../config/site'

const TITLE = 'Typing Speed Test – Check Your WPM Online Free | TypingSpeedPro'
const DESC =
  'Free online typing speed test. Check your typing speed in WPM and accuracy in 15s, 30s, 1 or 2 minutes. Practise English & Hindi typing for SSC, CPCT and jobs.'

const faqs: Faq[] = [
  {
    q: 'How is typing speed (WPM) calculated?',
    a: 'Words per minute (WPM) treats every 5 characters (including spaces) as one word. We count only the characters of correctly typed words, divide by 5 and then by the minutes elapsed. Raw WPM counts every character you typed, including mistakes.',
  },
  {
    q: 'What is a good typing speed?',
    a: 'The average person types about 35–40 WPM. 50 WPM or more is considered good, 70+ WPM is fast, and professional typists usually type 80–100 WPM with over 95% accuracy.',
  },
  {
    q: 'Is this typing test free?',
    a: 'Yes. TypingSpeedPro is completely free, needs no sign-up, and works on any computer, laptop or tablet with a keyboard.',
  },
  {
    q: 'How can I increase my typing speed?',
    a: 'Learn touch typing with your fingers on the home row (ASDF JKL;), stop looking at the keyboard, focus on accuracy first and practise for 10–15 minutes every day. Speed comes naturally once accuracy is above 95%.',
  },
  {
    q: 'Is my typing data saved?',
    a: 'Your personal best is stored only in your own browser (local storage). Nothing you type is sent to any server.',
  },
]

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path="/"
        keywords="typing test, typing speed test, wpm test, typing speed, check typing speed, online typing test, free typing test, typing practice"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            alternateName: ['Typing Speed Pro', 'typingspeedpro'],
            url: SITE_URL + '/',
            author: { '@type': 'Person', name: 'Prateek' },
          },
          webAppJsonLd('Typing Speed Test', '/', DESC),
          faqJsonLd(faqs),
        ]}
      />

      <PageHeading
        title="Typing Speed Test"
        subtitle="Check your typing speed in words per minute (WPM) and accuracy. Start typing to begin — no sign-up needed."
      />

      <TypingTest id="home" />

      <Article>
        <section>
          <h2>Free online typing speed test</h2>
          <p>
            {SITE_NAME} is a clean, distraction-free <strong>typing speed test</strong> that measures how fast and how accurately
            you type. Choose a duration of 15 seconds, 30 seconds, 1 minute or 2 minutes, pick a difficulty level, and start
            typing. Your <strong>WPM</strong>, raw speed, accuracy and a speed graph appear the moment the timer ends.
          </p>
          <p>
            Want a specific format? Try the <Link to="/1-minute-typing-test">1 minute typing test</Link>, a longer{' '}
            <Link to="/5-minute-typing-test">5 minute typing test</Link> for real stamina, the{' '}
            <Link to="/hindi-typing-test">Hindi typing test</Link>, or exam practice for{' '}
            <Link to="/ssc-typing-test">SSC</Link> and <Link to="/cpct-typing-test">CPCT</Link>.
          </p>
        </section>

        <section>
          <h2>How the typing test works</h2>
          <ol>
            <li>Click on the text (or simply start typing) — the timer starts with your first key press.</li>
            <li>Type the highlighted word and press <strong>space</strong> to move to the next word.</li>
            <li>Mistyped letters turn red. Press backspace to fix them, even in the previous word.</li>
            <li>When time runs out you see your WPM, accuracy, raw WPM, character stats and personal best.</li>
            <li>Press <strong>Tab</strong> or <strong>Esc</strong> at any time to restart with a fresh passage.</li>
          </ol>
        </section>

        <section>
          <h2>Average typing speed chart</h2>
          <table>
            <thead>
              <tr><th>WPM</th><th>Level</th><th>What it means</th></tr>
            </thead>
            <tbody>
              <tr><td>0 – 20</td><td>Beginner</td><td>Still hunting for keys; focus on finger placement.</td></tr>
              <tr><td>20 – 35</td><td>Average</td><td>Typical speed for casual computer users.</td></tr>
              <tr><td>35 – 50</td><td>Good</td><td>Enough for most office jobs and government typing exams.</td></tr>
              <tr><td>50 – 70</td><td>Fast</td><td>Professional level; great for data entry and writing.</td></tr>
              <tr><td>70+</td><td>Excellent</td><td>Top typists — competitive speed.</td></tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>Tips to improve your typing speed</h2>
          <ul>
            <li><strong>Use all ten fingers.</strong> Keep your fingers on the home row: A S D F for the left hand, J K L ; for the right.</li>
            <li><strong>Don't look at the keyboard.</strong> Trust your muscle memory — it feels slow at first but doubles your speed later.</li>
            <li><strong>Accuracy before speed.</strong> Aim for 95%+ accuracy; every mistake costs more time than typing slowly.</li>
            <li><strong>Practise daily.</strong> 10–15 minutes every day beats a 2-hour session once a week.</li>
            <li><strong>Sit correctly.</strong> Keep your back straight, wrists relaxed and the screen at eye level.</li>
            <li><strong>Have fun.</strong> Play the <Link to="/game">typing game</Link> to build speed without noticing.</li>
          </ul>
        </section>

        <FaqList faqs={faqs} />
        <RelatedTests current="/" />
      </Article>
    </div>
  )
}
