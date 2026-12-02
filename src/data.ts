export const profile = {
  name: 'Mohammed Kharroub',
  first: 'MOHAMMED',
  last: 'KHARROUB',
  roles: ['Front-End Developer', 'WordPress Specialist', 'React & Three.js Builder', 'WooCommerce Engineer'],
  location: 'Tangier, Morocco',
  email: 'mohammedkharroubpro@gmail.com',
  github: 'https://github.com/mohammed-kharroub',
  githubUser: 'mohammed-kharroub',
  linkedin: 'https://www.linkedin.com/in/mohammed-kharroub-79146224b',
  cv: './Mohammed-Kharroub-CV.docx',
  summary:
    'Front-end and WordPress developer building modern, responsive and performance-focused websites and web apps. I work with React, Next.js and Three.js, and I ship advanced WordPress solutions with Elementor and WooCommerce. My focus: clean UI, real usability, and real business results.',
}

export const stats = [
  { value: 5, suffix: '+', label: 'Years freelancing' },
  { value: 26, suffix: '', label: 'Public repos' },
  { value: 5, suffix: '', label: 'Certifications' },
  { value: 3, suffix: '', label: 'Languages spoken' },
]

export type Skill = { name: string; icon: string; color: string; group: 'Front-End' | 'WordPress' | 'Back-End' | 'Tools' | 'Mobile & More' }

export const skills: Skill[] = [
  { name: 'React', icon: 'react', color: '#61DAFB', group: 'Front-End' },
  { name: 'Next.js', icon: 'nextdotjs', color: '#ffffff', group: 'Front-End' },
  { name: 'TypeScript', icon: 'typescript', color: '#3178C6', group: 'Front-End' },
  { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E', group: 'Front-End' },
  { name: 'HTML5', icon: 'html5', color: '#E34F26', group: 'Front-End' },
  { name: 'CSS3', icon: 'css3', color: '#1572B6', group: 'Front-End' },
  { name: 'Tailwind', icon: 'tailwindcss', color: '#06B6D4', group: 'Front-End' },
  { name: 'Three.js', icon: 'threedotjs', color: '#ffffff', group: 'Front-End' },
  { name: 'Bootstrap', icon: 'bootstrap', color: '#7952B3', group: 'Front-End' },
  { name: 'Framer', icon: 'framer', color: '#0055FF', group: 'Front-End' },
  { name: 'WordPress', icon: 'wordpress', color: '#21759B', group: 'WordPress' },
  { name: 'WooCommerce', icon: 'woocommerce', color: '#96588A', group: 'WordPress' },
  { name: 'Elementor', icon: 'elementor', color: '#E2498A', group: 'WordPress' },
  { name: 'Node.js', icon: 'nodedotjs', color: '#5FA04E', group: 'Back-End' },
  { name: 'MySQL', icon: 'mysql', color: '#4479A1', group: 'Back-End' },
  { name: 'Python', icon: 'python', color: '#FFD43B', group: 'Back-End' },
  { name: 'Java', icon: 'openjdk', color: '#ED8B00', group: 'Back-End' },
  { name: 'Git', icon: 'git', color: '#F05032', group: 'Tools' },
  { name: 'GitHub', icon: 'github', color: '#ffffff', group: 'Tools' },
  { name: 'Vite', icon: 'vite', color: '#9468ff', group: 'Tools' },
  { name: 'Figma', icon: 'figma', color: '#F24E1E', group: 'Tools' },
  { name: 'Flutter', icon: 'flutter', color: '#02569B', group: 'Mobile & More' },
  { name: 'Dart', icon: 'dart', color: '#0175C2', group: 'Mobile & More' },
]

export const capabilities = [
  { title: 'Front-End Engineering', text: 'React / Next.js interfaces, component systems, dashboards and SSR storefronts.', pct: 92 },
  { title: 'WordPress & WooCommerce', text: 'Custom themes, Elementor builds, product catalogs and payment gateways.', pct: 95 },
  { title: '3D & Motion', text: 'Three.js scenes, scroll storytelling, micro-interactions that feel alive.', pct: 80 },
  { title: 'Performance & SEO', text: 'Speed optimisation, mobile responsiveness and solid SEO foundations.', pct: 86 },
]

export const experience = [
  {
    role: 'Freelance Web Developer',
    company: 'Self-Employed',
    period: 'Feb 2021 — Present',
    place: 'Tangier, Morocco',
    points: [
      'Built custom, responsive WordPress websites, themes and landing pages with Elementor, modern JavaScript and HTML5/CSS3.',
      'Shipped WooCommerce stores with product catalogs, carts and payment gateway integrations.',
      'Optimised site speed, mobile responsiveness and SEO structure to lift usability and search performance.',
      'Owned the full lifecycle: requirements, build, production deployment and post-launch maintenance.',
    ],
    tags: ['WordPress', 'Elementor', 'WooCommerce', 'JavaScript', 'SEO'],
  },
  {
    role: 'Web Developer Intern',
    company: 'MONEY GENOM',
    period: 'May 2025 — Oct 2025',
    place: 'Tangier, Morocco',
    points: [
      'Developed and maintained commercial web properties in the Production & Development department.',
      'Customised WordPress builds with Elementor, plugins and custom styling to exact client specs.',
      'Collaborated on front-end tasks to sharpen UI/UX and cross-device responsiveness.',
      'Assisted with deployments, maintenance schedules and website asset management.',
    ],
    tags: ['WordPress', 'Elementor', 'UI/UX', 'Teamwork'],
  },
]

export type Project = {
  id: string
  title: string
  kind: string
  description: string
  stack: string[]
  repo: string
  featured?: boolean
  hue: number
  glyph: 'lms' | 'shop' | 'cube' | 'car' | 'home' | 'wash' | 'skip' | 'grab' | 'game' | 'bot'
}

const gh = (r: string) => `https://github.com/mohammed-kharroub/${r}`

export const projects: Project[] = [
  {
    id: 'eskills',
    title: 'E-Skills Academy',
    kind: 'LMS Platform · Capstone (PFE)',
    description:
      'A full e-learning platform for training institutions and companies, built in a 3-month cycle. Modular, responsive dashboards for students and admins.',
    stack: ['React', 'Node.js', 'Bootstrap'],
    repo: gh('E-SKILLS-AKADMY'),
    featured: true,
    hue: 190,
    glyph: 'lms',
  },
  {
    id: 'shop',
    title: 'E-Commerce Platform',
    kind: 'Full-Stack Storefront · SSR',
    description:
      'A Next.js storefront with server-side rendering for speed, React state management and a relational MySQL model for catalog, inventory and orders.',
    stack: ['Next.js', 'React', 'MySQL'],
    repo: 'https://github.com/mohammed-kharroub?tab=repositories',
    featured: true,
    hue: 275,
    glyph: 'shop',
  },
  {
    id: 'cv3d',
    title: '3D Interactive Portfolio',
    kind: 'WebGL Experience',
    description:
      'An interactive 3D web experience rendering models with Three.js, laid out with Tailwind and Next.js, with optimised asset loading for smooth mobile rendering.',
    stack: ['Three.js', 'React', 'Next.js', 'Tailwind'],
    repo: gh('cv3d'),
    featured: true,
    hue: 320,
    glyph: 'cube',
  },
  {
    id: 'car',
    title: 'Tangier Car Rental',
    kind: 'Business Website',
    description: 'A rental website for a Tangier car-hire business: fleet showcase, booking flow and mobile-first layout.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    repo: gh('Tangier-Car-Rental-Site'),
    hue: 30,
    glyph: 'car',
  },
  {
    id: 'airbnb',
    title: 'Tangier Airbnb Concierge',
    kind: 'Hospitality Website',
    description: 'A concierge site for short-stay hosts in Tangier, presenting services, properties and an easy contact funnel.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    repo: gh('Tangier-Airbnb-Concierge-Site'),
    hue: 345,
    glyph: 'home',
  },
  {
    id: 'laundry',
    title: 'Laundry Management System',
    kind: 'Business Web App',
    description: 'A management app for a laundry business: orders, customers and status tracking in a clean dashboard.',
    stack: ['React', 'TypeScript'],
    repo: gh('Laundry-Management-System'),
    hue: 160,
    glyph: 'wash',
  },
  {
    id: 'skip',
    title: 'SkipIntro for Stremio',
    kind: 'Open-Source Plugin',
    description: 'A Stremio Enhanced plugin that skips intros, recaps and outros/credits in series and anime.',
    stack: ['JavaScript'],
    repo: gh('SkipIntro-for-Stremio-Enhanced'),
    hue: 250,
    glyph: 'skip',
  },
  {
    id: 'mediagrab',
    title: 'MediaGrab',
    kind: 'Python Tool',
    description: 'A Python utility for grabbing and organising media, built for speed and simplicity.',
    stack: ['Python'],
    repo: gh('MediaGrab'),
    hue: 55,
    glyph: 'grab',
  },
  {
    id: 'gaming',
    title: 'Gaming Website',
    kind: 'Landing Experience',
    description: 'A bold, animated gaming landing site with immersive visuals and smooth interactions.',
    stack: ['JavaScript', 'React'],
    repo: gh('gaming-websit'),
    hue: 0,
    glyph: 'game',
  },
  {
    id: 'robo',
    title: 'RoboFriends',
    kind: 'React App',
    description: 'A React app with live search filtering over a robot directory, practising state and component patterns.',
    stack: ['React', 'JavaScript'],
    repo: gh('robofrinds'),
    hue: 210,
    glyph: 'bot',
  },
]

export const education = [
  {
    title: 'Licence Professionnelle — Web & Mobile Application Development',
    school: 'ENSIT Tangier / Université Polytechnique Hauts-de-France (UPHF)',
    year: '2024 / 2025',
    note: 'Mention Bien',
  },
  {
    title: 'Diplôme de Technicien Spécialisé — Software Development',
    school: "Institut Hermès d'Informatique de Gestion, Tangier",
    year: '2020',
    note: 'Promotion 2019/2020',
  },
  {
    title: 'Baccalauréat — Life & Earth Sciences (SVT)',
    school: 'Lycée Federico García Lorca, Tangier',
    year: '2018',
    note: '',
  },
]

export const certifications = [
  { title: 'Programming with JavaScript', org: 'Meta · Coursera', date: 'Nov 2025' },
  { title: 'Introduction to Front-End Development', org: 'Meta · Coursera', date: 'Sep 2025' },
  { title: 'The Complete Web Developer in 2025', org: 'Zero To Mastery', date: 'Nov 2024' },
  { title: 'Java Programming Bootcamp', org: 'Zero To Mastery', date: 'Oct 2024' },
  { title: "Dart & Flutter: The Complete Developer's Guide", org: 'Zero To Mastery', date: 'Jun 2024' },
]

export const languages = [
  { name: 'Arabic', level: 'Native', pct: 100 },
  { name: 'French', level: 'Intermediate', pct: 62 },
  { name: 'English', level: 'Intermediate', pct: 62 },
]
