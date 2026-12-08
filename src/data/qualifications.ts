export interface SkillCategory {
  category: string
  skills: string[]
}

export interface Certificate {
  title: string
  issuer: string
  date: string
  status?: string
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: [
      'Python',
      'Java',
      'C++',
      'C#',
      'JavaScript',
      'TypeScript',
      'SQL',
      'Bash',
      'HTML/CSS',
      'Haskell',
    ],
  },
  {
    category: 'Software Engineering & Development',
    skills: [
      'Git/GitHub',
      'React',
      'Node.js',
      'Express',
      'Flask',
      'FastAPI',
      'REST APIs',
      'Electron',
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
      'Unit Testing',
    ],
  },
  {
    category: 'Cybersecurity',
    skills: [
      'NIST CSF',
      'OWASP Top 10',
      'Threat Detection',
      'Vulnerability Analysis',
      'Network Security',
      'Security Controls',
      'Risk Management Framework',
      'Static Malware Analysis',
      'CI/CD Security',
    ],
  },
  {
    category: 'Cloud, Infrastructure & Databases',
    skills: [
      'GitHub Actions',
      'Linux',
      'Microsoft Azure',
      'PostgreSQL',
      'Docker',
      'MongoDB',
      'JDBC',
      'AWS',
      'Cloud Fundamentals',
    ],
  },
  {
    category: 'Data Analytics & Artificial Intelligence',
    skills: [
      'Python (Pandas, NumPy)',
      'Data Analysis',
      'Data Cleaning',
      'Statistical Analysis',
      'Data Visualization',
      'Machine Learning Fundamentals',
      'AI Technologies',
    ],
  },
  {
    category: 'Tools & Methodologies',
    skills: [
      'Visual Studio Code',
      'Microsoft Word, Excel, Powerpoint',
      'Jira',
      'Agile/Scrum',
      'Sprint Planning',
      'User Story Development',
      'Wireshark',
      'Splunk',
      'Maven',
    ],
  },
]

export interface Certificate {
  title: string
  issuer: string
  date: string
  status?: string
  credentialUrl?: string // Can be a local path like "/certificates/az900.pdf" or an external URL
}

export const certificates: Certificate[] = [
  {
    title: 'AZ-900 | Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'January 2025',
    credentialUrl: 'https://learn.microsoft.com/en-us/users/kaorishioyama-2187/credentials/3a6e9c6a91dd122c?ref=https%3A%2F%2Fwww.linkedin.com%2F',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google',
    date: 'January 2025',
    credentialUrl: 'https://coursera.org/share/15d2c3ca4bf21f2577842167f80c3f20', // or Coursera verification link
  },
  {
    title: 'CompTIA Security+ Certification',
    issuer: 'CompTIA',
    date: '',
    status: 'In Progress',
  },
   {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    date: '',
    status: 'In Progress',
  },
]