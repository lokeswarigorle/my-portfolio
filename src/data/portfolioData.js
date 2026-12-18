/**
 * Centralized Portfolio Data for Lokeswari Gorle
 * --------------------------------------------------------------------
 * Edit this single file to update:
 *  - Profile picture path (replace public/assets/images/profile.jpg)
 *  - Resume PDF path (place your real PDF in public/assets/resume/)
 *  - LinkedIn & LeetCode URLs
 *  - Project GitHub / live URLs & screenshots
 *  - Certification verification URLs
 *  - Contact form endpoint (optional Formspree / backend URL)
 *
 * NOTE: Strictly aligned with verified resume information.
 * Do not add unsupported technologies, dates, metrics, or fake links.
 */

export const PERSONAL_INFO = {
  initials: 'LG',
  fullName: 'Lokeswari Gorle',
  firstName: 'Lokeswari',
  lastName: 'Gorle',
  headline: 'Aspiring Software Engineer',
  subHeadline: 'Python Developer | Django | SQL | React.js',
  heroIntro:
    'Passionate Computer Science graduate interested in building practical software solutions using Python, Django, databases, and modern web technologies.',
  summary:
    'Motivated Computer Science graduate with a strong foundation in Python programming, Object-Oriented Programming, SQL, Data Structures, and Software Development Life Cycle. Skilled in developing, debugging, testing, and maintaining software applications using Python, Django, and MySQL. Possess strong analytical thinking, problem-solving, and teamwork abilities. Interested in building reliable, scalable, and efficient software solutions while continuously enhancing technical expertise.',
  location: 'India',
  email: 'lokeswarigorla31@gmail.com',
  phone: '+91 9948112697',
  phoneHref: '+919948112697',
  profileImage: '/assets/images/profile.jpg',
  // Place your real resume PDF at public/assets/resume/Lokeswari_Gorle_Resume.pdf
  resumeUrl: '/assets/resume/Lokeswari_Gorle_Resume.pdf',
  resumeFileName: 'Lokeswari_Gorle_Resume.pdf',
  social: {
    github: 'https://github.com/lokeswarigorle',
    // Replace empty string with your actual LinkedIn profile URL
    linkedin: 'https://www.linkedin.com/in/gorle-lokeswari-0a588a259',
    // Replace empty string with your actual LeetCode profile URL
    leetcode: '',
  },
  // Optional: set a real Formspree / Web3Forms / backend endpoint URL to enable direct POST submission.
  // When empty, the contact form validates inputs and opens a pre-filled mailto: draft honestly.
  contactFormEndpoint: '',
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'degree',
    label: 'B.Tech Graduate',
    detail: 'Computer Science & Engineering',
    icon: 'graduation',
  },
  {
    id: 'year',
    label: '2026 Graduate',
    detail: 'Class of 2022–2026',
    icon: 'calendar',
  },
  {
    id: 'cgpa',
    label: 'CGPA 8.12/10',
    detail: 'JNTUK Affiliated',
    icon: 'award',
  },
  {
    id: 'role',
    label: 'Python Developer',
    detail: 'Django • SQL • React.js',
    icon: 'code',
  },
];

export const ABOUT_PARAGRAPHS = [
  'I am a Computer Science and Engineering graduate from SRK Institute of Technology, Vijayawada (Class of 2026, CGPA 8.12/10), with a focused interest in software engineering and backend-driven web application development.',
  'My core strengths lie in Python programming, Object-Oriented Programming, Data Structures, SQL, and building structured applications with Django and MySQL. I enjoy writing clean, readable code, tracing issues methodically during debugging, and testing application workflows to ensure reliability.',
  'Through academic projects and virtual internships, I have gained practical exposure to web development, database design, NLP and AI/ML fundamentals, and collaborative version control using Git and GitHub. My goal is to begin my career as a Software Engineer where I can contribute to dependable software products and keep growing my engineering depth.',
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used for application logic, querying, and interactivity.',
    accent: 'blue',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'SQL', icon: 'sql' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    description: 'Backend APIs, MVC architecture, and modern component-based UI.',
    accent: 'violet',
    skills: [
      { name: 'Django', icon: 'django' },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    description: 'Clean, semantic, and responsive web interfaces across screen sizes.',
    accent: 'cyan',
    skills: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational schema design, querying, and cloud document storage.',
    accent: 'blue',
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Firebase Firestore', icon: 'firebase' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Version control, repository collaboration, and code editing workflow.',
    accent: 'cyan',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
  {
    id: 'dev-practices',
    title: 'Software Development',
    description: 'Day-to-day application building, verification, and maintenance workflows.',
    accent: 'blue',
    skills: [
      { name: 'CRUD Operations', icon: 'database' },
      { name: 'RESTful APIs', icon: 'api' },
      { name: 'Database Design', icon: 'schema' },
      { name: 'Testing', icon: 'test' },
      { name: 'Debugging', icon: 'bug' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    description: 'Foundational principles that guide reliable, maintainable software engineering.',
    accent: 'violet',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', icon: 'oop' },
      { name: 'Data Structures and Algorithms (DSA)', icon: 'dsa' },
      { name: 'Problem Solving', icon: 'problem' },
      { name: 'Exception Handling', icon: 'shield' },
      { name: 'Software Development Life Cycle (SDLC)', icon: 'sdlc' },
      { name: 'Debugging and Troubleshooting', icon: 'bug' },
      { name: 'Software Design Principles', icon: 'layers' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'smart-lost-found',
    index: '01',
    title: 'Smart Lost and Found Management System',
    category: 'Full-Stack Web Application',
    previewType: 'lost-found',
    shortDescription:
      'Developed a web-based application to manage lost and found items efficiently. The system helps organize item information and supports the management of lost and found records.',
    fullDescription:
      'A web-based management platform built with Python, Django, and MySQL to streamline the reporting, organization, and tracking of lost and found items. The application pairs structured relational storage with clean HTML, CSS, and JavaScript interfaces, including image uploads for easier item identification.',
    technologies: ['Python', 'Django', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Developed backend functionalities using Python and Django.',
      'Integrated MySQL database for storing and retrieving item information.',
      'Designed user-friendly interfaces using HTML, CSS, and JavaScript.',
      'Implemented image uploading and item information management.',
      'Organized lost and found item information.',
    ],
    // Add your actual repository or live demo URLs when available
    githubUrl: '',
    liveUrl: '',
    screenshot: '',
  },
  {
    id: 'question-paper-blockchain',
    index: '02',
    title: 'Intelligent Question Paper Generator Using Blockchain Technology',
    category: 'AI, NLP & Integrity System',
    previewType: 'blockchain-qpg',
    shortDescription:
      'Developed an automated question paper generation system using Artificial Intelligence and Natural Language Processing techniques.',
    fullDescription:
      'An academic automation system that applies NLP techniques and Bloom’s Taxonomy categorization to organize questions by learning level and generate structured PDF question papers. Firebase Firestore stores question banks and application data, while SHA-256 hashing provides document integrity verification and tamper detection.',
    technologies: [
      'Python',
      'Natural Language Processing (NLP)',
      'Blockchain',
      'Firebase Firestore',
      'SHA-256',
      'ReportLab',
    ],
    features: [
      'Implemented Bloom\'s Taxonomy-based question categorization.',
      'Organized questions according to different learning levels.',
      'Integrated Firebase Firestore for storing question banks and application data.',
      'Implemented SHA-256 hashing for document integrity and tamper detection.',
      'Generated downloadable question papers in PDF format.',
    ],
    githubUrl: '',
    liveUrl: '',
    screenshot: '',
  },
  {
    id: 'inventory-management',
    index: '03',
    title: 'Inventory Management System',
    category: 'Database & CRUD Application',
    previewType: 'inventory',
    shortDescription:
      'Developed a web-based inventory management application to manage products, stock levels, and sales records efficiently.',
    fullDescription:
      'A web-based inventory application built with Python and MySQL for organizing product catalogs, monitoring stock levels, and maintaining sales records. It supports complete CRUD workflows through a responsive HTML5 and CSS3 interface, with tested application modules for reliable day-to-day operation.',
    technologies: ['Python', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Developed application functionalities using Python.',
      'Implemented CRUD operations to add, view, update, and delete product records.',
      'Integrated MySQL database for storing, retrieving, updating, and managing application data.',
      'Designed a responsive user interface using HTML5 and CSS3.',
      'Tested application modules to improve reliability.',
    ],
    githubUrl: '',
    liveUrl: '',
    screenshot: '',
  },
];

export const INTERNSHIPS = [
  {
    id: 'google-aiml',
    role: 'Google AI-ML Virtual Internship',
    organization: 'AICTE EduSkills',
    type: 'Virtual Internship',
    icon: 'brain',
    responsibilities: [
      'Gained practical exposure to Artificial Intelligence and Machine Learning using Google Cloud tools.',
      'Applied Python to build and evaluate basic AI/ML models for image classification and NLP tasks.',
    ],
    tags: ['Python', 'AI / ML', 'NLP', 'Google Cloud Tools'],
  },
  {
    id: 'google-genai',
    role: 'Google Cloud Generative AI Virtual Internship',
    organization: 'AICTE EduSkills',
    type: 'Virtual Internship',
    icon: 'sparkles',
    responsibilities: [
      'Explored Generative AI concepts and applications using Google Cloud.',
      'Developed practical knowledge of AI-powered content generation and software development workflows.',
    ],
    tags: ['Generative AI', 'Google Cloud', 'AI Workflows'],
  },
  {
    id: 'software-dev-intern',
    role: 'Software Development Intern',
    // Leave blank unless verified from resume to avoid inventing company names
    organization: '',
    type: 'Internship',
    icon: 'terminal',
    responsibilities: [
      'Assisted in developing and testing software applications using Python and C.',
      'Worked on debugging, troubleshooting, and improving code functionality.',
      'Applied Data Structures and Algorithms to solve programming problems.',
      'Used Git and GitHub for source code management.',
    ],
    tags: ['Python', 'C', 'DSA', 'Debugging', 'Git & GitHub'],
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science and Engineering',
    institution: 'SRK Institute of Technology, Vijayawada',
    affiliation: 'Jawaharlal Nehru Technological University Kakinada (JNTUK)',
    duration: '2022–2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.12/10',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'vcube-python',
    title: 'Python Programming',
    issuer: 'VCube Software Solutions Pvt. Ltd.',
    icon: 'python',
    accent: 'blue',
    // Add actual certificate URL if available
    certificateUrl: '',
  },
  {
    id: 'hackerrank-python',
    title: 'Python Programming',
    issuer: 'HackerRank Engineering / Coursera',
    icon: 'python',
    accent: 'cyan',
    certificateUrl: '',
  },
  {
    id: 'coursera-dsa',
    title: 'Data Structures and Algorithms',
    issuer: 'Coursera',
    icon: 'dsa',
    accent: 'violet',
    certificateUrl: '',
  },
  {
    id: 'cisco-js',
    title: 'JavaScript Essentials 1',
    issuer: 'Cisco Networking Academy',
    icon: 'javascript',
    accent: 'blue',
    certificateUrl: '',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'coding-practice',
    title: 'Consistent Problem Solving',
    description: 'Solved 30+ coding problems on LeetCode and HackerRank.',
    icon: 'code',
  },
  {
    id: 'tech-events',
    title: 'Technical Event Participation',
    description: 'Participated in college-level technical events and activities.',
    icon: 'compass',
  },
  {
    id: 'project-presentations',
    title: 'Academic Project Presentations',
    description: 'Presented academic projects and explained technical concepts.',
    icon: 'presentation',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning Mindset',
    description: 'Demonstrated consistent learning through coding practice.',
    icon: 'trending',
  },
  {
    id: 'teamwork',
    title: 'Collaboration & Communication',
    description: 'Actively participated in group discussions and team activities.',
    icon: 'users',
  },
];
