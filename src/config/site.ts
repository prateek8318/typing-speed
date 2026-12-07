export const SITE_URL = 'https://typing-speed-two-gamma.vercel.app'
export const SITE_NAME = 'TypingSpeedPro'

export interface NavPage {
  path: string
  label: string
  short: string
}

/** All typing-test landing pages — used for nav, footer and related links (internal linking). */
export const TEST_PAGES: NavPage[] = [
  { path: '/', label: 'Typing Speed Test', short: 'Typing Test' },
  { path: '/1-minute-typing-test', label: '1 Minute Typing Test', short: '1 Min' },
  { path: '/2-minute-typing-test', label: '2 Minute Typing Test', short: '2 Min' },
  { path: '/5-minute-typing-test', label: '5 Minute Typing Test', short: '5 Min' },
  { path: '/hindi-typing-test', label: 'Hindi Typing Test', short: 'Hindi' },
  { path: '/ssc-typing-test', label: 'SSC Typing Test', short: 'SSC' },
  { path: '/cpct-typing-test', label: 'CPCT Typing Test', short: 'CPCT' },
  { path: '/typing-test-for-kids', label: 'Typing Test for Kids', short: 'Kids' },
  { path: '/game', label: 'Typing Game', short: 'Game' },
]

export const absUrl = (path: string) => (path === '/' ? SITE_URL + '/' : SITE_URL + path)
