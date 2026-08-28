// All page content lives here. Edit this file, not the components.

export const profile = {
  name: 'Catherine Danielle',
  role: 'iOS Developer',
  status: 'Open to iOS Developer & IT Consulting opportunities',
  greeting: 'Hello World!',
  headline: "I build software to solve problems that matter.",
  bio:
    "Computer Science student at BINUS University and Apple Developer Academy participant. I build iOS applications with Swift and SwiftUI, while also exploring AI, web development, and data-driven solutions. I enjoy turning problems into practical products through research, prototyping, development, and iteration.",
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
      label: 'CV — IT Consultant',
      file: '/CV-IT-Consultant.pdf',
    },
    {
      label: 'CV — iOS Engineer',
      file: '/CV-iOS-Engineering.pdf',
    },
  ],
}

// ---------------------------------------------------------------- projects

// The rails, in order. `key` must match a project's `category`.
// A rail with no matching projects is skipped, so nothing renders empty.
// Screenshot frame is 992 x 496 CSS px (2:1). Export at 2x — 1984 x 992 —
// and put the file in public/shots/. Then set `image` on the project below.
// imageFit: 'cover' (default, crops to fill) or 'contain' (fits whole image).

export const projectGroups = [
  { key: 'application', heading: 'Applications' },
  { key: 'web-ai', heading: 'Web & AI' },
]


export const projects = [
  // ================================================================ APPLICATION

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
    links: { repo: ''},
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
    links: { repo: ''},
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
    links: { repo: ''},
  },

  {
    id: 'cronch',
    ext: '.xcodeproj',
    category: 'application',
    summary:
      'An ASMR application designed around satisfying interactions, sound, and animation.',
    file: 'Cronch',
    meta: 'iOS · ASMR · interaction',
    title: 'Cronch',
    body:
      'Cronch is an ASMR iOS application focused on creating satisfying interactions through sound, animation, and visual feedback. The project explores how interaction details and animation can shape the overall experience of a mobile application.',
    tags: ['SwiftUI', 'Animation', 'AVFAudio'],
    shot: 'The main Cronch interaction',
    image: '/CRONCH.png',
    links: { repo: ''},
  },

  // ================================================================ WEB & AI

  {
    id: 'lens',
    ext: '.web',
    category: 'web-ai',
    summary:
      'A logistics web platform that combines route optimization with cargo freshness monitoring.',
    file: 'LENS',
    meta: 'Web · logistics · optimization',
    title: 'LENS',
    body:
      'LENS is a logistics web platform designed to support cold-chain transportation decisions. It combines route optimization with cargo freshness monitoring, helping users consider both delivery routes and the potential impact of transportation conditions on cargo quality. The project brings logistics data and decision-making into a single web interface.',
    tags: ['React.js', 'Tailwind CSS', 'Python'],
    shot: 'The LENS logistics dashboard',
    image: '/LENS.png',
    shotShape: 'wide',
    links: { repo: ''},
  },

  {
    id: 'ai-sales-assistant',
    ext: '.ai',
    category: 'web-ai',
    summary:
      'An AI-powered sales assistant that uses LLM and RAG to help respond to customer conversations through WhatsApp.',
    file: 'AISalesAssistant',
    meta: 'AI · LLM · RAG · WhatsApp',
    title: 'AI Sales Assistant',
    body:
      'AI Sales Assistant is an AI-powered chatbot designed to support sales conversations through WhatsApp. It uses a Large Language Model combined with Retrieval-Augmented Generation (RAG) to provide responses based on relevant business information. The system is designed to help handle customer questions and repetitive conversations more efficiently.',
    tags: ['Python', 'LLM', 'RAG', 'NLP'],
    shot: 'The AI Sales Assistant WhatsApp conversation',
    image: '',
    links: { repo: ''},
  },

  {
    id: 'nyenyakin',
    ext: '.web',
    category: 'web-ai',
    summary:
      'A web-based AI application designed to provide an interactive experience through intelligent assistance.',
    file: 'Nyenyakin',
    meta: 'Web · AI',
    title: 'Nyenyakin',
    body:
      'Nyenyakin is a web-based AI application that combines a web interface with AI-powered functionality. The project explores how AI can be integrated into a web product to create a more interactive and useful user experience.',
    tags: ['React.js', 'Python', 'AI'],
    shot: 'The Nyenyakin web interface',
    image: '/Nyenyakin.png',
    links: { repo: ''},
  },
]

// ---------------------------------------------------------------- experience

export const experience = [
  {
    id: 'academy',
    role: 'Apple Developer Academy Participant',
    org: 'Apple Developer Academy @ BINUS',
    period: '2026 — Present',
    place: 'Tangerang, Indonesia',
    points: [
      'Develop iOS applications using Swift and SwiftUI through individual and team-based challenges',
      'Work with Apple frameworks including ARKit, Core ML, Vision, Speech, WidgetKit, Foundation Models, SwiftData, and AVFAudio',
      'Collaborate across research, ideation, design, development, testing, and iteration',
      'Participate in mentoring, code audits, design audits, and technical discussions throughout the development process',
    ],
    tags: ['Swift', 'SwiftUI', 'iOS', 'ARKit', 'CoreML'],
  },

  {
    id: 'tutor',
    role: 'Part-time Tutor',
    org: "The Children's House · Happypods Learning Centre",
    period: 'Jan 2025 — Present',
    place: 'Jakarta, Indonesia',
    points: [
      'Teach Mathematics, English, and Physics to students with different learning needs',
      'Explain complex concepts through structured and easy-to-understand approaches',
      'Track student progress and communicate learning development with parents',
    ],
    tags: ['Communication', 'Teaching', 'Problem Solving'],
  },

  {
    id: 'kmk',
    role: 'General Treasurer',
    org: 'Keluarga Mahasiswa Katolik, BINUS University',
    period: 'Nov 2024 — Feb 2026',
    place: 'Jakarta, Indonesia',
    points: [
      'Managed budgeting, financial records, and financial reporting for organizational activities',
      'Served as treasurer for the Celestial Quest event',
      'Supported fundraising activities for the Story of Love community program',
    ],
    tags: ['Budgeting', 'Financial Management', 'Coordination'],
  },

  {
    id: 'tfi',
    role: 'Volunteer Teacher',
    org: 'Mengajar PAUD, TFI',
    period: 'Oct 2023 — Dec 2023',
    place: 'Jakarta, Indonesia',
    points: [
      'Taught early reading and writing in Indonesian and English to children aged 4–6',
      'Collaborated with a team of five volunteers to prepare and deliver learning activities',
    ],
    tags: ['Teaching', 'Volunteering', 'Communication'],
  },
]

// ---------------------------------------------------------------- education

export const education = {
  school: 'BINUS University',
  degree: 'Bachelor of Computer Science',
  focus: 'Intelligent Systems',
  period: 'Sept 2023 — Present',
  gpa: '3.71 / 4.00',
}

// ---------------------------------------------------------------- frameworks

export const frameworks = [
  { name: 'SwiftUI', note: 'iOS development' },
  { name: 'ARKit', note: 'ARsemble' },
  { name: 'Core ML', note: 'machine learning' },
  { name: 'Vision', note: 'computer vision' },
  { name: 'Speech', note: 'speech recognition' },
  { name: 'Foundation Models', note: 'on-device AI' },
  { name: 'WidgetKit', note: 'Home Screen widgets' },
  { name: 'SwiftData', note: 'data persistence' },
  { name: 'AVFAudio', note: 'audio interaction' },
]

export const toolGroups = [
  {
    label: 'iOS',
    value:
      'Swift · SwiftUI · UIKit · ARKit · Core ML · Vision · Speech · Foundation Models · WidgetKit · SwiftData · AVFAudio',
  },
  {
    label: 'AI & machine learning',
    value:
      'Python · TensorFlow · Scikit-learn · OpenCV · Pandas · NumPy · NLP · LLM · RAG',
  },
  {
    label: 'Web development',
    value:
      'React.js · Tailwind CSS · JavaScript · Laravel · Flask · MySQL',
  },
  {
    label: 'Tools & practices',
    value:
      'Xcode · Git · GitHub · Figma · MVVM · Swift Concurrency · User Testing · Human Interface Guidelines',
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