import { Link } from 'react-router-dom'
import Seo, { faqJsonLd, webAppJsonLd } from '../components/Seo'
import TypingTest from '../components/TypingTest'
import { Article, FaqList, RelatedTests, PageHeading, type Faq } from '../components/Content'

const PATH = '/typing-test-for-kids'
const TITLE = 'Typing Test for Kids – Fun & Easy Typing Practice for Students | TypingSpeedPro'
const DESC =
  'Free typing test for kids and school students. Short, simple sentences in 30 second and 1 minute tests help children learn keyboard skills and improve typing speed.'

const faqs: Faq[] = [
  { q: 'What is a good typing speed for kids?', a: 'A rough guide is about 5 WPM per school grade/class — so a 4th grader might type around 20 WPM and a 6th grader around 30 WPM. Accuracy matters more than speed for young learners.' },
  { q: 'At what age should kids learn typing?', a: 'Most children can start learning touch typing around age 7–8, when their hands are big enough to reach the home row keys comfortably.' },
  { q: 'Is this typing test safe for kids?', a: 'Yes. There are no ads in the test, no sign-up and no chat. Nothing typed is sent to any server.' },
]

export default function TypingTestForKids() {
  return (
    <div className="flex flex-col items-center w-full fade-in">
      <Seo
        title={TITLE}
        description={DESC}
        path={PATH}
        breadcrumb="Typing Test for Kids"
        keywords="typing test for kids, typing practice for kids, typing test for students, kids typing speed test, easy typing test"
        jsonLd={[webAppJsonLd('Typing Test for Kids', PATH, DESC), faqJsonLd(faqs)]}
      />
      <PageHeading title="Typing Test for Kids" subtitle="Short, simple sentences for children and beginners. Start typing to begin!" />
      <TypingTest id="kids" timeOptions={[30, 60]} defaultTime={60} defaultDifficulty="easy" showDifficulty={false} />

      <Article>
        <section>
          <h2>A fun typing test for children</h2>
          <p>
            This <strong>typing test for kids</strong> uses short, friendly sentences about pets, school, the beach and the
            garden — words children already know. It is perfect for students learning to type at school or at home.
          </p>
          <p>
            After each test kids see their speed, accuracy and a <strong>personal best</strong> to beat next time, which keeps
            practice motivating.
          </p>
        </section>
        <section>
          <h2>Typing tips for kids</h2>
          <ul>
            <li>Sit up straight and keep your feet flat on the floor.</li>
            <li>Put your fingers on the home row: <strong>A S D F</strong> and <strong>J K L ;</strong>. Feel the little bumps on F and J!</li>
            <li>Try not to look at the keys — look at the screen.</li>
            <li>Go slowly and get the letters right. Speed will come by itself.</li>
            <li>Practise for 10 minutes a day, then play the <Link to="/game">typing game</Link> as a reward.</li>
          </ul>
        </section>
        <FaqList faqs={faqs} />
        <RelatedTests current={PATH} />
      </Article>
    </div>
  )
}
