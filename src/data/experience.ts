export interface Experience {
  id: string
  organization: string
  title: string
  location: string
  dates: string
  image?: string
  imageAlt?: string
}

export const experiences: Experience[] = [
  {
    id: 'ibm-tse-coop',
    organization: 'IBM',
    title: 'Technical Sales Engineer Co-op Intern',
    location: 'Austin, TX',
    dates: '(Upcoming) February 2027 – May 2027',
    image: '/images/activities/ibm-image.jpg',
    imageAlt: 'IBM logo',
  },
]

export interface ActivityRole {
  id: string
  title: string
  dates: string
  points: string[]
  image?: string
  imageAlt?: string
}

export interface Activity {
  id: string
  organization: string
  roles: ActivityRole[]
}

export const activities: Activity[] = [
  {
    id: 'sec',
    organization: 'Student Engineers’ Council',
    roles: [
      {
        id: 'legislation-co-chair',
        title: 'Legislation Co-Chair',
        dates: 'April 2026 – Present',
        image: '/images/activities/legislation.jpg',
        imageAlt: 'SEC legislation team in front of the Engineering Student Survey presentation',
        points: [
          'Lead engineering-wide student surveys, analyze 4,200+ responses, and present data-driven insights to College of Engineering administration, representing student perspectives in institutional decision-making.',
          'Organized Engineering Town Hall, an open forum where students can directly engage with College of Engineering administration to discuss initiatives and concerns in order to improve the engineering student experience.',
        ],
      },
      {
        id: 'project-developer',
        title: 'Project Developer',
        dates: 'April 2026 – Present',
        image: '/images/activities/placeholder-pd.jpg',
        points: [
          'Develop, test, and debug code for SEC’s internal websites and database systems to support council operations.',
          'Designed and developed a new website for onboarding future project developers in React and Git.',
        ],
      },
      {
        id: 'career-fair-registration',
        title: 'Career Fair Registration Co-Coordinator',
        dates: 'Oct 2025 – Jan 2026',
        image: '/images/activities/s26-cf.jpg',
        imageAlt: 'SEC members at the Spring 2026 career fair registration desk',
        points: [
          'Managed 400+ company recruiter registrations and drove company engagement for the Spring 2026 Career Fair.',
          'Analyzed company registration data to finalize the employer roster, supporting a balanced recruiting experience for 24,500+ engineering students across 20+ majors.',
        ],
      },
      {
        id: 'alumni-relations',
        title: 'Alumni Relations Coordinator',
        dates: 'Oct 2025 – Oct 2026',
        image: '/images/activities/alumni-relations.JPG',
        imageAlt: 'SEC alumni speaker panel',
        points: [
          'Managed alumni outreach and event logistics for alumni speaker panels, fostering meaningful engagement between alumni and 110+ current SEC members.',
        ],
      },
      {
        id: 'career-fair-marketing',
        title: 'Career Fair Marketing Co-Coordinator',
        dates: 'April 2025 – Sept 2025',
        image: '/images/activities/f25-cf.JPG',
        imageAlt: 'SEC members gathered for the Fall 2025 Engineering Career Fair',
        points: [
          'Created marketing content to promote the Fall 2025 Engineering Career Fair that drove record engagement (51.4K reel views) across all engineering disciplines on social media.',
          'Developed skills in strategic marketing, visual communication, and event coordinator to support on-site operations at the fair with 10.8K+ students and 444 companies.',
        ],
      },
    ],
  },
]
