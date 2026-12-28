export type Role = {
  company: string
  title: string
  period: string
  location: string
  highlights: string[]
}

/** Reverse chronological. */
export const experience: Role[] = [
  {
    company: 'Microgreen Technologies · Client: bp',
    title: 'AI Software Engineer – iOS',
    period: 'Sep 2026 – Present',
    location: 'BPme Australia (client region)',
    highlights: [
      'Sole iOS engineer supporting BPme Australia, coordinating customer-support issues with the core platform and regional engineering teams.',
      'Delivered fraud-prevention controls for Pay for Fuel, including Max Fill, payment-method-first ordering, and server-driven limits and validation.',
      'Supported the mass forced-upgrade go-live for updated terms and permissions, plus Australian release backports and branch synchronisation.',
      'Independently built a full-stack traffic recording and API response-mocking platform used by BPme teams in the US, Europe, South Africa, and Australia.',
    ],
  },
  {
    company: 'District by Zomato',
    title: 'Software Development Engineer',
    period: 'Jan 2026 – April 2026',
    location: 'Gurugram',
    highlights: [
      'Delivered the Free Parking feature for billing adjustments and resolved production issues on call.',
      'Used Claude and GitHub Copilot to support MVVM and Clean Architecture migrations, code review, XCTest and XCUITest generation, and debugging with structured logs.',
    ],
  },
  {
    company: 'BookMyShow',
    title: 'Software Development Engineer – 1',
    period: 'Oct 2024 – Jan 2026',
    location: 'Mumbai',
    highlights: [
      'Maintained 30+ lakh DAU app at 99.95%+ crash-free sessions; IMOC for P0/P1 incidents during peak events.',
      'Owned highest-revenue Ads Module: HeroWidget lifecycle, POP + Generics pipeline; migrated Alamofire to URLSession with SSL pinning.',
      'Shipped LE Bottom Sheet and backend-driven header/search; Firebase Performance traces at p50/p90.',
      'Eliminated concurrent-access crashes with GCD synchronised dictionaries and read-write lock patterns.',
    ],
  },
  {
    company: 'Raw Engineering',
    title: 'Associate Software Engineer (Flutter + iOS)',
    period: 'Jan 2023 – Oct 2024',
    location: 'Mumbai',
    highlights: [
      'Built NBA/WNBA iOS apps (Memphis Grizzlies, Miami Heat, Las Vegas Aces, Chicago Sky); shipped reusable Stories SDK adopted portfolio-wide.',
      'SwiftUI+UIKit interoperability, deep links, Mixpanel/Airship; led Xcode 15 migration with zero-regression QA checklist.',
      'Used Flutter for cross-platform delivery where the product needed it; MVVM, GCD, Combine, and Instruments-driven performance tuning.',
      'Integrated live audio streaming for Las Vegas Aces and managed the live in-arena scoreboard for Miami Heat.',
    ],
  },
]
