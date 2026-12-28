/** Central contact and meta copy */
export const site = {
  name: 'Shahid',
  email: 'teamworkwithshahid@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shahidsiddiquiios/',
  github: 'https://github.com/Siddiqui-Shahid',
  availability: '30-day notice period (negotiable)',
  hero: {
    headline: 'iOS & AI-native software engineer',
    tagline: 'Swift + Flutter',
    subheadline:
      '3.5+ years building and shipping consumer apps. Sole iOS engineer supporting BPme Australia, with work on fraud prevention and regional releases. Previously shipped iOS features at BookMyShow for 30+ lakh daily users and built NBA / WNBA apps.',
    photoAlt: 'Portrait of Shahid, iOS and Flutter engineer',
    stackCards: ['iOS · SwiftUI · UIKit', 'Flutter · Dart', 'MVVM · Clean Architecture'] as const,
    stats: [
      { value: '30L+', label: 'DAU on iOS' },
      { value: '99.95%', label: 'crash-free' },
      { value: '3.5+', label: 'years shipping' },
    ] as const,
    trustChips: [
      'BookMyShow',
      'District by Zomato',
      'NBA / WNBA',
      'FinTrack',
      'GymFlow',
    ] as const,
  },
  about:
    'I work as an AI Software Engineer – iOS and am the sole iOS engineer supporting BPme Australia. I deliver fraud-prevention payment flows, coordinate customer-support issues with core and international teams, and support regional releases and forced upgrades. I also built a full-stack traffic recording and API response-mocking platform used across BPme regions. Previously, I owned revenue-critical iOS features at BookMyShow, delivered the Free Parking billing feature at District by Zomato, and built NBA / WNBA fan apps at Raw Engineering. In personal Flutter projects, I built on-device AI features using Apple Foundation Models, Gemini Nano, and TensorFlow Lite.',
  nextProject: {
    title: 'Hiring an iOS or Flutter engineer?',
    subtext:
      'Production iOS at consumer scale, Flutter products, and App Store ownership from feature to release.',
    cta: 'Email me',
  },
  contact: {
    heading:
      'Open to iOS, Flutter, and mobile roles. Email me — I typically reply the same day.',
  },
  /** PDF under `public/` — rebuild from sibling repo `../resume` (see run.md there) */
  resume: {
    href: 'resume.pdf',
    label: 'Resume',
  },
} as const
