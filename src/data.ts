import { Skill, TimelineEvent, ServiceItem, ProjectItem, TestimonialItem } from './types';

export const SKILLS_DATA: Skill[] = [
  // Backend Specialist
  { name: 'Laravel (PHP Framework)', level: 95, category: 'backend' },
  { name: 'CodeIgniter (PHP Framework)', level: 90, category: 'backend' },
  { name: 'PHP Core / OOP', level: 92, category: 'backend' },
  
  // Frontend Specialists
  { name: 'React.js', level: 88, category: 'frontend' },
  { name: 'JavaScript (ES6+) & jQuery', level: 90, category: 'frontend' },
  { name: 'Tailwind CSS & CSS3', level: 92, category: 'frontend' },
  { name: 'Bootstrap & HTML5', level: 95, category: 'frontend' },

  // Database / APIs / Others
  { name: 'MySQL Database Optimization', level: 88, category: 'database' },
  { name: 'REST API & AJAX Integration', level: 92, category: 'other' },
  { name: 'Github / Git Version Control', level: 85, category: 'other' },
  { name: 'Admin Panel & Dashboard Architectures', level: 94, category: 'other' },

  // Insurance Advising
  { name: 'Life Insurance Consulting', level: 98, category: 'insurance' },
  { name: 'Financial Planning & Wealth Growth', level: 92, category: 'insurance' },
  { name: 'Retirement & Family Security Audit', level: 94, category: 'insurance' },
  { name: 'Child Education & Marriage Plans', level: 90, category: 'insurance' }
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: '2023 - Present',
    role: 'Freelance Full Stack Web Developer & Tech Consultant',
    company: 'Rajeev Chandra Consulting',
    description: 'Developing high-concurrency custom Laravel and React platforms for local enterprises and global clients. Restructuring legacy systems, engineering complex admin frameworks, and providing custom database optimization.',
    skills: ['Laravel', 'React.js', 'MySQL', 'API Development', 'Tailwind CSS']
  },
  {
    year: '2021 - Present',
    role: 'Licensed SBILife Life Mitra Insurance Advisor',
    company: 'SBI Life Insurance Co. Ltd.',
    description: 'Advising individuals and businesses on personalized financial planning, long-term wealth preservation, child future plans, and complete family cover. Assisting clients with claim processing, policy renewals, and comprehensive safety audits with over 98% customer satisfaction.',
    skills: ['SbiLife Products', 'Wealth Management', 'Risk Auditing', 'Retirement Advisory']
  },
  {
    year: '2019 - 2023',
    role: 'Software Developer',
    company: 'TIC Technologies and Solutions',
    description: 'Led a talented engineering squad focused on designing complex backend enterprise systems, web services, and user portals. Accelerated legacy enterprise migrations from basic procedural setups to OOP-driven modular architectures.',
    skills: ['CodeIgniter', 'CakePHP', 'Laravel', 'MySQL Database', 'jQuery', 'AJAX']
  },
  {
    year: '2017 - 2019',
    role: 'Junior Web Developer',
    company: 'Web Craft Studios',
    description: 'Built response-optimized CMS platforms, custom online portfolios, and custom interactive dashboard interfaces. Implemented front-end styling with Bootstrap and native PHP backends.',
    skills: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML5', 'CSS3']
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Custom Website Development',
    description: 'Uniquely tailored, lightning-fast static and dynamic corporate websites optimized for search engines, high-speed performance, and rich user interface design.',
    icon: 'Globe',
    category: 'tech',
    benefits: ['Pixel-perfect responsive design', 'SEO friendly architecture', 'Ultra-fast loading times', 'Modern animations']
  },
  {
    id: 'full-stack-apps',
    title: 'Full Stack Web Applications',
    description: 'End-to-end engineered software products powered by reliable PHP frameworks and high-performance React user interfaces to solve complex enterprise needs.',
    icon: 'Layers',
    category: 'tech',
    benefits: ['Robust Laravel backends', 'Highly fluid React states', 'Highly secure user databases', 'Third-party API connections']
  },
  {
    id: 'admin-dashboards',
    title: 'Admin Panel & ERP Systems',
    description: 'Bespoke corporate management dashboards, resource planning software, and specialized database-driven systems containing secure access levels.',
    icon: 'LayoutDashboard',
    category: 'tech',
    benefits: ['Advanced analytics & reporting', 'CSV/PDF automated exports', 'User role & permissions engine', 'Dynamic data tables']
  },
  {
    id: 'laravel-dev',
    title: 'Laravel Specialized Development',
    description: 'Feature-heavy backends, secure payment systems, customizable API endpoints, and clean multi-module applications built on the Laravel framework.',
    icon: 'Code',
    category: 'tech',
    benefits: ['Clean MVC architecture', 'Safe Database migrations', 'Secure queue management', 'High-grade state caching']
  },
  {
    id: 'react-frontend',
    title: 'React.js Frontend Engineering',
    description: 'Developing highly interactive, state-driven Client Application user-interfaces (SPA) with smooth transitions, responsive states, and intuitive UX flow.',
    icon: 'Cpu',
    category: 'tech',
    benefits: ['Component modularity & code-splitting', 'Tailwind utility styling', 'Dynamic page state controls', 'Smooth interactive transitions']
  },
  {
    id: 'web-maintenance',
    title: 'System Upgrades & Maintenance',
    description: 'Keeping website frameworks, libraries, APIs, and security certificates fully updated to prevent downtime and protect database integrity.',
    icon: 'HeartHandshake',
    category: 'tech',
    benefits: ['Regular codebase checkups', 'Routine SQL database backups', 'Security patching & SSL audits', 'Swift bug fixing']
  },
  {
    id: 'ins-life-cover',
    title: 'Life Insurance Consulting',
    description: 'Providing comprehensive, risk-assessed, personalized plans with SBI Life Insurance to secure your family\'s financial future and health needs.',
    icon: 'ShieldAlert',
    category: 'insurance',
    benefits: ['Pure term insurance matching', 'Dual benefits (Wealth + Security)', 'Tax-saving investments (U/S 80C)', 'Quick hassle-free settlement']
  },
  {
    id: 'ins-financial-mitra',
    title: 'SBILife Wealth Mitra Services',
    description: 'Targeted wealth creation, children security funds, guaranteed income retirement strategies, and custom-tailored investment guidelines.',
    icon: 'TrendingUp',
    category: 'insurance',
    benefits: ['SBI Life specialized plans', 'Guaranteed monthly cashflows', 'Child milestone protection', 'Clear documentation support']
  }
];

export const PORTFOLIO_DATA: ProjectItem[] = [
  {
    id: 'real-estate-web',
    title: 'Elite Spaces Real Estate Portal',
    category: 'Laravel, MySQL, JavaScript, Bootstrap',
    description: 'A premium real estate portal designed for property brokers and home buyers. Features advanced filtering, dynamic map rendering, automated schedule booking, and a rich admin dashboard to manage listings, user profiles, and lead routing.',
    tags: ['Laravel', 'MySQL', 'Bootstrap', 'Google Maps API', 'Dashboard'],
    image: 'real_estate_mockup'
  },
  {
    id: 'job-portal',
    title: 'TalentTrack Dynamic Job Portal',
    category: 'CodeIgniter, MySQL, Tailwind, AJAX',
    description: 'A lightweight, high-performance job application platform allowing candidates to easily build resumes, upload PDFs, and search jobs. Facilitates instant applicant tracking and chat systems for employers with a fully built admin backend panel.',
    tags: ['CodeIgniter', 'MySQL', 'Tailwind CSS', 'AJAX API', 'Employer Suite'],
    image: 'job_portal_mockup'
  },
  {
    id: 'doctor-appointment',
    title: 'CareSync Doctor Appointment Suite',
    category: 'Laravel, React.js, Tailwind, MySQL',
    description: 'An healthcare solution where patients can search for physicians by specialty and schedule virtual/in-person slots. Included a real-time calendar dashboard for doctors to plan shifts, track patient files, and send prescription reminders.',
    tags: ['Laravel', 'React.js', 'Tailwind', 'REST APIs', 'Full Stack'],
    image: 'doctor_appointment_mockup'
  },
  {
    id: 'ecommerce-web',
    title: 'UrbanCart Elite E-commerce Storefront',
    category: 'Laravel, MySQL, jQuery, Razorpay API',
    description: 'A multi-vendor e-commerce software integrating complete inventory logs, automated discount code logic, payment portal, and customizable transactional email alerts. Contains advanced security and transaction integrity measures.',
    tags: ['Laravel', 'jQuery', 'MySQL', 'Razorpay SDK', 'Analytics Builder'],
    image: 'ecommerce_mockup'
  },
  {
    id: 'erp-app',
    title: 'SyncFlow Corporate ERP Application',
    category: 'CakePHP, React.js, MySQL, Tailwind',
    description: 'An internal resource planning application managing project schedules, materials tracking, staff attendance logs, and invoice billing cycles. Empowers executive panels with highly visual data analytics graphics.',
    tags: ['CakePHP', 'React.js', 'MySQL', 'Tailwind', 'ERP System'],
    image: 'erp_mockup'
  },
  {
    id: 'business-portfolio',
    title: 'ProTech Corporate Web Presence',
    category: 'React.js, Tailwind, Motion',
    description: 'A futuristic digital identity built for an international consultancy agency. Combines responsive micro-interactions, dark mode elegance, high-performance page layout metrics, and a dynamic mail funnel.',
    tags: ['React.js', 'Tailwind CSS', 'Motion', 'SEO Optimized'],
    image: 'business_mockup'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Balaji Venkatesh',
    role: 'CEO & Founder',
    company: 'Apex Media Corp',
    text: 'Rajeevs Laravel skills transformed our operation. He rebuilt our client portal from the ground up, reducing database lookup latencies by 60%. Highly professional developer who communicates clearly!',
    avatar: 'BV',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Kshitiz Shrestha',
    role: 'Managing Director',
    company: 'Blue Lagoon Resorts',
    text: 'He built a real-time booking dashboard for our resort. The system operates flawlessely, handles peak requests without a lag, and the admin panel is extremely friendly. Rajeev delivers premium quality.',
    avatar: 'KS',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Dr. Ramesh Nair',
    role: 'Senior Physician',
    company: 'Nair Health Systems',
    text: 'Not only is Rajeev K. our top developer, but he also acts as my personal SBILife insurance advisor. He analyzed my financial portfolio with sheer intelligence and guided me into a perfect wealth plan. He is extremely trustworthy.',
    avatar: 'RN',
    rating: 5
  },
  {
    id: 'test-4',
    name: 'Sandhya Rao',
    role: 'Director of HR',
    company: 'EduGlobe Consultancy',
    text: 'Rajeev managed the design and migration of our legacy CRM backend with zero downtime. He is highly disciplined and very easy to collaborate with. Our team loves the new CodeIgniter dashboard!',
    avatar: 'SR',
    rating: 5
  }
];
