import robloxScene from './assets/portfolio/roblox-scene.png'
import webScene from './assets/portfolio/web-scene.png'

export const profile = {
  name: 'Mark Angelo Ilagan',
  role: 'Creative Developer',
  summary:
    'Bachelor of Science in Information Technology graduate with experience in web development, UI design, AI-assisted coding, and Roblox game systems.',
  location: 'Philippines',
  badge: 'BS Information Technology / Freelance Game Developer / Web Builder',
}

export const introActions = [
  { label: 'View Project History', href: '/showcase', variant: 'primary' },
  { label: 'Contact', href: '#contact', variant: 'secondary' },
]

export const quickFacts = [
  { label: 'Education', value: 'BS Information Technology, University of Batangas' },
  { label: 'Primary focus', value: 'Roblox systems, websites, UI design, and automation' },
  { label: 'Strength', value: 'Turning design references into polished digital experiences' },
]

export const aboutParagraphs = [
  'Bachelor of Science in Information Technology graduate with experience in web development, UI design, AI-assisted coding, and game development.',
  'Skilled at turning Figma layouts and design references into polished, responsive digital experiences with strong attention to layout, spacing, and visual accuracy.',
  'In Roblox, I focus on performance, scalability, gameplay systems, and modular structures that can support future updates.',
  'I also work across front-end implementation, API integration, database handling, and practical workflow tools that help projects move from concept to delivery.',
]

export const focusAreas = [
  {
    title: 'Roblox Game Systems',
    description:
      'Gameplay mechanics, UI logic, backend-connected features, performance tuning, and scalable Roblox architecture.',
    tags: ['Lua (Luau)', 'Roblox Studio', 'Optimization', 'System Architecture'],
  },
  {
    title: 'Web Design and UI Build',
    description:
      'Responsive website builds, UI design execution, and conversion-aware layouts guided by strong visual quality control.',
    tags: ['Figma', 'HTML and CSS', 'JavaScript Basics', 'UI/UX Design'],
  },
]

export const skillGroups = [
  {
    title: 'Design and Front-End',
    summary: 'Turning visual references into clean, accurate, responsive interfaces.',
    items: [
      'Figma',
      'HTML and CSS',
      'UI/UX Design',
      'Visual Quality Control',
      'JavaScript Basics',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Systems and Integration',
    summary: 'Practical system building across APIs, data, backend thinking, and maintainable structure.',
    items: [
      'API Integration',
      'Database Management',
      'Supabase Basics',
      'GitHub',
      'Problem-Solving',
      'Client Communication',
    ],
  },
  {
    title: 'Roblox Development',
    summary: 'Game systems, performance, backend-connected features, and maintainable Luau architecture.',
    items: [
      'Lua (Luau)',
      'Gameplay mechanics',
      'UI systems',
      'Player data handling',
      'Scalable code structure',
      'Performance optimization',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'University of Batangas',
  years: '2021 - 2025',
}

export const certifications = [
  'CompTIA ITF+ Certified',
  'AWS Academy Graduate - Cloud Foundations',
  'AWS Academy Graduate - Cloud Architecting',
  'Cisco Cybersecurity Essentials',
]

export const contactLinks = [
  { label: 'Email', href: 'mailto:markilaganph@gmail.com', value: 'markilaganph@gmail.com' },
  { label: 'Phone', href: 'tel:+639154578435', value: '+63 915 457 8435' },
  {
    label: 'LinkedIn',
    href: 'https://tinyurl.com/markilaganphLI',
    value: 'tinyurl.com/markilaganphLI',
  },
  {
    label: 'Location',
    href: 'https://maps.google.com/?q=Philippines',
    value: 'Philippines',
  },
]

export const timeline = [
  {
    period: 'February 2025 - May 2025',
    title: 'Information Technology Intern',
    description:
      'Atlantic Gulf and Pacific in San Roque, Bauan, Batangas. Managed internal support tickets, monitored systems, documented service requests and IT assets, and developed an internal attendance tracking system to improve workflow efficiency.',
  },
  {
    period: '2022 - Present',
    title: 'Freelance Full Stack Game Developer',
    description:
      'Designed and developed full-stack game systems including gameplay mechanics, UI, backend-connected features, and scalable Roblox code structures for maintainability and updates.',
  },
  {
    period: '2021 - 2025',
    title: 'BS Information Technology',
    description:
      'University of Batangas. Built technical foundations across development, systems thinking, troubleshooting, and practical implementation.',
  },
]

export const showcaseYears = [
  {
    year: '2025',
    entries: [
      {
        title: 'Internal Attendance Tracking System',
        client: 'Atlantic Gulf and Pacific',
        description:
          'Developed and implemented an internal attendance tracking system to improve record accuracy and workflow efficiency during the internship period.',
        image: webScene,
        techniques: [
          'Workflow efficiency',
          'Internal systems support',
          'Documentation',
          'Problem solving',
        ],
        route: '/case-study/internal-attendance-tracking-system',
      },
      {
        title: 'Freelance Roblox Game Systems',
        client: 'Self-employed and freelance clients',
        description:
          'Built and optimized Roblox experiences with strong attention to performance, scalability, player data handling, and user experience.',
        image: robloxScene,
        techniques: ['Lua (Luau)', 'System architecture', 'API integration', 'Database handling'],
        route: '/case-study/roblox-gameplay-systems',
      },
    ],
  },
  {
    year: '2024',
    entries: [
      {
        title: 'Responsive UI and Website Builds',
        client: 'Freelance and practice projects',
        description:
          'Translated layouts and design references into responsive digital experiences with strong spacing, hierarchy, and visual consistency.',
        image: webScene,
        techniques: ['Figma to build', 'HTML and CSS', 'UI/UX Design', 'Visual quality control'],
        route: '/case-study/responsive-ui-implementation',
      },
      {
        title: 'Roblox Performance and Feature Work',
        client: 'Freelance game development clients',
        description:
          'Handled revisions, deployment, and implementation of gameplay features while keeping projects maintainable and optimized.',
        image: robloxScene,
        techniques: [
          'Performance optimization',
          'Gameplay mechanics',
          'Client revisions',
          'Deployment',
        ],
        route: '/case-study/roblox-ui-performance-passes',
      },
    ],
  },
  {
    year: '2023',
    entries: [
      {
        title: 'Front-End and Design Execution',
        client: 'Independent project work',
        description:
          'Focused on building up front-end confidence through responsive layout work, JavaScript basics, and stronger design execution.',
        image: webScene,
        techniques: ['Responsive design', 'JavaScript basics', 'Prompt engineering', 'GitHub'],
        route: '/case-study/front-end-design-execution',
      },
      {
        title: 'Roblox Systems and UI Practice',
        client: 'Personal and freelance build work',
        description:
          'Expanded from scripting into more structured UI systems, interactions, and maintainable project organization.',
        image: robloxScene,
        techniques: ['UI systems', 'Lua (Luau)', 'Gameplay logic', 'Maintainable structure'],
        route: '/case-study/foundational-roblox-systems',
      },
    ],
  },
  {
    year: '2022',
    entries: [
      {
        title: 'Design Reference to Build Workflow',
        client: 'Early academic and self-driven projects',
        description:
          'Started developing the habit of turning references and layout ideas into usable digital work with cleaner spacing and stronger structure.',
        image: webScene,
        techniques: ['Layout interpretation', 'HTML and CSS', 'Problem solving', 'Iteration'],
        route: '/case-study/design-reference-workflow',
      },
      {
        title: 'Foundational Game Development Practice',
        client: 'Personal learning projects',
        description:
          'Built the foundation for later freelance game system work through scripting practice, experimentation, and system thinking.',
        image: robloxScene,
        techniques: ['Lua basics', 'System logic', 'Gameplay structure', 'Experimentation'],
        route: '/case-study/foundational-game-development-practice',
      },
    ],
  },
]

export const robloxFeaturedProjects = [
  {
    title: 'Skyline Club 17',
    role: 'Project Manager',
    category: 'Roblox Experience',
    description:
      'Rooftop club space emphasizing skyline views, emissive accents, and clean silhouettes.',
    outcome: 'Visual atmosphere, coordination, and project structure aligned toward shippable polish.',
    href: 'https://www.roblox.com/games/106614674097042/Skyline-Club-17',
    image: robloxScene,
    tags: ['Environment direction', 'Production coordination', 'Readability'],
  },
  {
    title: 'Club Dezz 18',
    role: 'Builder',
    category: 'Roblox Experience',
    description:
      'Atmospheric club interior with focused lighting, reflections, and silhouettes tuned for performance.',
    outcome: 'Interior mood and lighting quality delivered without losing gameplay readability.',
    href: 'https://www.roblox.com/games/98767500708906/Club-Dezz-18',
    image: robloxScene,
    tags: ['Lighting', 'Interiors', 'Performance'],
  },
  {
    title: 'TK Underground',
    role: 'Builder',
    category: 'Roblox Experience',
    description:
      'Tightly framed underground environment with controlled contrast, fog, and guiding light sources.',
    outcome: 'High-contrast atmosphere balanced with stronger movement guidance and scene depth.',
    href: 'https://www.roblox.com/games/77222372421759/TK-Underground',
    image: robloxScene,
    tags: ['Atmosphere', 'Composition', 'Guiding light'],
  },
  {
    title: 'My Anime Collection',
    role: 'Builder',
    category: 'Roblox Experience',
    description:
      'Anime collection experience with curated showcases and progression-driven systems.',
    outcome: 'Showcase-driven worldbuilding paired with cleaner progression presentation.',
    href: 'https://www.roblox.com/games/97796831147627/My-Anime-Collection',
    image: robloxScene,
    tags: ['Worldbuilding', 'Showcase design', 'Progression'],
  },
]

export const robloxCommunities = [
  {
    title: 'Byten21 Games',
    role: 'Project Manager',
    type: 'Studio Work',
    description: 'Studio collaboration and live experience support.',
    href: 'https://www.roblox.com/communities/798142107/Byten21-Games#!/about',
  },
  {
    title: 'The Pub',
    role: 'Project Manager',
    type: 'Community',
    description: 'Community operations and live experience coordination.',
    href: 'https://www.roblox.com/communities/34725475/The-Pub#!/about',
  },
  {
    title: 'Lazy Tower Studio',
    role: 'Project Manager',
    type: 'Studio Work',
    description: 'Studio workflow leadership and delivery support.',
    href: 'https://www.roblox.com/communities/493535382/Lazy-Tower-Studio#!/about',
  },
  {
    title: 'Infinite XPerience',
    role: 'Developer',
    type: 'Community',
    description: 'Systems support and environment development.',
    href: 'https://www.roblox.com/communities/8357001/Infinite-XPerience#!/about',
  },
]

export const showcasePartnerLogos = [
  {
    name: 'Byten21 Games',
    wordmark: 'byten21',
    logoSrc:
      'https://cdn.prod.website-files.com/63f3bdc0ae6b56cef40e5e88/68b99d15a8e6f532b53a9655_logo_logo%2Bsygnet_white.svg',
  },
  {
    name: 'IX Games',
    wordmark: 'IX Games',
  },
  {
    name: 'The Pub',
    wordmark: 'The Pub',
  },
  {
    name: 'Lazy Tower Studio',
    wordmark: 'Lazy Tower Studio',
  },
  {
    name: 'DibStudios',
    wordmark: 'DibStudios',
    tone: 'accent',
  },
]

export const projectCollections = {
  roblox: {
    title: 'Roblox Game Development',
    subtitle:
      'Optimized, immersive experiences built with strong lighting, structured systems, and scalable logic.',
    intro:
      'This track centers on gameplay mechanics, Roblox UI systems, backend-connected features, and modular Luau architecture.',
    accent: 'violet',
    projects: [
      {
        slug: 'roblox-gameplay-systems',
        title: 'Gameplay Systems Architecture',
        summary:
          'Representative freelance work focused on building maintainable gameplay systems, event flows, and reusable Roblox logic.',
        description:
          'Structured gameplay loops, event handling, and player-facing systems so projects could scale more cleanly over time.',
        tech: ['Roblox Studio', 'Luau', 'Lighting', 'Systems'],
        image: robloxScene,
        goal: 'Build maintainable gameplay systems that stay readable and expandable.',
      },
      {
        slug: 'roblox-ui-performance-passes',
        title: 'UI, Data, and Performance Passes',
        summary:
          'Applied optimization, UI cleanup, and data-aware structure to keep Roblox projects more stable and user-friendly.',
        description:
          'Handled practical refinement work across interface states, player flow, and project organization with performance in mind.',
        tech: ['Roblox Studio', 'Luau', 'Optimization', 'UI'],
        image: robloxScene,
        goal: 'Improve usability and stability without overcomplicating the game loop.',
      },
      {
        slug: 'foundational-roblox-systems',
        title: 'Foundational Roblox Systems',
        summary:
          'Early system-building work that established the logic, structure, and scripting habits behind later freelance delivery.',
        description:
          'Focused on scripting practice, structured interactions, and cleaner project organization that could support more advanced systems later on.',
        tech: ['Roblox Studio', 'Luau', 'Architecture', 'Events'],
        image: robloxScene,
        goal: 'Create a strong systems foundation for more advanced Roblox work.',
      },
    ],
  },
  'web-funnels': {
    title: 'Web Design and Funnels',
    subtitle: 'Responsive websites and conversion-focused layouts built for clarity and action.',
    intro:
      'This track focuses on front-end implementation, layout accuracy, and clean visual execution for practical digital experiences.',
    accent: 'blue',
    projects: [
      {
        slug: 'responsive-ui-implementation',
        title: 'Responsive UI Implementation',
        summary:
          'Build work centered on translating Figma layouts and references into polished, responsive interfaces.',
        description:
          'Emphasized spacing, hierarchy, layout accuracy, and cleaner responsiveness across devices.',
        tech: ['Figma', 'HTML', 'CSS', 'JavaScript'],
        image: webScene,
        goal: 'Turn design references into clean front-end delivery with strong visual control.',
      },
      {
        slug: 'landing-page-funnel-builds',
        title: 'Landing Page and Funnel Builds',
        summary:
          'Conversion-aware landing page work designed to clarify offers and move visitors toward the next step.',
        description:
          'Used cleaner messaging structure, premium visual pacing, and responsive execution for more focused page flow.',
        tech: ['Responsive Design', 'Funnels', 'UI/UX', 'Copy Structure'],
        image: webScene,
        goal: 'Support leads, inquiries, and bookings through cleaner conversion paths.',
      },
      {
        slug: 'front-end-design-execution',
        title: 'Front-End Design Execution',
        summary:
          'Practical implementation work across front-end structure, responsive behavior, and integration-ready site builds.',
        description:
          'Combined HTML, CSS, JavaScript basics, and AI-assisted workflows to move from design concept to working delivery faster.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Integration'],
        image: webScene,
        goal: 'Bridge design intent and working implementation with less friction.',
      },
    ],
  },
}

const caseStudyMap = {
  'internal-attendance-tracking-system': {
    category: 'web-funnels',
    heading: 'Internal Attendance Tracking System',
    kicker: 'Internship case study',
    heroImage: webScene,
    overview:
      'This internal system was developed during the internship period at Atlantic Gulf and Pacific to improve attendance record handling and day-to-day workflow accuracy.',
    problem:
      'The attendance process needed a cleaner and more reliable structure so records were easier to manage and internal workflow was less manual.',
    solution:
      'I implemented an internal tracking system and supported it with documentation and practical workflow thinking so the process became easier to follow and maintain.',
    systemsBuilt: [
      'Attendance tracking flow',
      'Internal process support',
      'Documentation and record structure',
      'Workflow improvement support',
    ],
    techStack: ['System logic', 'Documentation', 'Problem solving', 'Workflow design'],
    result:
      'The attendance workflow became more organized and efficient, helping improve record accuracy during the internship period.',
  },
  'roblox-gameplay-systems': {
    category: 'roblox',
    heading: 'Gameplay Systems Architecture',
    kicker: 'Roblox case study',
    heroImage: robloxScene,
    overview:
      'This work represents the freelance Roblox systems side of the portfolio: building gameplay logic, event structure, and reusable systems that could support future updates.',
    problem:
      'Freelance Roblox projects often become harder to maintain when systems are added quickly without a clear architecture or reusable flow.',
    solution:
      'I focused on cleaner event flow, modular gameplay logic, and maintainable organization so systems could scale with less friction.',
    systemsBuilt: [
      'Gameplay state and event flow',
      'Reusable interaction systems',
      'UI-linked gameplay feedback',
      'Maintainable scripting structure',
    ],
    techStack: ['Roblox Studio', 'Luau', 'Lighting workflow', 'Gameplay systems'],
    result:
      'Projects became easier to extend, revise, and support over time while keeping the player-facing experience cleaner.',
  },
  'roblox-ui-performance-passes': {
    category: 'roblox',
    heading: 'UI, Data, and Performance Passes',
    kicker: 'Roblox case study',
    heroImage: robloxScene,
    overview:
      'This category reflects the practical refinement side of Roblox development: improving UI flow, responsiveness, and system performance across active projects.',
    problem:
      'As features grow, Roblox projects can lose clarity and responsiveness unless the UI, data handling, and code organization are revisited deliberately.',
    solution:
      'I applied optimization passes, adjusted user-facing system flow, and improved structure so projects stayed more stable and easier to use.',
    systemsBuilt: [
      'UI state refinements',
      'Player data handling support',
      'Performance review workflow',
      'Revision-ready project structure',
    ],
    techStack: ['Roblox Studio', 'Luau', 'UI systems', 'Optimization'],
    result:
      'The final experience felt cleaner, more stable, and easier for both players and collaborators to work with.',
  },
  'foundational-roblox-systems': {
    category: 'roblox',
    heading: 'Foundational Roblox Systems',
    kicker: 'Roblox case study',
    heroImage: robloxScene,
    overview:
      'This work represents the early stage where scripting practice turned into structured Roblox system thinking and more organized project builds.',
    problem:
      'Early projects can become messy quickly without consistent structure, especially when learning through iteration and experimentation.',
    solution:
      'I focused on building better habits around system logic, UI interactions, and maintainable code organization.',
    systemsBuilt: [
      'Foundational gameplay logic',
      'UI interaction handling',
      'Structured scripting patterns',
      'Expandable project organization',
    ],
    techStack: ['Roblox Studio', 'Luau', 'System architecture', 'Multiplayer logic'],
    result:
      'That foundation made later freelance system work more deliberate, scalable, and easier to refine.',
  },
  'responsive-ui-implementation': {
    category: 'web-funnels',
    heading: 'Responsive UI Implementation',
    kicker: 'Web and funnel case study',
    heroImage: webScene,
    overview:
      'This work centers on translating layouts and design references into responsive, polished interfaces with strong spacing and visual consistency.',
    problem:
      'Design intent often gets lost during build stages unless spacing, typography, and layout behavior are handled carefully across screen sizes.',
    solution:
      'I focused on front-end accuracy, responsive structure, and visual quality control so designs felt deliberate in the browser, not just in mockups.',
    systemsBuilt: [
      'Responsive layout structure',
      'Figma-to-build execution',
      'Typography and spacing passes',
      'Visual consistency checks',
    ],
    techStack: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    result:
      'The final builds felt cleaner, more accurate to the intended design direction, and easier to use across devices.',
  },
  'landing-page-funnel-builds': {
    category: 'web-funnels',
    heading: 'Landing Page and Funnel Builds',
    kicker: 'Web and funnel case study',
    heroImage: webScene,
    overview:
      'This track focuses on conversion-aware websites and landing pages built to support leads, inquiries, bookings, or sales actions.',
    problem:
      'Pages that say too much or prioritize the wrong sections create friction and weaken the path toward action.',
    solution:
      'I used clearer page pacing, stronger hierarchy, and more focused CTA structure so visitors could move through the page with less friction.',
    systemsBuilt: [
      'Offer-first page structure',
      'Lead and booking-oriented CTA flow',
      'Responsive proof and content sections',
      'Cleaner mobile conversion paths',
    ],
    techStack: ['Responsive design', 'Funnels', 'Front-end implementation', 'UI/UX'],
    result:
      'The final pages felt more premium, easier to scan, and more direct about what visitors should do next.',
  },
  'front-end-design-execution': {
    category: 'web-funnels',
    heading: 'Front-End Design Execution',
    kicker: 'Web and funnel case study',
    heroImage: webScene,
    overview:
      'This work represents front-end implementation that connects design references, practical coding, and AI-assisted workflows into faster delivery.',
    problem:
      'Projects move slower when design interpretation, coding, and iteration are disconnected or handled inconsistently.',
    solution:
      'I combined structured implementation, practical debugging, and AI-assisted workflows to reduce friction from concept to working output.',
    systemsBuilt: [
      'Design-to-build workflow',
      'Responsive implementation passes',
      'Integration-ready page structure',
      'AI-assisted iteration workflow',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Workflow integrations'],
    result:
      'The delivery process became faster and more consistent without sacrificing cleanliness or usability.',
  },
  'design-reference-workflow': {
    category: 'web-funnels',
    heading: 'Design Reference to Build Workflow',
    kicker: 'Early web case study',
    heroImage: webScene,
    overview:
      'This phase reflects early academic and self-driven work where layout references were turned into usable front-end builds.',
    problem:
      'At the beginning, the challenge was less about advanced tooling and more about learning how to interpret references into structured, readable output.',
    solution:
      'I focused on repetition, iteration, and cleaner layout decisions so each build improved in spacing, structure, and responsiveness.',
    systemsBuilt: [
      'Layout interpretation habits',
      'Basic responsive structure',
      'Iteration-based refinement',
      'Problem-solving workflow',
    ],
    techStack: ['HTML', 'CSS', 'Layout structure', 'Iteration'],
    result:
      'That workflow became the base for later front-end and funnel work with better visual control.',
  },
  'foundational-game-development-practice': {
    category: 'roblox',
    heading: 'Foundational Game Development Practice',
    kicker: 'Early Roblox case study',
    heroImage: robloxScene,
    overview:
      'This was the early experimentation phase that built the logic and scripting confidence behind later freelance Roblox work.',
    problem:
      'Without repeated practice, it is difficult to move from isolated scripts into systems thinking that can support a real game project.',
    solution:
      'I used small personal builds to strengthen logic, gameplay structure, and experimentation with maintainable system patterns.',
    systemsBuilt: [
      'Foundational scripting exercises',
      'Gameplay structure experiments',
      'System logic practice',
      'Iteration and debugging workflow',
    ],
    techStack: ['Luau basics', 'Gameplay logic', 'Experimentation', 'Debugging'],
    result:
      'Those early repetitions created the base for stronger freelance work in systems, UI, and performance.',
  },
}

export function getCaseStudy(slug) {
  return caseStudyMap[slug]
}
