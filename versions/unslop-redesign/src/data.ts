import type { sheets } from './pixelfx/sheets'

export const profile = {
  name: 'Mohammed Kharroub',
  role: 'Front-end and WordPress developer',
  location: 'Tangier, Morocco',
  email: 'mohammedkharroubpro@gmail.com',
  github: 'https://github.com/mohammed-kharroub',
  githubUser: 'mohammed-kharroub',
  linkedin: 'https://www.linkedin.com/in/mohammed-kharroub-79146224b',
  cv: './Mohammed-Kharroub-CV.docx',
}

export const facts = [
  { value: '5+', label: 'Years freelancing' },
  { value: '26', label: 'Public repositories' },
  { value: '5', label: 'Certifications' },
  { value: '3', label: 'Languages' },
]

export const services = [
  { title: 'WordPress and WooCommerce', text: 'Custom themes, Elementor builds, product catalogs, carts and payment gateways' },
  { title: 'React and Next.js interfaces', text: 'Component-based front ends, dashboards and server-rendered storefronts' },
  { title: 'Three.js experiences', text: 'Interactive 3D scenes with optimised loading for mobile and desktop' },
  { title: 'Speed and SEO foundations', text: 'Faster pages, responsive layouts and a clean structure search engines can read' },
]

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'French', level: 'Intermediate' },
  { name: 'English', level: 'Intermediate' },
]

export type Skill = { name: string; icon: string }
export const skillGroups: { group: string; items: Skill[] }[] = [
  {
    group: 'Front end',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css3' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Three.js', icon: 'threedotjs' },
      { name: 'Bootstrap', icon: 'bootstrap' },
    ],
  },
  {
    group: 'WordPress',
    items: [
      { name: 'WordPress', icon: 'wordpress' },
      { name: 'WooCommerce', icon: 'woocommerce' },
      { name: 'Elementor', icon: 'elementor' },
    ],
  },
  {
    group: 'Back end',
    items: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'openjdk' },
    ],
  },
  {
    group: 'Mobile',
    items: [
      { name: 'Flutter', icon: 'flutter' },
      { name: 'Dart', icon: 'dart' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
]

export const experience = [
  {
    role: 'Freelance web developer',
    company: 'Self-employed',
    period: 'Feb 2021 – present',
    place: 'Tangier',
    points: [
      'Built custom, responsive WordPress websites, themes and landing pages with Elementor, modern JavaScript and HTML/CSS',
      'Shipped WooCommerce stores with product catalogs, carts and payment gateway integrations',
      'Improved site speed, mobile responsiveness and SEO structure',
      'Ran each project end to end: requirements, build, deployment and maintenance after launch',
    ],
    stack: 'WordPress · Elementor · WooCommerce · JavaScript',
  },
  {
    role: 'Web developer intern',
    company: 'MONEY GENOM',
    period: 'May 2025 – Oct 2025',
    place: 'Tangier',
    points: [
      'Built and maintained client websites in the Production and Development department',
      'Customised WordPress builds with Elementor, plugins and custom styling to exact client specs',
      'Worked with the team on front-end tasks to improve UI and responsiveness across devices',
      'Helped with deployments, maintenance schedules and website asset management',
    ],
    stack: 'WordPress · Elementor · UI',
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
  /** pixelfx sprite that plays on the card */
  sprite: keyof typeof sheets
}

const gh = (r: string) => `https://github.com/mohammed-kharroub/${r}`

export const projects: Project[] = [
  {
    id: 'eskills',
    title: 'E-Skills Academy',
    kind: 'Learning platform · final-year project',
    description:
      'A full e-learning platform for training institutions and companies, delivered in three months. Responsive dashboards for students and administrators.',
    stack: ['React', 'Node.js', 'Bootstrap'],
    repo: gh('e-skills-academy'),
    featured: true,
    sprite: 'xp-orb',
  },
  {
    id: 'shop',
    title: 'E-commerce platform',
    kind: 'Full-stack storefront',
    description:
      'A Next.js storefront with server-side rendering for speed, React state for the cart, and a MySQL model for catalog, inventory and orders.',
    stack: ['Next.js', 'React', 'MySQL'],
    repo: 'https://github.com/mohammed-kharroub?tab=repositories',
    featured: true,
    sprite: 'coin-spin',
  },
  {
    id: 'cv3d',
    title: '3D interactive portfolio',
    kind: 'WebGL experience',
    description:
      'An interactive 3D site that renders models with Three.js, laid out with Next.js and Tailwind, with asset loading tuned for phones.',
    stack: ['Three.js', 'React', 'Next.js', 'Tailwind'],
    repo: gh('cv3d'),
    featured: true,
    sprite: 'ice-crystal',
  },
  {
    id: 'car',
    title: 'Tangier Car Rental',
    kind: 'Business website',
    description: 'A website for a car hire business in Tangier: the fleet, a booking flow and a mobile-first layout.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    repo: gh('Tangier-Car-Rental-Site'),
    sprite: 'key-glint',
  },
  {
    id: 'airbnb',
    title: 'Tangier Airbnb Concierge',
    kind: 'Hospitality website',
    description: 'A concierge site for short-stay hosts in Tangier, with services, properties and a simple contact path.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    repo: gh('Tangier-Airbnb-Concierge-Site'),
    sprite: 'candle',
  },
  {
    id: 'laundry',
    title: 'Laundry management system',
    kind: 'Business web app',
    description: 'A management app for a laundry business: orders, customers and status tracking in one dashboard.',
    stack: ['React', 'TypeScript'],
    repo: gh('Laundry-Management-System'),
    sprite: 'bubbles',
  },
  {
    id: 'skip',
    title: 'SkipIntro for Stremio',
    kind: 'Open-source plugin',
    description: 'A Stremio Enhanced plugin that skips intros, recaps and credits in series and anime.',
    stack: ['JavaScript'],
    repo: gh('SkipIntro-for-Stremio-Enhanced'),
    sprite: 'teleporter-pad',
  },
  {
    id: 'mediagrab',
    title: 'MediaGrab',
    kind: 'Python tool',
    description: 'A Python utility for downloading and organising media.',
    stack: ['Python'],
    repo: gh('MediaGrab'),
    sprite: 'tractor-beam',
  },
  {
    id: 'gaming',
    title: 'Gaming website',
    kind: 'Landing page',
    description: 'An animated landing page for a gaming brand.',
    stack: ['JavaScript', 'React'],
    repo: gh('gaming-website'),
    sprite: 'power-star',
  },
  {
    id: 'robo',
    title: 'RoboFriends',
    kind: 'React app',
    description: 'A React app with live search over a directory of robots, built to practise state and components.',
    stack: ['React', 'JavaScript'],
    repo: gh('robofriends'),
    sprite: 'hologram',
  },
]

export const education = [
  {
    title: 'Professional licence, web and mobile application development',
    school: 'ENSIT Tangier / Université Polytechnique Hauts-de-France',
    year: '2025',
    note: 'Mention Bien',
  },
  {
    title: 'Specialised technician diploma, software development',
    school: "Institut Hermès d'Informatique de Gestion, Tangier",
    year: '2020',
    note: '',
  },
  {
    title: 'Baccalauréat, life and earth sciences',
    school: 'Lycée Federico García Lorca, Tangier',
    year: '2018',
    note: '',
  },
]

export const certifications = [
  { title: 'Programming with JavaScript', org: 'Meta, Coursera', date: 'Nov 2025' },
  { title: 'Introduction to Front-End Development', org: 'Meta, Coursera', date: 'Sep 2025' },
  { title: 'The Complete Web Developer in 2025', org: 'Zero To Mastery', date: 'Nov 2024' },
  { title: 'Java Programming Bootcamp', org: 'Zero To Mastery', date: 'Oct 2024' },
  { title: "Dart & Flutter: The Complete Developer's Guide", org: 'Zero To Mastery', date: 'Jun 2024' },
]
