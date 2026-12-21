export const PROFILE = {
  name: 'Altamas Ansari',
  firstName: 'Altamas',
  lastName: 'Ansari',
  initials: 'AA',
  photo: '/altamas-photo.jpg',
  headlineRoles: [
    'Full Stack Developer',
    'Software Developer',
    'System Designer',

    
  ],
  tagline:
    'Building fast, modern web applications with React.js, JavaScript, and Tailwind CSS—backed by strong fundamentals in DBMS, System Design, and clean software engineering.',
  location: ' Varanasi, India',
  phone: '+91 6307824952',
  phoneHref: 'tel:+916307824952',
  email: 'altamas1012@gmail.com',
  linkedin: 'https://www.linkedin.com/in/altamasansari/',
  github: 'https://github.com/Altamas1012',
  status: 'Available for Internships & Projects',
};

export const STATS = [
  {
    value: 3.7,
    decimals: 1,
    suffix: '/4.0',
    label: 'Academic GPA',
    sub: 'BCA at MGKVP',
  },
  {
    value: 92,
    decimals: 0,
    suffix: '%',
    label: 'CNN Accuracy',
    sub: '10-class image dataset',
  },
  {
    value: 25,
    decimals: 0,
    suffix: '%',
    label: 'Faster APIs',
    sub: 'Query optimization impact',
  },
  {
    value: 90,
    decimals: 0,
    suffix: '%',
    label: 'Test Coverage',
    sub: 'Raised from 60% via unit tests',
  },
];

export const MARQUEE_ROW_1 = [
  { label: 'JavaScript', logo: 'javascript' },
  { label: 'React.js', logo: 'react' },
  { label: 'HTML5', logo: 'html5' },
  { label: 'CSS3', logo: 'css3' },
  { label: 'Tailwind CSS', logo: 'tailwind' },
  { label: 'DBMS', logo: 'dbms' },
  { label: 'System Design', logo: 'system-design' },
  { label: 'Web Applications', logo: 'web-apps' },
];

export const MARQUEE_ROW_2 = [
  { label: 'DSA', logo: 'dsa' },
  { label: 'Operating Systems', logo: 'os' },
  { label: 'Web Development', logo: 'web-dev' },
  { label: 'App Development', logo: 'app-dev' },
  // { label: 'Cloud Computing', logo: 'cloud' },
  // { label: 'CNN / Deep Learning', logo: 'cnn' },
];

export const SKILLS = [
  {
    name: 'JavaScript',
    logo: 'javascript',
    category: 'Frontend',
    level: 90,
    description: 'ES6+, async/await, DOM logic, and interactive web functionality.',
  },
  {
    name: 'React.js',
    logo: 'react',
    category: 'Frontend',
    level: 88,
    description: 'Reusable component architecture, hooks, state management, and dashboards.',
  },
  {
    name: 'HTML5',
    logo: 'html5',
    category: 'Frontend',
    level: 95,
    description: 'Semantic markup, accessible document structure, and SEO foundations.',
  },
  {
    name: 'CSS3',
    logo: 'css3',
    category: 'Frontend',
    level: 90,
    description: 'Flexbox, Grid, responsive layouts, and smooth GPU animations.',
  },
  {
    name: 'Tailwind CSS',
    logo: 'tailwind',
    category: 'Frontend',
    level: 92,
    description: 'Utility-first styling, rapid UI design systems, and crisp dark themes.',
  },
  {
    name: 'DBMS',
    logo: 'dbms',
    category: 'Backend & Systems',
    level: 84,
    description: 'Relational database modeling, SQL queries, indexing, and optimization.',
  },
  {
    name: 'System Design',
    logo: 'system-design',
    category: 'Backend & Systems',
    level: 78,
    description: 'Modular architecture, API scaling, performance tuning, and reliability.',
  },
  {
    name: 'Web Applications',
    logo: 'web-apps',
    category: 'Backend & Systems',
    level: 89,
    description: 'Full-stack platforms built for real users and day-to-day workflows.',
  },
  {
    name: 'DSA',
    logo: 'dsa',
    category: 'Backend & Systems',
    level: 86,
    description: 'Data Structures & Algorithms problem-solving and weekly lab mentoring.',
  },
  {
    name: 'Operating Systems',
    logo: 'os',
    category: 'Backend & Systems',
    level: 80,
    description: 'Processes, memory management, scheduling, and core OS concepts.',
  },
  {
    name: 'Web Development',
    logo: 'web-dev',
    category: 'Interests',
    level: 94,
    description: 'Modern full-stack web experiences, motion UI, and clean UX design.',
  },
  {
    name: 'App Development',
    logo: 'app-dev',
    category: 'Interests',
    level: 75,
    description: 'Building smooth mobile applications and intuitive cross-platform UIs.',
  },

  
];

export const PROJECTS = [
  {
    id: 'mgkvp-material',
    index: '01',
    title: 'MGKVP Material Website',
    subtitle: 'Full-Stack Academic Resource Platform',
    type: 'mgkvp',
    tags: ['React.js', 'JavaScript', 'HTML5', 'Tailwind CSS'],
    summary:
      'Built a full-stack web application adopted by multiple users to organize, discover, and access academic study materials effortlessly.',
    highlights: [
      'Designed a clean, responsive student-focused interface with React.js and Tailwind CSS.',
      'Structured dynamic navigation and material discovery for quick semester-wise access.',
      'Adopted by multiple users seeking centralized course resources in one fast platform.',
    ],
    metrics: [
      { label: 'Stack', value: 'Full-Stack' },
      { label: 'Adoption', value: 'Multi-User' },
      { label: 'UI Framework', value: 'React + Tailwind' },
    ],
    githubUrl: 'https://github.com/Altamas1012',
  },
  {
    id: 'image-classification',
    index: '02',
    title: 'Image Classification Model',
    subtitle: 'Convolutional Neural Network (CNN)',
    type: 'cnn',
    tags: [ 'Deep Learning', 'Computer Vision', '10-Class Dataset'],
    summary:
      'Trained a Convolutional Neural Network achieving 92% classification accuracy across a 10-class image dataset.',
    highlights: [
      'Engineered an end-to-end training and evaluation pipeline for multi-class image recognition.',
      'Optimized model generalization across 10 distinct image categories.',
      'Validated strong predictive performance with 92% overall accuracy.',
    ],
    metrics: [
      { label: 'Accuracy', value: '92%' },
      { label: 'Classes', value: '10 Categories' },
      { label: 'Architecture', value: 'CNN' },
    ],
    githubUrl: 'https://github.com/Altamas1012',
  },
];

export const EXPERIENCE = [
  {
    role: 'Frontend Developer',
    organization: 'Code Alpha LTD',
    period: '15 Dec 2026 – 15 jun 2026',
    location: 'Lucknow , UP, India',
    kind: 'Internship',
    bullets: [
      'Built an internal dashboard feature in React used by 40+ support agents.',
      'Personal Portfolio',
      'E-Commerce Web',
    ],
    impacts: ['React.Js', 'API', 'JavaScript','HTML5','Telwind CSS'],
  },
 
  {
    role: 'Web Developement',
    organization: 'Free Reliancer',
    period: '2025 – 2026',
    location: 'Home',
    kind: 'Leadership',
    bullets: [
      'Coordinate a 1,200-attendee hackathon, managing a 6-person logistics team.',
    ],
    impacts: ['Frontend','Rest APIs'],
  },

    {
    role: 'Software Developer',
    organization: 'Home',
    period: '1 Aug 2025 – Present',
    location: 'Home',
    kind: 'Leadership',
    bullets: [
      'Coordinate a 1,200-attendee hackathon, managing a 6-person logistics team.',
    ],
    impacts: ['Ai Tools','Cloud','GPT-6','System Design'],
  },
  
];

export const EDUCATION = {
  institution: 'Mahatma Gandhi Kashi Vidhyapeeth (MGKVP)',
  campus: 'Gangapur Campus (MGKVP)',
  degree: 'Bachelor of Computer Application (BCA)',
  gpa: 8.3,
  maxGpa: 10,
  graduation: 'Expected Graduation: 2028',
  currentStatus: 'Pursuing',
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Databases',
    'Web Development',
  ],
};
