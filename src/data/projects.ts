export type ProjectGroup = 'personal' | 'hackathon'

export interface Project {
  id: string
  title: string
  group: ProjectGroup
  category: string
  year: string
  description: string
  tags: string[]
  image?: string
  github?: string
  live?: string
  devpost?: string
}

export const projects: Project[] = [
  {
    id: 'fileguard',
    title: 'Fileguard',
    group: 'personal',
    category: 'Cybersecurity / Full-Stack Web App',
    year: '2026',
    description:
      'A lightweight, stateless Python tool that safely analyzes untrusted files using static heuristics to identify potential malware or phishing indicators and produces an explainable 0–100 threat score without executing the files.',
    tags: ['Python', 'Flask', 'JavaScript', 'SQLite'],
    image: '/images/projects/fileguard-project.png',
    github: 'https://github.com/kaorishio15/fileguard.git',
    live: 'https://fileguard-three.vercel.app/',
  },
  {
    id: 'tradescope',
    title: 'TradeScope',
    group: 'personal',
    category: 'Data / Finance',
    year: '2026',
    description:
      'A market-data dashboard that pulls live equity prices and overlays technical indicators, built to explore how far a lightweight charting stack can go without a heavyweight framework.',
    tags: ['Python', 'React', 'REST API'],
    image: '/images/projects/tradescope-project.png',
    github: 'https://github.com/kaorishioyama/tradescope',
    live: 'https://tradescope-rho.vercel.app/',
  },
  {
    id: 'algovisualizer',
    title: 'AlgoVisualizer',
    group: 'personal',
    category: 'Developer Tool',
    year: '2026',
    description:
      'An interactive algorithm visualizer that steps through sorting and pathfinding algorithms frame by frame, with adjustable speed and array size to build intuition for how each one actually behaves.',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    image: '/images/projects/algovisualizer-image.png',
    github: 'https://github.com/kaorishio15/algovisualizer',
    live: 'https://algovisualizer-rust.vercel.app/',
  },
  {
    id: 'blog',
    title: 'Technical Blog',
    group: 'personal',
    category: 'Learning',
    year: '2026',
    description:
      'Developed a personal technical blog to document ongoing learning in programming and cybersecurity, featuring an automated content system and reusable client-side architecture for dynamically discovering, rendering, and organizing blog posts.',
    tags: ['React', 'TypeScript', 'MDX'],
    image: '/images/projects/technical-blog-thumbnail.png',
    github: 'https://github.com/kaorishio15/technical-blog',
    live: 'https://technical-blog-nu.vercel.app/',
  },
  {
    id: 'wingspan',
    title: 'Wingspan',
    group: 'hackathon',
    category: '[Hackathon] HackTAMU 2026 · Winner: AggieX Startup',
    year: '2026',
    description:
      'A flight-delay predictor for student travelers that combines historical carrier data with live weather feeds to flag high-risk connections before check-in.',
    tags: ['Python', 'Flask', 'React', 'Weather API'],
    image: '/images/projects/wingspan.png',
    github: 'https://github.com/smkilaru213/Build4Good',
    live: 'https://finch-website.vercel.app/',
    devpost: 'https://devpost.com/software/wingspan',
  },
  {
    id: 'how-de-gree',
    title: 'How-De-gree',
    group: 'hackathon',
    category: '[Hackathon] TAMUhack 2025',
    year: '2025',
    description:
      'A degree-plan simulator that lets students test "what if" course sequences against Texas A&M requirements and immediately see the effect on graduation timeline.',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL'],
    image: '/images/projects/howdegree-project.png',
    github: 'https://github.com/reagan-beep/Degreeplanner',
    devpost: 'https://devpost.com/software/how-de-gree',
  },
  {
    id: 'seatflex',
    title: 'SeatFlex',
    group: 'hackathon',
    category: '[Hackathon] HowdyHack 2025 · Best Beginner Software Hack',
    year: '2025',
    description:
      'A dynamic seating-chart tool for large lecture halls that balances group requests with accessibility needs, generating a conflict-free layout in seconds.',
    tags: ['JavaScript', 'Node.js', 'Express'],
    image: '/images/projects/seatflex-project.png',
    github: 'https://github.com/rishabh-classicBrew/seatflakes',
    devpost: 'https://devpost.com/software/seatflex',
  },
]
