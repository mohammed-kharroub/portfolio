export const profile = {
  name: 'Mohammed Kharroub',
  first: 'MOHAMMED',
  last: 'KHARROUB',
  roles: ['Web Developer', 'Digital Designer', 'WordPress & E-commerce', 'UI & Graphic Designer', 'Video Editor'],
  location: 'Tangier, Morocco',
  email: 'mohammedkharroubpro@gmail.com',
  github: 'https://github.com/mohammed-kharroub',
  githubUser: 'mohammed-kharroub',
  linkedin: 'https://www.linkedin.com/in/mohammed-kharroub-79146224b',
  cv: './Mohammed-Kharroub-CV.pdf',
  summary:
    'Versatile web developer and digital designer with 4+ years of freelance experience delivering websites, online stores, web and mobile apps, brand identities and video content for local and international clients. I combine development (React, Next.js, WordPress, Node.js, Python) with graphic design (Adobe Creative Cloud, Figma, Canva), video editing (Premiere Pro, DaVinci Resolve) and AI tools.',
}

const WHATSAPP_NUMBER = '212772997713'
const WHATSAPP_MESSAGE = 'Salam Mohammed, je suis intéressé par vos services'
export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const services = [
  {
    id: 'web',
    title: 'Web development',
    text: 'Fast, responsive websites and online stores, from a landing page to a full web app.',
    items: ['WordPress & Elementor', 'WooCommerce stores', 'React / Next.js apps'],
    accent: '#22e8ff',
  },
  {
    id: 'design',
    title: 'Logo & graphic design',
    text: 'A clear visual identity and content that looks good in every feed.',
    items: ['Logos & branding', 'Social media posts', 'Marketing visuals'],
    accent: '#a855ff',
  },
  {
    id: 'video',
    title: 'Video editing',
    text: 'Short, punchy edits that keep people watching, made for each platform.',
    items: ['Instagram Reels', 'TikTok videos', 'Promo videos'],
    accent: '#ff5fa2',
  },
  {
    id: 'pc',
    title: 'PC repair & setup',
    text: 'Get your computer fast and reliable again, at home or for your business.',
    items: ['Windows installation', 'Hardware upgrades', 'Maintenance & cleaning'],
    accent: '#ffc65c',
  },
] as const

export const stats = [
  { value: 4, suffix: '+', label: 'Years freelancing' },
  { value: 27, suffix: '', label: 'Public repos' },
  { value: 9, suffix: '', label: 'Certifications' },
  { value: 4, suffix: '', label: 'Languages spoken' },
]

export type Skill = {
  name: string
  icon: string
  color: string
  group: 'Front-End' | 'WordPress' | 'Back-End' | 'Mobile & More' | 'Design & Video' | 'Tools'
}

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
  { name: 'WordPress', icon: 'wordpress', color: '#21759B', group: 'WordPress' },
  { name: 'WooCommerce', icon: 'woocommerce', color: '#96588A', group: 'WordPress' },
  { name: 'Elementor', icon: 'elementor', color: '#E2498A', group: 'WordPress' },
  { name: 'Node.js', icon: 'nodedotjs', color: '#5FA04E', group: 'Back-End' },
  { name: 'Python', icon: 'python', color: '#FFD43B', group: 'Back-End' },
  { name: 'Django', icon: 'django', color: '#44B78B', group: 'Back-End' },
  { name: 'Java', icon: 'openjdk', color: '#ED8B00', group: 'Back-End' },
  { name: 'MySQL', icon: 'mysql', color: '#4479A1', group: 'Back-End' },
  { name: 'Firebase', icon: 'firebase', color: '#FFCA28', group: 'Back-End' },
  { name: 'Flutter', icon: 'flutter', color: '#02569B', group: 'Mobile & More' },
  { name: 'Dart', icon: 'dart', color: '#0175C2', group: 'Mobile & More' },
  { name: 'React Native', icon: 'react', color: '#61DAFB', group: 'Mobile & More' },
  { name: 'Photoshop', icon: 'adobephotoshop', color: '#31A8FF', group: 'Design & Video' },
  { name: 'Illustrator', icon: 'adobeillustrator', color: '#FF9A00', group: 'Design & Video' },
  { name: 'Figma', icon: 'figma', color: '#F24E1E', group: 'Design & Video' },
  { name: 'Canva', icon: 'canva', color: '#00C4CC', group: 'Design & Video' },
  { name: 'Premiere Pro', icon: 'adobepremierepro', color: '#9999FF', group: 'Design & Video' },
  { name: 'DaVinci Resolve', icon: 'davinciresolve', color: '#ffffff', group: 'Design & Video' },
  { name: 'Git', icon: 'git', color: '#F05032', group: 'Tools' },
  { name: 'GitHub', icon: 'github', color: '#ffffff', group: 'Tools' },
  { name: 'Vite', icon: 'vite', color: '#9468ff', group: 'Tools' },
]

export const capabilities = [
  { title: 'Web Development', text: 'React / Next.js interfaces, web apps and dashboards, from idea to launch.', pct: 92 },
  { title: 'WordPress & E-commerce', text: 'Custom themes, Elementor builds, WooCommerce stores and payment gateways.', pct: 95 },
  { title: 'UI & Graphic Design', text: 'Logos, brand identities and social visuals in Photoshop, Illustrator, Figma and Canva.', pct: 85 },
  { title: 'Video Editing', text: 'Promotional and social media videos in Premiere Pro and DaVinci Resolve.', pct: 80 },
  { title: 'Performance & SEO', text: 'Speed optimisation, mobile usability and on-page SEO.', pct: 86 },
]

export const experience = [
  {
    role: 'Freelance Web Developer & Digital Designer',
    company: 'Self-Employed',
    period: 'Feb 2021 — Present',
    place: 'Tangier · local & international clients',
    points: [
      'Develop custom WordPress websites, themes and landing pages with Elementor, HTML5, CSS3 and JavaScript.',
      'Build WooCommerce online stores with product catalogs, shopping carts and payment gateway integration.',
      'Develop web applications and interfaces with React and Next.js.',
      'Design logos, brand identities, social media visuals and marketing material with Adobe Creative Cloud, Figma, Canva and AI tools.',
      'Edit promotional and social media videos with Premiere Pro and DaVinci Resolve.',
      'Manage projects end to end: requirements, design, development, delivery and maintenance.',
    ],
    tags: ['WordPress', 'WooCommerce', 'React', 'Next.js', 'Design', 'Video'],
  },
  {
    role: 'Front-End Workshop Instructor & Member',
    company: 'Growing Together Club',
    period: '2024 — Present',
    place: 'Hassnouna Youth House, Tangier · volunteer',
    points: [
      'Created and taught my own front-end web development workshop (2025) for 15 young women, covering HTML, CSS and JavaScript.',
      'Guided each participant in building a web page to present their own project.',
      'Received a certificate of participation recognising leadership, consistent engagement and teamwork.',
    ],
    tags: ['Teaching', 'HTML', 'CSS', 'JavaScript', 'Leadership'],
  },
  {
    role: 'Web Developer & Designer Intern',
    company: 'MONEY GENOM',
    period: 'May 2025 — Oct 2025',
    place: 'Tangier · startup, Production / Development',
    points: [
      'Built, customised and maintained client websites with WordPress, Elementor, themes and plugins.',
      'Designed logos and visual content for clients with Adobe Creative Cloud, Figma, Canva and AI tools.',
      'Edited videos for clients with Adobe Premiere Pro.',
      'Improved UI/UX and cross-device responsiveness; assisted with deployment and maintenance.',
    ],
    tags: ['WordPress', 'Elementor', 'Design', 'Premiere Pro'],
  },
  {
    role: 'Email Marketing Intern',
    company: 'Company in Tangier',
    period: '2024 · 3 months',
    place: 'Tangier, Morocco',
    points: ["Supported the company's email marketing (emailing) campaigns."],
    tags: ['Email marketing'],
  },
  {
    role: 'Physiotherapy Clinical Intern',
    company: 'Public Hospitals',
    period: '2022 — 2024 · 6 months',
    place: 'Tangier · during physiotherapy studies at IPSIK',
    points: ['Completed a 6-month clinical internship across public hospitals in Tangier, working with patients and medical teams.'],
    tags: ['Healthcare', 'Teamwork'],
  },
  {
    role: 'Computer Technician Intern',
    company: 'Panier Media',
    period: '2019 · 3 months',
    place: 'Tangier · computer store',
    points: ['Diagnosed and repaired desktop PCs and laptops for customers.', 'Assembled and built custom PCs.'],
    tags: ['Hardware', 'Repair'],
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
  /** Cover image in public/projects/ (real screenshot of the project) */
  image?: string
  hue: number
  glyph: 'lms' | 'shop' | 'cube' | 'car' | 'home' | 'wash' | 'skip' | 'grab' | 'game' | 'bot'
}

const gh = (r: string) => `https://github.com/mohammed-kharroub/${r}`
const img = (n: string) => `./projects/${n}.jpg`

export const projects: Project[] = [
  {
    id: 'eskills',
    title: 'E-Skills Academy',
    kind: 'LMS Platform · Final-year project (PFE)',
    description:
      'A full e-learning platform for training institutions and companies, delivered in a 3-month cycle: courses, user profiles, assessments and progress tracking, with dashboards for students and administrators.',
    stack: ['React', 'Spring Boot', 'MySQL', 'Bootstrap'],
    repo: gh('E-SKILLS-AKADMY'),
    featured: true,
    image: img('eskills'),
    hue: 190,
    glyph: 'lms',
  },
  {
    id: 'airbnb',
    title: 'Tangier Concierge',
    kind: 'Property management website',
    description:
      'A trilingual (English, French, Arabic) website for an Airbnb concierge service in Tangier: services, process, about and contact, with a WhatsApp shortcut for hosts.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    repo: gh('Tangier-Airbnb-Concierge-Site'),
    featured: true,
    image: img('airbnb'),
    hue: 40,
    glyph: 'home',
  },
  {
    id: 'mediagrab',
    title: 'MediaGrab',
    kind: 'Desktop app · Python',
    description:
      'A desktop app to download videos and MP3s from YouTube, Instagram, TikTok, Facebook, X and 1000+ sites: every resolution up to 8K, a live download panel and several downloads at once.',
    stack: ['Python', 'yt-dlp', 'FFmpeg'],
    repo: gh('MediaGrab'),
    featured: true,
    image: img('mediagrab'),
    hue: 350,
    glyph: 'grab',
  },
  {
    id: 'laundry',
    title: 'Laundry Management System',
    kind: 'Business web app',
    description: 'A dashboard for a laundry in Tangier: new orders, clients, clothing categories, order status and daily and monthly revenue.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    repo: gh('Laundry-Management-System'),
    image: img('laundry'),
    hue: 220,
    glyph: 'wash',
  },
  {
    id: 'cv3d',
    title: '3D Interactive Portfolio',
    kind: 'WebGL experience',
    description: 'An interactive 3D portfolio with a hacker-room desk scene, floating models and an animated developer, built with Three.js.',
    stack: ['Three.js', 'React', 'Tailwind', 'Vite'],
    repo: gh('cv3d'),
    image: img('cv3d'),
    hue: 140,
    glyph: 'cube',
  },
  {
    id: 'skip',
    title: 'SkipIntro for Stremio',
    kind: 'Open-source plugin',
    description: 'A Stremio Enhanced plugin that skips intros, recaps and credits in series and anime, automatically or with a Skip button.',
    stack: ['JavaScript'],
    repo: gh('SkipIntro-for-Stremio-Enhanced'),
    image: img('skipintro'),
    hue: 250,
    glyph: 'skip',
  },
  {
    id: 'xora',
    title: 'XORA',
    kind: 'Product landing page',
    description: 'A landing page for an AI video editor, with features, pricing, FAQ and download sections.',
    stack: ['React', 'Tailwind', 'Vite'],
    repo: gh('xora'),
    image: img('xora'),
    hue: 225,
    glyph: 'game',
  },
  {
    id: 'gaming',
    title: 'Gaming Website',
    kind: 'Landing experience',
    description: 'A bold, animated gaming landing site with full-screen visuals and smooth scroll interactions.',
    stack: ['React', 'Tailwind', 'Vite'],
    repo: gh('gaming-websit'),
    image: img('gaming'),
    hue: 70,
    glyph: 'game',
  },
  {
    id: 'growing',
    title: 'Growing Together Club',
    kind: 'Association website',
    description: 'A multi-page website for the Growing Together Club in Tangier: impact, partners, instructors, FAQ and contact.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: gh('growing-together-website'),
    image: img('growing'),
    hue: 270,
    glyph: 'lms',
  },
  {
    id: 'robo',
    title: 'RoboFriends',
    kind: 'React app',
    description: 'A React app with live search over a directory of robots, built to practise state and components.',
    stack: ['React', 'JavaScript'],
    repo: gh('robofrinds'),
    image: img('robo'),
    hue: 175,
    glyph: 'bot',
  },
  {
    id: 'shop',
    title: 'E-Commerce Platform',
    kind: 'Full-stack storefront',
    description: 'A Next.js storefront with server-side rendering, React state for the cart and a MySQL model for catalog, inventory and orders.',
    stack: ['Next.js', 'React', 'MySQL'],
    repo: 'https://github.com/mohammed-kharroub?tab=repositories',
    hue: 275,
    glyph: 'shop',
  },
  {
    id: 'car',
    title: 'Tangier Car Rental',
    kind: 'Business website',
    description: 'A website for a car hire business in Tangier.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    repo: gh('Tangier-Car-Rental-Site'),
    hue: 30,
    glyph: 'car',
  },
]

export const education = [
  {
    title: 'Master Professionnel — Computer Systems Engineering',
    school: 'École des Nouvelles Sciences et Ingénierie (ENSIT), Tangier',
    year: '2026 — Present',
    note: 'In progress',
  },
  {
    title: 'Double degree: Licence Professionnelle, Web & Mobile Application Development',
    school: 'ENSIT Tangier (Morocco) and Université Polytechnique Hauts-de-France (UPHF), Valenciennes (France)',
    year: '2023 — 2025',
    note: 'Morocco & France',
  },
  {
    title: 'Physiotherapy (Kinésithérapie) — first year completed',
    school: 'IPSIK, Tangier',
    year: '2022 — 2024',
    note: '',
  },
  {
    title: 'Economics — university studies',
    school: 'Université Abdelmalek Essaâdi, Tangier',
    year: '2018 — 2022',
    note: '',
  },
  {
    title: 'Diplôme de Technicien Spécialisé — Software Development',
    school: "Institut Hermès d'Informatique de Gestion, Tangier",
    year: '2018 — 2020',
    note: '',
  },
  {
    title: 'Baccalaureate — Life and Earth Sciences (SVT)',
    school: 'Lycée Federico García Lorca, Tangier',
    year: '2018',
    note: '',
  },
]

export const certifications = [
  { title: 'Programming with JavaScript', org: 'Meta · Coursera', date: 'Nov 2025' },
  { title: 'Introduction to Front-End Development', org: 'Meta · Coursera', date: 'Sep 2025' },
  { title: 'Adobe Premiere Pro CC for Video Editing: Novice to Expert', org: 'Udemy', date: 'Feb 2025' },
  { title: 'The Complete DaVinci Resolve Course: Beginner to Filmmaker', org: 'Udemy', date: 'Feb 2025' },
  { title: 'International Diploma in Video Editing with Premiere Pro', org: 'Udemy', date: 'Feb 2025' },
  { title: 'The Complete Web Developer', org: 'Zero To Mastery', date: '2024' },
  { title: 'Java Programming Bootcamp: Zero to Mastery', org: 'Zero To Mastery', date: '2024' },
  { title: "Dart: The Complete Developer's Guide", org: 'Zero To Mastery', date: '2024' },
  { title: 'E-Commerce Training', org: 'Institut Hermès & E-Startup', date: 'Jul 2019' },
]

export const languages = [
  { name: 'Arabic', level: 'Native', pct: 100 },
  { name: 'English', level: 'Intermediate', pct: 62 },
  { name: 'French', level: 'Intermediate', pct: 62 },
  { name: 'German', level: 'Beginner', pct: 25 },
]
