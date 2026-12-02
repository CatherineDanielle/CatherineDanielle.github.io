// All page content lives here. Edit this file, not the components.

export const profile = {
  name: 'Catherine Danielle',
  role: 'iOS Engineer',
  status: 'Open to full-time roles from Jan 2027 & freelance work',
  greeting: 'Hello World!',
  headline: "I build software to solve problems that matter.",
  bio:
    "Final year Computer Science student at BINUS University and Apple Developer Academy graduate. As Tech Lead of the 3 engineers in a 6-person team with 3 designers, I shipped Lilo to the App Store, owning the architecture from system design to release. I work across iOS (Swift, SwiftUI), AI (LLMs, RAG), and web, turning business needs into requirements, solution designs, and working systems, and explaining the trade-offs in plain language.",
  email: 'cath.daniellee@gmail.com',
  phone: '+62 812 8052 6168',
  github: 'github.com/CatherineDanielle',
  linkedin: 'linkedin.com/in/catherinedanielle',
  location: 'Jakarta, Indonesia',
  year: 2026,

  photo: '/photo.png',

  // 'none'   — the cutout floats on the page (use with a transparent PNG)
  // 'circle' — cropped into a circle on a soft grey disc
  photoFrame: 'none',

  cvs: [
    {
      label: 'CV',
      file: '/CV Catherine Danielle.pdf',
    },
  ],
}


export const projectGroups = [
  { key: 'application', heading: 'Applications' },
  { key: 'web-ai', heading: 'Web & AI' },
  { key: 'product', heading: 'Product & Systems' },
]


export const projects = [
  // ================================================================ APPLICATION

  {
    id: 'lilo',
    ext: '.xcodeproj',
    category: 'application',
    summary:
      'A private iPhone app where couples with different schedules share how their day feels through daily logs. Published on the App Store.',
    file: 'Lilo',
    meta: 'iOS · team of 6 (3 engineers, 3 designers) · Tech Lead & iOS Engineer',
    title: 'Lilo',
    body:
      'Lilo is a private iPhone app where couples with different schedules share how their day feels, not just what they are doing, through a photo, a mood mascot, and a caption. Lilo was built by a 6-person team of 3 engineers and 3 designers. As Tech Lead of the engineers, working alongside the designers, I designed the solution end to end: the system architecture, a managed backend (Supabase and Cloudflare R2) chosen so the team could ship the MVP in under 2 months, and a PRD with acceptance criteria. I built the main Love tab, end-to-end push notifications for every new log, and an interactive widget that sends a nudge through App Intents without opening the app.',
    tags: ['SwiftUI', 'WidgetKit', 'App Intents', 'APNs', 'Supabase', 'Cloudflare R2'],
    shot: 'Lilo App Store screenshots',
    image: '/Lilo.jpg',
    links: { 'App Store': 'https://apps.apple.com/app/lilo-share-little-love/id6831424410' },
  },

  {
    id: 'arsemble',
    ext: '.xcodeproj',
    category: 'application',
    summary:
      'An AR-based educational app that helps children visualize the assembly process and understand how structural changes affect an object’s stability.',
    file: 'ARsemble',
    meta: 'iOS · AR · education',
    title: 'ARsemble',
    body:
      'ARsemble is an AR-based educational application designed to help children visualize the assembly process and understand how changes in an object’s structure can affect its stability. The app uses augmented reality to make the assembly and structural learning experience more interactive and easier to visualize.',
    tags: ['SwiftUI', 'ARKit', 'CoreML', 'Vision'],
    shot: 'The ARsemble assembly experience',
    image: '/ARsemble.png',
    links: { repo: 'https://github.com/reynardamadeus/ARsemble'},
  },

  {
    id: 'taleme',
    ext: '.xcodeproj',
    category: 'application',
    summary:
      'An interactive storytelling app designed to strengthen bonding between children and their parents through collaborative and creative storytelling.',
    file: 'TaleMe',
    meta: 'iOS · storytelling · family',
    title: 'Tale Me!',
    body:
      'Tale Me! is an interactive storytelling application designed to strengthen bonding between children and their parents through collaborative and creative storytelling. In the MVP, children can develop creative stories based on prompts provided by the app, encouraging them to express their ideas and create stories together with their parents.',
    tags: ['SwiftUI', 'iOS', 'Storytelling'],
    shot: 'The Tale Me! storytelling experience',
    image: '/Tale-Me.png',
    links: { repo: 'https://github.com/CatherineDanielle/sengkuyung'},
  },

  {
    id: 'hello-greta',
    ext: '.xcodeproj',
    category: 'application',
    summary:
      'An iOS application built around AI-powered interaction and Apple’s on-device intelligence technologies.',
    file: 'HelloGreta',
    meta: 'iOS · AI',
    title: 'Hello Greta',
    body:
      'Hello Greta is an iOS application exploring AI-powered interaction using Apple technologies. The project focuses on bringing intelligent and conversational experiences into a mobile application while keeping the interaction simple and accessible for users.',
    tags: ['SwiftUI', 'FoundationModels', 'iOS'],
    shot: 'The Hello Greta interface',
    image: '/Hello-Greta.png',
    links: { repo: 'https://github.com/dhifanrazaqa/Lieblingsteam'},
  },

  {
    id: 'cronch',
    ext: '.xcodeproj',
    category: 'application',
    summary:
      'A solo iPhone app that makes crunchy-food ASMR hands-on: slice, scrape, and hear it, with synchronized audio and haptics.',
    file: 'Cronch',
    meta: 'iOS · ASMR · interaction',
    title: 'Cronch',
    body:
      'Cronch is a solo iOS app that turns passive crunchy-food ASMR videos into a hands-on experience: one finger slices, two fingers scrape, and slicing outside the food plays a knife sound, all with synchronized audio and haptic feedback.',
    tags: ['SwiftUI', 'UIKit', 'AVFoundation', 'Haptics'],
    shot: 'The main Cronch interaction',
    image: '/CRONCH.png',
    links: {},
  },

  // ================================================================ WEB & AI

  {
    id: 'ai-sales-assistant',
    ext: '.ai',
    category: 'web-ai',
    summary:
      'A WhatsApp AI assistant that answers prospective customers from the business’s own knowledge through RAG.',
    file: 'AISalesAssistant',
    meta: 'AI · LLM · RAG · WhatsApp · personal project',
    title: 'AI Sales Assistant',
    body:
      'AI Sales Assistant is a WhatsApp chatbot that answers prospective customers from the business’s own knowledge through Retrieval-Augmented Generation (RAG), so replies stay accurate to the business. I built the RAG component and the WhatsApp integration, and tested it end to end on a Meta Cloud API test number.',
    tags: ['Python', 'LLM', 'RAG', 'Meta Cloud API'],
    shot: 'The AI Sales Assistant WhatsApp conversation',
    image: '',
    links: {},
  },

  {
    id: 'lens',
    ext: '.web',
    category: 'web-ai',
    summary:
      'A logistics web platform that combines route optimization with cargo freshness monitoring.',
    file: 'LENS',
    meta: 'Web · cold chain logistics · team competition',
    title: 'LENS',
    body:
      'LENS is a logistics web platform designed to support cold-chain transportation decisions. It combines route optimization with cargo freshness monitoring, helping users consider both delivery routes and the potential impact of transportation conditions on cargo quality. Built for a team competition, where I built the frontend and the RAG component.',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'RAG'],
    shot: 'The LENS logistics dashboard',
    image: '/LENS.png',
    shotShape: 'wide',
    links: { repo: 'https://github.com/gabriellaawidd/AIC-Apel'},
  },

  {
    id: 'nyenyakin',
    ext: '.web',
    category: 'web-ai',
    summary:
      'A web app that classifies sleep quality (Good/Bad) from Pittsburgh Sleep Quality Index (PSQI) answers.',
    file: 'Nyenyakin',
    meta: 'Web · machine learning · class project',
    title: 'Nyenyakin',
    body:
      'Nyenyakin is a class project web app that classifies a user’s sleep quality as Good or Bad from their Pittsburgh Sleep Quality Index (PSQI) answers. To avoid data leakage, the model is trained on the raw PSQI answers, and I compared Random Forest, SVM, and XGBoost.',
    tags: ['Python', 'XGBoost', 'Flask', 'React.js'],
    shot: 'The Nyenyakin web interface',
    image: '/Nyenyakin.png',
    links: { repo: 'https://github.com/CatherineDanielle/Nyenyakin'},
  },

  // ================================================================ PRODUCT & SYSTEMS

  {
    id: 'tulog',
    ext: '.prd',
    category: 'product',
    summary:
      'Product discovery, PRD, and IT architecture for a lesson-logging app for private tutors.',
    file: 'Tulog',
    meta: 'Product discovery · PRD · IT architecture · individual',
    title: 'Tulog',
    body:
      'Tulog started from the documentation pain points of private tutors who teach 3–5 students a day and must report progress to parents. I mapped those pain points, set a design target of logging one lesson in under 2 minutes, and wrote the PRD and high-level IT architecture for a focused v1 (on-device storage, no login), explicitly scoping out a parent portal, automated parent replies, and payments.',
    tags: ['Product Discovery', 'PRD', 'IT Architecture'],
    shot: 'The Tulog PRD and architecture',
    image: '',
    links: {},
  },
]

// ---------------------------------------------------------------- experience

export const experience = [
  {
    id: 'academy',
    role: 'Junior iOS Developer',
    org: 'Apple Developer Academy @ BINUS',
    period: 'Mar 2026 — Dec 2026',
    place: 'Tangerang, Indonesia',
    points: [
      'Built five iOS and iPadOS apps in Swift and SwiftUI, solo and in teams, using ARKit, Core ML, Vision, AVFoundation, WidgetKit, App Intents, and Foundation Models',
      'Ran full product cycles from expert interviews and competitor analysis to design, development, testing, and pitching to mentors and reviewers',
      'Tech Lead on the final project, Lilo: led the 3 engineers in a 6-person team with 3 designers, owned the architecture, and shipped it to the App Store',
      'Took part in mentoring, code audits, design audits, and technical discussions throughout development',
    ],
    tags: ['Swift', 'SwiftUI', 'iOS', 'WidgetKit', 'App Intents', 'Supabase'],
  },

  {
    id: 'tutor',
    role: 'Part-time Tutor',
    org: "The Children's House · Happypods Learning Centre",
    period: 'Jan 2025 — Present',
    place: 'Jakarta, Indonesia',
    points: [
      'Teach Phonics, English, Mathematics, and Physics to 3–5 students daily, from kindergarten to high school',
      'Assess each student’s learning needs and design structured programs across three curricula',
      'Report each student’s progress to parents in plain language',
    ],
    tags: ['Communication', 'Teaching', 'Problem Solving'],
  },

  {
    id: 'kmk',
    role: 'General Treasurer · Public Relations',
    org: 'Keluarga Mahasiswa Katolik (KMK) BINUS University',
    period: 'Nov 2024 — Feb 2026',
    place: 'Jakarta, Indonesia',
    points: [
      'General Treasurer (2025/2026): managed budgeting, financial records, and reporting across seven regions',
      'Public Relations (2024/2025): managed communications with KMK members and with internal and external student organizations',
    ],
    tags: ['Budgeting', 'Financial Reporting', 'Communication'],
  },
]

// ---------------------------------------------------------------- education

export const education = {
  school: 'BINUS University',
  degree: 'Bachelor of Computer Science',
  focus: 'Intelligent Systems',
  period: 'Sept 2023 — Aug 2027 (expected)',
  gpa: '3.66 / 4.00',
}

// ---------------------------------------------------------------- frameworks

export const frameworks = [
  { name: 'SwiftUI', note: 'iOS development' },
  { name: 'WidgetKit', note: 'Lilo interactive widget' },
  { name: 'AppIntents', note: 'Lilo widget nudges' },
  { name: 'ARKit', note: 'ARsemble' },
  { name: 'CoreML', note: 'machine learning' },
  { name: 'Vision', note: 'computer vision' },
  { name: 'Speech', note: 'speech recognition' },
  { name: 'FoundationModels', note: 'on-device AI · Hello Greta' },
  { name: 'SwiftData', note: 'data persistence' },
  { name: 'AVFoundation', note: 'Cronch audio' },
]

export const toolGroups = [
  {
    label: 'iOS',
    value:
      'Swift · SwiftUI · UIKit · WidgetKit · App Intents · APNs · ARKit · Core ML · Vision · Speech · Foundation Models · SwiftData · AVFoundation',
  },
  {
    label: 'Data, AI & machine learning',
    value:
      'Python · SQL · Excel · pandas · NumPy · scikit-learn · XGBoost · TensorFlow · OpenCV · NLP · LLM · RAG',
  },
  {
    label: 'Web & backend',
    value:
      'React.js · Vite · Tailwind CSS · JavaScript · Flask · Laravel · MySQL · Supabase · Cloudflare R2',
  },
  {
    label: 'Product, tools & practices',
    value:
      'PRD & SDD · System design · Xcode · Git · GitHub · Figma · Jira · Mixpanel · MVVM · Swift Concurrency · User Testing · Human Interface Guidelines',
  },
]

// ---------------------------------------------------------------- approach

export const steps = [
  {
    n: '01',
    title: 'Understand',
    body:
      'Understand the problem, the users, and the context before deciding what to build.',
  },
  {
    n: '02',
    title: 'Explore',
    body:
      'Explore different ideas and prototype the approaches that could solve the problem.',
  },
  {
    n: '03',
    title: 'Build',
    body:
      'Turn the chosen idea into a working product while keeping the implementation structured and maintainable.',
  },
  {
    n: '04',
    title: 'Test',
    body:
      'Put the product in front of users and use their feedback to identify what works and what needs improvement.',
  },
  {
    n: '05',
    title: 'Iterate',
    body:
      'Refine the product based on what I learn and carry those lessons into the next project.',
  },
]

// ---------------------------------------------------------------- testimonials
//
// CURRENTLY OFF. The section is hidden until real quotes exist.
// To turn it back on: fill in quote/name/role below, rename
// src/components/Testimonials.jsx.unused back to .jsx, then re-add the
// import and <Testimonials /> to src/App.jsx (between Approach and Contact).

export const testimonials = {
  intro: 'What people who worked with me say.',
  items: [
    {
      id: 'mentor',
      quote: '',
      name: '',
      role: '',
      ask: 'An Apple Developer Academy mentor',
      hint:
        'A quote about your technical growth, problem solving, collaboration, or response to feedback.',
    },
    {
      id: 'teammate',
      quote: '',
      name: '',
      role: '',
      ask: 'A project teammate',
      hint:
        'A quote about what it is like working with you during development, collaboration, or problem solving.',
    },
    {
      id: 'supervisor',
      quote: '',
      name: '',
      role: '',
      ask: 'Your research supervisor',
      hint:
        'A quote about your research process, technical rigor, or ability to work independently.',
    },
  ],
}