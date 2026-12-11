export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  links: {
    label: string;
    url: string;
    type: "github" | "live";
  }[];
  statusNote?: string;
  previewType: "vidora" | "olive" | "portfolio";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  location?: string;
  focus: string;
}

export interface InterestItem {
  id: string;
  title: string;
  summary: string;
  area: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  fullName: string;
  scope: string;
}

export const PERSONAL_INFO = {
  fullName: "Viraj Gopal",
  monogram: "VG",
  title: "Computer Engineer & Developer",
  subtitle: "Computer Engineer & Aspiring Software Developer",
  location: "Maharashtra, India",
  experience: "Fresher",
  heroLabel: "COMPUTER ENGINEER · DEVELOPER · INDIA",
  heroHeading: ["Building digital", "experiences that", "feel different."],
  heroDescription:
    "Exploring technology, crafting interfaces and turning ideas into functional digital experiences.",
  availability: "Open to opportunities & collaborations",
  introParagraphs: [
    "I am an aspiring Computer Engineer passionate about building modern digital experiences and practical software solutions.",
    "I enjoy exploring new technologies, developing applications, solving technical problems and transforming creative ideas into functional products.",
    "My interests include web development, database management, application development and emerging technologies.",
  ],
  contact: {
    heading: "Have an idea? Let's build something.",
    description:
      "I'm always interested in exploring new technologies, learning and building meaningful digital experiences.",
    emailPlaceholder: "hello@virajgopal.dev",
    githubUrl: "https://github.com/virajGopal",
    linkedinPlaceholder: "https://linkedin.com/in/viraj-gopal",
    portfolioUrl: "https://portfolioofviraj.netlify.app/",
  },
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages explored",
    items: ["C", "C++", "Java", "JavaScript", "Python"],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Web & mobile interfaces",
    items: ["HTML", "CSS", "JavaScript", "React", "React Native", "Next.js"],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Server logic & integrations",
    items: ["Node.js", "REST APIs", "API Integration"],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Structured data & modeling",
    items: ["MySQL", "DBMS"],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Workflow & runtime tooling",
    items: ["Git", "GitHub", "Docker", "Bun", "VS Code", "Expo"],
  },
  {
    id: "deployment",
    title: "Deployment",
    subtitle: "Hosting & edge platforms",
    items: ["Render", "Cloudflare", "Vercel", "Netlify"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vidora",
    number: "01",
    title: "Vidora",
    category: "WEB APPLICATION",
    description:
      "A modern video-downloading web application combining a premium user interface with a backend media-processing system.",
    features: [
      "Video information extraction",
      "Audio/video processing",
      "Download progress tracking",
      "Backend processing",
      "Responsive interface",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Bun",
      "yt-dlp",
      "FFmpeg",
      "Docker",
      "Render",
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/virajGopal/yt-video-downloader",
        type: "github",
      },
    ],
    previewType: "vidora",
  },
  {
    id: "olive",
    number: "02",
    title: "Olive",
    subtitle: "Smart Classroom Analyser",
    category: "AI-BASED APPLICATION",
    description:
      "An intelligent classroom management application designed to simplify attendance, classroom monitoring and communication between teachers and students.",
    features: [
      "Smart classroom monitoring",
      "CCTV-based activity analysis",
      "Digital attendance",
      "Teacher and student dashboards",
      "Parent attendance monitoring",
      "Chatrooms",
      "Digital notice board",
      "Assignment notifications",
    ],
    technologies: ["React Native", "Expo", "AI-based classroom analysis"],
    links: [],
    statusNote:
      "Application architecture & multi-role workflow in active development — designed for mobile and classroom integration.",
    previewType: "olive",
  },
  {
    id: "portfolio",
    number: "03",
    title: "Personal Portfolio",
    category: "WEB DEVELOPMENT",
    description:
      "A personal digital space showcasing my technical interests, development projects and journey as a Computer Engineer.",
    features: [
      "Project & stack showcase",
      "Responsive dark editorial layout",
      "Interactive navigation & motion",
      "Deployed on Netlify",
    ],
    technologies: ["Web Development", "Frontend UI", "Responsive Design", "Netlify"],
    links: [
      {
        label: "Live Portfolio",
        url: "https://portfolioofviraj.netlify.app/",
        type: "live",
      },
    ],
    previewType: "portfolio",
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "diploma",
    qualification: "Diploma in Computer Engineering",
    institution: "Sahyadri Polytechnic Sawarde",
    location: "Maharashtra, India",
    focus:
      "Foundational computer engineering, programming languages, database management systems, and software application development.",
  },
  {
    id: "school",
    qualification: "School Education",
    institution: "Shree Damodar Gadre English Medium School",
    location: "Maharashtra, India",
    focus:
      "Completed foundational schooling with an early curiosity for computing and problem-solving.",
  },
];

export const PROFESSIONAL_INTERESTS: InterestItem[] = [
  {
    id: "fullstack",
    title: "Full-stack development",
    area: "Web Systems",
    summary:
      "Connecting clean, responsive interfaces with structured APIs and backend processing.",
  },
  {
    id: "uiux",
    title: "UI/UX development",
    area: "Interface Craft",
    summary:
      "Designing interfaces with clear visual hierarchy, intentional typography, and natural motion.",
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    area: "Applied Intelligence",
    summary:
      "Exploring practical AI integrations such as activity analysis and smart automation.",
  },
  {
    id: "mobile",
    title: "Mobile application development",
    area: "Cross-Platform",
    summary:
      "Building mobile-first experiences using React Native and Expo for everyday workflows.",
  },
  {
    id: "dbms",
    title: "Database management",
    area: "Data Layer",
    summary:
      "Structuring relational schemas, queries, and reliable data persistence with MySQL and DBMS.",
  },
  {
    id: "swe",
    title: "Software engineering",
    area: "Architecture",
    summary:
      "Writing maintainable code, versioning with Git, and shipping containerized apps.",
  },
  {
    id: "emerging",
    title: "Emerging technologies",
    area: "Exploration",
    summary:
      "Continuously learning new runtimes, developer tools, and modern web capabilities.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "mscit",
    name: "MS-CIT",
    fullName: "Maharashtra State Certificate in Information Technology",
    scope: "Core computing literacy, productivity tools, and digital systems.",
  },
  {
    id: "ccc",
    name: "CCC",
    fullName: "Course on Computer Concepts",
    scope: "Foundational computer concepts, operating systems, and digital communication.",
  },
];
