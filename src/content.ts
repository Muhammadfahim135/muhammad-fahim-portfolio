/**
 * Single source of truth for everything the site says about Muhammad Fahim.
 * Facts come from documents/Muhammad_Fahim_CV.docx, the certificates and
 * public GitHub repositories. Update the CV first, then this file.
 */

export interface SkillGroup {
  id: string;
  name: string;
  /** How the group is labelled when it appears as a line of the CV. */
  cvLabel: string;
  skills: string[];
}

export interface Certificate {
  id: 'developershub' | 'tezhost';
  issuer: string;
  title: string;
  award: string;
  date: string;
  credentialId?: string;
  pdf: string;
}

/** A certificate anyone can check on the provider's own website. */
export interface CourseCertificate {
  id: string;
  title: string;
  provider: string;
  date: string;
  credentialId: string;
  url: string;
}

export interface Role {
  id: string;
  title: string;
  company: string;
  context: string;
  period: string;
  award: string;
  points: string[];
  certificate: Certificate['id'];
}

export interface Project {
  id: 'professor-os' | 'clinic' | 'resume-ranker' | 'paradise-nursery' | 'emotion-detector';
  name: string;
  kind: string;
  summary: string;
  /** What Muhammad Fahim is personally responsible for, when it is a team project. */
  role?: string;
  status?: string;
  features: string[];
  stack: string[];
  /** Only set when a public repository really exists. */
  repo?: string;
  /** Only set when a public deployment really exists. */
  demo?: string;
}

export const CV_PDF = '/Muhammad_Fahim_Software_Engineer_CV.pdf';

export const person = {
  name: 'Muhammad Fahim',
  title: 'Software Engineer',
  focus: 'Full Stack & Frontend Developer',
  location: 'Chakwal, Punjab, Pakistan',
  email: 'muhammadfahim802356@gmail.com',
  phone: '+92 343 5597701',
  github: 'https://github.com/Muhammadfahim135',
  githubLabel: 'github.com/Muhammadfahim135',
  linkedin: 'https://www.linkedin.com/in/muhammad-fahim-a21a83361/',
  linkedinLabel: 'linkedin.com/in/muhammad-fahim-a21a83361',
  website: 'https://muhammad-fahim-portfolio.vercel.app/',
  websiteLabel: 'muhammad-fahim-portfolio.vercel.app',
};

export const cvHeadline = 'Software Engineer, Frontend & Full Stack Development';

export const cvSummary =
  'Final-year Software Engineering student (graduating February 2027) focused on frontend development with React.js, Next.js and TypeScript, with working knowledge of Node.js and Python backends. Built a full stack clinic management system; responsible for the web frontend and Analytics Dashboard of ProfessorOS, a team final-year project. Completed two internships, with the Best Award at DevelopersHub Corporation. Looking for a junior frontend or full stack role in Islamabad (on-site or hybrid) or remote.';

export const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    name: 'Programming',
    cvLabel: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Dart', 'SQL'],
  },
  {
    id: 'frontend',
    name: 'Frontend & mobile',
    cvLabel: 'Frontend & Mobile',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3', 'Flutter'],
  },
  {
    id: 'backend',
    name: 'Backend',
    cvLabel: 'Backend',
    skills: ['Node.js', 'Express.js', 'Next.js API Routes', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'databases',
    name: 'Databases',
    cvLabel: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'Firebase (Firestore)'],
  },
  {
    id: 'ai',
    name: 'AI & data',
    cvLabel: 'AI & Data',
    skills: ['Scikit-learn', 'NLP', 'TF-IDF', 'Pandas', 'NumPy'],
  },
  { id: 'tools', name: 'Tools', cvLabel: 'Tools', skills: ['Git', 'GitHub'] },
];

export const projects: Record<Project['id'], Project> = {
  'professor-os': {
    id: 'professor-os',
    name: 'ProfessorOS',
    kind: 'AI-powered academic assessment platform',
    summary:
      'An assessment platform for Pakistani universities, being built by a student team to cover the full cycle: AI grading, feedback that explains the mark, plagiarism checks, proctoring, and analytics on the results.',
    role: 'Responsible for frontend development and the Analytics Dashboard module.',
    status: 'Team project, in development. April 2026 to February 2027.',
    features: [
      'AI grading',
      'Explainable feedback',
      'Plagiarism detection',
      'Analytics dashboard',
      'Built-in code editor',
      'AI teaching assistant',
      'Proctoring',
    ],
    stack: ['Flutter', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis'],
  },
  clinic: {
    id: 'clinic',
    name: 'Clinic Management System',
    kind: 'Full stack web app',
    summary:
      'One system for a clinic’s front desk and its doctors: patient records, appointments, visits, prescriptions and billing. Admins, doctors and receptionists each see only what their role allows.',
    features: [
      'Role limits enforced by the API, not only hidden in the interface',
      'Bills with part payments and a payment history',
      'Reports that export to CSV',
      'An audit log of staff actions',
    ],
    stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'REST APIs', 'PostgreSQL'],
    repo: 'https://github.com/Muhammadfahim135/clinic-management-system',
  },
  'resume-ranker': {
    id: 'resume-ranker',
    name: 'ResumeRanker',
    kind: 'NLP-based resume ranking system',
    summary:
      'A screening application that reads resume text and puts the candidates in order, so the strongest matches are the first ones a person looks at.',
    features: [
      'Processes raw resume text',
      'Weighs terms with TF-IDF',
      'Ranks candidates for screening',
    ],
    stack: ['Python', 'NLP', 'TF-IDF', 'Scikit-learn'],
  },
  'paradise-nursery': {
    id: 'paradise-nursery',
    name: 'Paradise Nursery',
    kind: 'React storefront',
    summary:
      'A plant shop front end with a catalogue split into four categories and a cart that keeps quantities and totals in step as you shop.',
    features: [
      'Catalogue grouped by category',
      'Cart state in Redux Toolkit',
      'Live quantities, subtotal and total',
    ],
    stack: ['React.js', 'Redux Toolkit', 'JavaScript', 'CSS', 'Vite'],
    repo: 'https://github.com/Muhammadfahim135/e-plantShopping',
  },
  'emotion-detector': {
    id: 'emotion-detector',
    name: 'Emotion Detector',
    kind: 'Flask and Watson NLP',
    summary:
      'A small Flask app that sends text to the Watson NLP emotion service and reports scores for anger, disgust, fear, joy and sadness, with error handling and unit tests.',
    features: [],
    stack: ['Python', 'Flask', 'Watson NLP'],
    repo: 'https://github.com/Muhammadfahim135/oaqjp-final-project-emb-ai',
  },
};

export const roles: Role[] = [
  {
    id: 'developershub',
    title: 'Frontend Development Intern',
    company: 'DevelopersHub Corporation',
    context: 'Virtual',
    period: 'Nov 2025 – Dec 2025',
    award: 'Best Award',
    points: [
      'Completed a six-week frontend development internship and received the Best Award for performance and technical skills.',
    ],
    certificate: 'developershub',
  },
  {
    id: 'tezhost',
    title: 'Intern',
    company: 'TezHost',
    context: 'Internship Program 2026',
    period: '2026',
    award: 'Certificate of Appreciation',
    points: ['Received a Certificate of Appreciation for performance as an intern (November 2026).'],
    certificate: 'tezhost',
  },
];

export const education = {
  degree: 'Bachelor of Science in Software Engineering',
  short: 'BSSE',
  school: 'Shifa Tameer-e-Millat University, Islamabad, Pakistan',
  period: '2023 – Feb 2027 (expected)',
  graduation: 'Expected February 2027',
  cgpa: '3.08/4.00',
};

export const certificates: Record<Certificate['id'], Certificate> = {
  developershub: {
    id: 'developershub',
    issuer: 'DevelopersHub Corporation',
    title: 'Frontend Development Virtual Internship',
    award: 'Best Award',
    date: 'Nov 5 – Dec 20, 2025',
    credentialId: 'DHC-2034',
    pdf: '/assets/cert-dhc-2034.pdf',
  },
  tezhost: {
    id: 'tezhost',
    issuer: 'TezHost',
    title: 'Internship Program 2026',
    award: 'Certificate of Appreciation',
    date: 'November 23, 2026',
    pdf: '/assets/cert-tezhost-2026.pdf',
  },
};

export const courseCertificates: CourseCertificate[] = [
  {
    id: 'ibm-full-stack',
    title: 'IBM Full Stack Software Developer Professional Certificate',
    provider: 'Coursera',
    date: 'Oct 2026',
    credentialId: 'O1E06Y3C9UIC',
    url: 'https://www.coursera.org/account/accomplishments/specialization/O1E06Y3C9UIC',
  },
  {
    id: 'google-ai',
    title: 'Google AI Professional Certificate',
    provider: 'Coursera',
    date: 'Sep 2026',
    credentialId: 'RPFFSKRQ21HR',
    url: 'https://www.coursera.org/account/accomplishments/specialization/RPFFSKRQ21HR',
  },
];

/** The CV as separate lines, which is what the role matcher ranks. */
export interface CvLine {
  id: string;
  label: string;
  text: string;
}

export const cvLines: CvLine[] = [
  ...skillGroups.map((group) => ({
    id: `skills-${group.id}`,
    label: `Skills: ${group.cvLabel}`,
    text: group.skills.join(', '),
  })),
  {
    id: 'clinic',
    label: 'Project: Clinic Management System',
    text: 'Full stack web app for patient records, appointments, visits, prescriptions and billing, in React.js, TypeScript, Node.js, Express.js and PostgreSQL. JWT sign-in and separate permissions for each role, checked by the API.',
  },
  {
    id: 'professor-os',
    label: 'Project: ProfessorOS',
    text: 'AI-powered academic assessment platform in Flutter, FastAPI, PostgreSQL, Celery and Redis. Responsible for the Flutter web frontend, course and assignment management, the Analytics Dashboard and the PostgreSQL schema design.',
  },
  {
    id: 'resume-ranker',
    label: 'Project: ResumeRanker',
    text: 'Resume screening application in Python and Scikit-learn that ranks candidates using NLP and TF-IDF.',
  },
  {
    id: 'developershub',
    label: 'Experience: DevelopersHub Corporation',
    text: 'Six-week virtual frontend development internship. Best Award for performance and technical skills.',
  },
  {
    id: 'tezhost',
    label: 'Experience: TezHost',
    text: 'Internship Program 2026. Certificate of Appreciation for performance as an intern.',
  },
  {
    id: 'education',
    label: 'Education',
    text: 'Bachelor of Science in Software Engineering, expected February 2027. Shifa Tameer-e-Millat University.',
  },
  ...courseCertificates.map((certificate) => ({
    id: certificate.id,
    label: 'Certificate',
    text: `${certificate.title}, ${certificate.provider}.`,
  })),
];

export const rolePresets = [
  {
    id: 'frontend',
    label: 'Frontend',
    text: 'Junior frontend developer. Strong HTML, CSS and JavaScript, with TypeScript and Tailwind CSS. Working with a design team in Figma.',
  },
  {
    id: 'react',
    label: 'React / Next.js',
    text: 'React.js developer to build features in Next.js and TypeScript, style them with Tailwind CSS and Framer Motion, and connect REST APIs. GraphQL is a plus.',
  },
  {
    id: 'full-stack',
    label: 'Full stack',
    text: 'Junior full stack developer: React on the frontend, Node.js and REST APIs on the backend, PostgreSQL for data. Docker is a plus.',
  },
  {
    id: 'python',
    label: 'Python & NLP',
    text: 'Python developer for text ranking with NLP and Scikit-learn, served through FastAPI. Pandas for data work. Some AWS.',
  },
];
