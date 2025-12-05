// Personal Information
export const PERSONAL_INFO = {
  firstName: 'Sashin',
  lastName: 'Agrawal',
  title: 'Lead Software Engineer',
  company: 'EPAM Systems',
  yearsExperience: '10',
  tagline: 'Transforming legacy systems into modern cloud-native solutions.',
  email: 'sashin.agrawal1@gmail.com',
  phone: '+91-7415889908',
  location: 'Hyderabad, India',
  status: 'Open to opportunities',
  responseTime: '< 24 hours',
  objective: 'Result oriented and dedicated for work deadlines and introducing new changes leading to betterment of project and self.',
};

// Social Links
export const SOCIAL_LINKS = {
  github: 'https://github.com/sashinagrawal',
  linkedin: 'https://linkedin.com/in/sashinagrawal',
  email: `mailto:${PERSONAL_INFO.email}`,
};

// Navigation Links
export const NAV_LINKS = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

// About Section
export const ABOUT = {
  intro: `With ${PERSONAL_INFO.yearsExperience} years of experience transforming legacy applications into modern microservices and cloud-native solutions.`,
  description: `Currently at S&P Global (via EPAM), leading migration of JSF-based UIs to Micro-frontends using ReactJs. Experienced in full-stack development across Finance, Insurance, and Supply Chain domains with expertise in Java, Spring ecosystem, and modern frontend frameworks.`,
  highlights: [
    '🚀 Legacy to Microservices transformation specialist',
    '🤖 GenAI adoption using GitHub Copilot (Agentic Mode)',
    '🏆 EPAM Impact Award recipient (CEO Award 2022, 2024)',
    '👥 Led cross-functional teams & mentored freshers',
  ],
};

// Stats
export const STATS = [
  { icon: 'Code2', value: '10', label: 'Years Experience' },
  { icon: 'Building', value: '3', label: 'Companies' },
  { icon: 'Rocket', value: '8+', label: 'Major Projects' },
  { icon: 'Award', value: '6+', label: 'Awards' },
];

// Experience
export const EXPERIENCES = [
  {
    id: 1,
    role: 'Lead Software Engineer',
    company: 'EPAM Systems',
    client: 'S&P Global - Ratings Domain',
    location: 'Hyderabad, India',
    period: 'Jul 2023 - Present',
    description: 'Leading transformation of legacy applications to modern microservices architecture.',
    highlights: [
      'Transforming legacy JSF-based UI to Micro-frontends (MFEs) using ReactJs',
      'Integration with REST, SOAP APIs, Kafka, ActiveMQ, OpenSearch, Kong Gateway',
      'Extensively utilizing GenAI with GitHub Copilot (Agentic Mode)',
      'Working with Pega for business process management',
    ],
    tech: ['ReactJs', 'Microservices', 'Kafka', 'OpenSearch', 'Kong Gateway', 'Pega'],
  },
  {
    id: 2,
    role: 'Software Engineer → Lead',
    company: 'EPAM Systems',
    client: 'Broadridge - ABPM',
    location: 'India',
    period: 'Nov 2020 - Jun 2023',
    description: 'Individual contributor with ad-hoc Scrum Master and Team Lead responsibilities during transitions.',
    highlights: [
      'Led development of 2-Factor Authentication module with Twilio OTP/Push notifications',
      'Developed UI Reports & dashboards using Angular 8 and Unqork',
      'Migrated application from Alfresco to Camunda BPMN',
      'Transformed application to cloud-native architecture with JWT authorization',
    ],
    tech: ['Angular 8', 'GraphQL', 'Camunda', 'JWT', 'Unqork', 'Twilio'],
  },
  {
    id: 3,
    role: 'Associate (Projects)',
    company: 'Cognizant',
    client: 'CCC Insurance',
    location: 'India',
    period: 'Jul 2019 - Nov 2020',
    description: 'Full Stack Engineer developing microservices and frontend applications.',
    highlights: [
      'Completed Full Stack Engineer certification',
      'Developed E2E functionality with microservice backend and VueJs',
      'Built admin portal integrated with Salesforce through Apache Kafka',
      'Implemented microservices with Eureka Server, Netflix Zuul Gateway',
    ],
    tech: ['VueJs', 'Microservices', 'Kafka', 'Eureka', 'Netflix Zuul', 'Salesforce'],
  },
  {
    id: 4,
    role: 'Systems Engineer',
    company: 'Tata Consultancy Services',
    client: 'Wincanton Logistics',
    location: 'India',
    period: 'Feb 2019 - Jul 2019',
    description: 'Led a team of 7 freshers to deliver admin modules for logistics platform.',
    highlights: [
      'Led team of 7 freshers for admin module development',
      'Designed and executed screen designs and DB designs',
      'Delivered user-friendly configuration screens on time',
    ],
    tech: ['Java', 'Spring', 'Oracle', 'JSP'],
  },
  {
    id: 5,
    role: 'Systems Engineer',
    company: 'Tata Consultancy Services',
    client: 'Weatherford Drilling & Bayer Pharma',
    location: 'India',
    period: 'Nov 2015 - Feb 2019',
    description: 'Developed Supply Chain Management products including e-Tender, Purchase Order, Contract, and Vendor Portal modules.',
    highlights: [
      'Built e-tendering application with multi-lingual support',
      'Integrated Vendor Portal using REST APIs (Consumer & Producer)',
      'Implemented ActiveMQ for vendor notifications via mail',
      'JWT Token authentication, Swagger UI documentation',
    ],
    tech: ['Java', 'Spring', 'ActiveMQ', 'JWT', 'REST APIs', 'Oracle'],
  },
];

// Skills
export const SKILL_CATEGORIES = [
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Java 8 / Spring Boot', level: 95 },
      { name: 'Spring Cloud / Microservices', level: 92 },
      { name: 'GraphQL / gRPC', level: 85 },
      { name: 'Kafka / ActiveMQ', level: 88 },
      { name: 'REST / SOAP APIs', level: 95 },
    ],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'ReactJs', level: 88 },
      { name: 'Angular', level: 85 },
      { name: 'VueJs', level: 80 },
      { name: 'Micro-frontends (MFE)', level: 85 },
      { name: 'Unqork', level: 75 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: '☁️',
    skills: [
      { name: 'AWS Services', level: 82 },
      { name: 'Docker / Kubernetes', level: 85 },
      { name: 'Helm Charts', level: 78 },
      { name: 'Kong Gateway', level: 80 },
      { name: 'CI/CD Pipelines', level: 85 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    skills: [
      { name: 'Camunda / Alfresco BPMN', level: 88 },
      { name: 'GenAI / GitHub Copilot', level: 85 },
      { name: 'RDBMS / MongoDB', level: 90 },
      { name: 'OpenSearch / Elasticsearch', level: 80 },
      { name: 'SAST / DAST Tools', level: 78 },
    ],
  },
];

export const TOOLS = [
  'Git', 'Maven', 'Gradle', 'Jenkins', 'SonarQube', 'Postman',
  'IntelliJ IDEA', 'VS Code', 'Swagger', 'Pega', 'SAFe', 'Agile'
];

// Awards
export const AWARDS = [
  { title: 'EPAM Impact Award', issuer: 'CEO', year: '2022, 2024' },
  { title: 'Quarterly Awards', issuer: 'EPAM Systems', year: 'Multiple' },
  { title: 'Pat on Back Awards', issuer: 'EPAM Systems', year: 'Multiple' },
  { title: 'Spot Award, Employee of Month/Quarter', issuer: 'TCS', year: '2015-2019' },
];

// Education
export const EDUCATION = {
  degree: 'B. Tech.',
  institution: 'SSIPMT, Raipur',
  period: '2011 - 2015',
  percentage: '81.2%',
};

// Domains
export const DOMAINS = ['Finance (S&P Global)', 'Insurance', 'Supply Chain', 'Logistics', 'Pharma'];
