// Edit this file to update any content on the portfolio.

export const profile = {
  name: 'Arun Karthic R.K',
  displayName: 'ARUN KARTHIC R.K',
  role: 'Aspiring Data Analyst',
  tagline:
    'B.Tech Information Technology student turning raw data into clear, decision-ready insights.',
  photo: '/arun-karthic-portrait.jpg',
  email: 'arunkarthic02@gmail.com',
  github: 'https://github.com/arunkarthic02-ctrl',
  linkedin: 'https://www.linkedin.com/in/arun-karthic-4bbbb4356/',
}

export const about = [
  'I am a 3rd year B.Tech Information Technology student at J.J. College of Engineering and Technology with a strong interest in data analytics.',
  'I enjoy cleaning messy datasets, finding patterns, and presenting results through dashboards and visual stories that help people make better decisions. My internship at Cognifyz IT Solutions gave me hands-on experience in data visualization.',
]

export const highlights = [
  { label: 'CGPA', value: '8.22' },
  { label: 'Arrears', value: '0' },
  { label: 'Year', value: '3rd' },
]

export const skillGroups = [
  {
    title: 'Data Analysis',
    items: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel', 'Data Cleaning'],
  },
  {
    title: 'Visualization',
    items: ['Power BI', 'Matplotlib', 'Seaborn', 'Dashboards', 'Storytelling'],
  },
  {
    title: 'Tools & Platforms',
    items: ['Git & GitHub', 'Jupyter', 'VS Code', 'AWS Basics', 'Claude AI'],
  },
  {
    title: 'Fundamentals',
    items: ['Statistics', 'DBMS', 'Problem Solving', 'Communication'],
  },
]

export const projects = [
  {
    title: 'Sales Data Analysis',
    subtitle: 'Exploratory analysis of sales performance',
    description:
      'Analysed sales data to uncover revenue trends, top-performing products and regions, and seasonal patterns, presenting the findings through clear visualizations.',
    tags: ['Python', 'Pandas', 'Data Visualization', 'EDA'],
    github: 'https://github.com/arunkarthic02-ctrl/Sales-Data-Analysis',
  },
  {
    title: 'BloodConnect',
    subtitle: 'Blood Donation Network & Emergency Matching Platform',
    description:
      'An application-based blood matching service designed to connect blood donors with patients who need blood during emergencies.',
    tags: ['Web App', 'Matching Logic', 'Social Impact'],
    github:
      'https://github.com/arunkarthic02-ctrl/Blood-Donation-Network-Emergency-Matching-Platform',
  },
]

export const internship = {
  organization: 'Cognifyz IT Solutions',
  position: 'Data Visualization Intern',
  period: '19/08/2026 – 19/09/2026',
  points: [
    'Built visual reports and charts to communicate insights from real datasets.',
    'Practised data cleaning and preparation before visualization.',
    'Successfully completed the internship and received a completion certificate.',
  ],
  certificateId: 'cognifyz',
}

export const education = {
  degree: 'B.Tech Information Technology',
  college: 'J.J. College of Engineering and Technology',
  year: '3rd Year',
  cgpa: '8.22',
  arrears: '0',
  interest: 'Data Analytics',
}

export type Certificate = {
  id: string
  title: string
  organization: string
  // Place files in /public/certificates. PDF or image (jpg/png) both work.
  file: string
}

export const certificates: Certificate[] = [
  {
    id: 'cognifyz',
    title: 'Data Visualization Internship Completion Certificate',
    organization: 'Cognifyz IT Solutions',
    file: '/certificates/cognifyz-internship.jpg',
  },
  {
    id: 'claude-code',
    title: 'Claude Code in Action',
    organization: 'Anthropic',
    file: '/certificates/claude-code-in-action.pdf',
  },
  {
    id: 'claude-platform',
    title: 'Claude Platform 101',
    organization: 'Anthropic',
    file: '/certificates/claude-platform-101.pdf',
  },
  {
    id: 'python-fundamentals',
    title: 'Python Fundamentals',
    organization: 'Self-learning record · 2023',
    file: '/certificates/python-fundamentals.pdf',
  },
]

export const community = [
  {
    title: 'AWS Student Builder Group',
    description:
      'Active member of the AWS Student Builder Group, learning cloud fundamentals and collaborating with fellow student builders.',
  },
  {
    title: 'Hackathon Participation',
    description:
      'Participated in hackathons, working in teams under time pressure to design and present working solutions.',
  },
]

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]
