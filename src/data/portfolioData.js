/**
 * Centralized Portfolio Data Configuration
 * ----------------------------------------
 * Edit this single file to update your personal details, email address,
 * skill levels, future projects, internship specifics, and resume path.
 */

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Internship', href: '#internship', id: 'internship' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const PERSONAL_INFO = {
  name: 'E. Haripriya',
  initials: 'EH',
  welcomeMessage: "Hi, I'm E. Haripriya",
  role: 'Aspiring Full Stack Developer',
  subtitle: 'Computer Science Engineering Student',
  introduction:
    'Passionate about building creative websites, developing innovative applications and exploring modern technologies.',
  aboutBio:
    'I am E. Haripriya, a Computer Science Engineering student at Mahendra College of Engineering. I am passionate about programming, web development and learning new technologies. I am interested in building user-friendly websites and exploring Full Stack Development using the MERN stack. I continuously work on improving my technical skills through practical projects and learning experiences.',
  education: {
    degree: 'B.E. Computer Science Engineering',
    college: 'Mahendra College of Engineering',
    // Editable placeholder: replace with your actual study years (e.g., "2022 – 2026")
    period: '2025 – 2029',
    // Editable placeholder: replace with your location or academic focus if desired
    focus: 'Full Stack Web Development & Core Computer Science',
  },
}

export const RESUME_CONFIG = {
  // Place your real PDF file at: public/assets/E_Haripriya_Resume.pdf
  // Vite serves files inside public/assets/ at /assets/
  filePath: '/assets/E_Haripriya_Resume.pdf',
  downloadName: 'E_Haripriya_Resume.pdf',
  expectedLocation: 'public/assets/E_Haripriya_Resume.pdf',
}

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/haripriya74486-fullstackdeveloper',
  github: 'https://github.com/haripriya-e12',
  // Editable placeholder: enter your real email address below (e.g., "haripriya@example.com")
  // Leave empty ("") while unconfigured so the site clearly marks it as a placeholder.
  email: '',
  emailPlaceholder: 'haripriya200725@gmail.com',
}

/**
 * Technical Skills
 * ----------------
 * Skill levels are editable text labels (no artificial percentages).
 * Suggested values: "Foundational", "Intermediate", "Comfortable", "Exploring"
 */
export const SKILLS = [
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    level: 'Comfortable',
    summary: 'Semantic markup, accessible page structure, and responsive forms.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    level: 'Comfortable',
    summary: 'Flexbox, CSS Grid, responsive layouts, and modern visual styling.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    level: 'Intermediate',
    summary: 'ES6+ syntax, DOM manipulation, asynchronous logic, and client interactivity.',
  },
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    level: 'Intermediate',
    summary: 'Structured programming fundamentals, pointers, arrays, and problem solving.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Programming',
    level: 'Intermediate',
    summary: 'Object-oriented programming concepts, STL basics, and algorithmic thinking.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    level: 'Exploring',
    summary: 'Server-side JavaScript runtime for building RESTful services and tooling.',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Backend',
    level: 'Exploring',
    summary: 'Routing, middleware architecture, and backend API development.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    level: 'Exploring',
    summary: 'Document-based NoSQL modeling, collections, and CRUD operations.',
  },
]

/**
 * Projects List
 * -------------
 * Add new projects by appending an object with the same shape to this array.
 * Template:
 * {
 *   id: 'project-slug',
 *   title: 'Project Name',
 *   description: 'Short summary of what the project does.',
 *   technologies: ['React.js', 'Node.js', 'MongoDB'],
 *   image: '/assets/project-screenshot.png',
 *   githubUrl: 'https://github.com/haripriya-e12/repo-name',
 *   liveUrl: 'https://your-live-demo.vercel.app',
 *   status: 'Completed',
 * }
 */
export const PROJECTS = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    description:
      'A responsive personal developer portfolio built from scratch using React, Tailwind CSS, and Vite. Designed with a clean light lavender and white theme to showcase my education, technical skills, projects, and MERN stack internship experience.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'Vite'],
    image: '/assets/portfolio-preview.svg',
    // Editable placeholders: add your GitHub repository URL and deployed live URL when ready
    githubUrl: 'https://github.com/haripriya-e12/portfolio',
    liveUrl: 'https://portfolio-25122007.onrender.com',
    status: 'Featured Project',
  },
]

/**
 * Internship Experience
 * ---------------------
 * Update tasks or add certificate details (label / url) once available.
 */
export const INTERNSHIPS = [
  {
    id: 'mern-internship',
    role: 'Full Stack Developer Intern',
    domain: 'MERN Stack',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    tasks: [
      'Placeholder: Add key full stack features or user interfaces developed during the internship.',
      'Placeholder: Add REST API, Express.js routing, or MongoDB schema integration tasks.',
      'Placeholder: Add testing, debugging, or collaborative workflow experience.',
    ],
    // Optional: populate label and/or url later to display the Certificate section
    // certificate: {
    //   label: '',
    //   url: '',
    // },
  },
]

/**
 * Contact Form Configuration
 * --------------------------
 * To connect a real form backend later (e.g., Formspree, Web3Forms, or your own Express API),
 * set `formEndpoint` to your POST URL. While empty, the form validates input honestly and
 * informs visitors that live email delivery is not yet connected.
 */
export const CONTACT_CONFIG = {
  formEndpoint: '',
}
