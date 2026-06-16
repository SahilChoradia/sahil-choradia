export const personal = {
  name: "Sahil Rajesh Choradia",
  firstName: "Sahil",
  lastName: "Choradia",
  location: "Mumbai, India",
  email: "sahilchoradia@gmail.com",
  phone: "9321779306",
  roles: ["Software Developer", "Full Stack Developer", "IT Student"],
  tagline:
    "Building scalable web applications, modern user experiences, and impactful digital solutions.",
  summary:
    "Motivated Information Technology student with hands-on experience in web development and backend systems. Skilled in building responsive applications using React.js, developing REST APIs, and working with databases. Focused on solving real-world problems and building scalable solutions.",
};

export const education = [
  {
    institution: "MKES Khandwala College Mumbai",
    degree: "Master in Information Technology",
    detail: "Expected 2027",
    coursework: ["Web Development", "Cloud Computing"],
  },
  {
    institution: "MKES Khandwala College Mumbai",
    degree: "Bachelor of Science in Information Technology",
    detail: "CGPA: 9.53 · Expected 2025",
    coursework: ["Web Development", "Cloud Computing"],
  },
];

export const experience = [
  {
    company: "Autowhat AI",
    role: "Software Developer Intern",
    period: "Nov 2025 – Present",
    responsibilities: [
      "Developing scalable web applications",
      "Building and integrating REST APIs",
      "Performance optimization",
      "Production deployment",
      "Team collaboration",
    ],
  },
  {
    company: "Global Ocean Group",
    role: "Documentation Assistant",
    period: "May 2024 – Aug 2024",
    responsibilities: [
      "Export documentation",
      "Government portal submissions",
      "Process optimization",
      "Error reduction",
    ],
  },
];

export const projects = [
  {
    id: "ai-github-analyzer",
    title: "AI GitHub Analyzer & Editor",
    subtitle: "AI Developer Tool",
    description:
      "AI-powered GitHub repository analyzer and code editor for insights, reviews, and smarter development workflows.",
    features: ["Repo analysis", "AI code review", "In-browser editing"],
    tech: ["Next.js", "TypeScript", "AI"],
    category: "fullstack",
    image: "/projects/ai-github-analyzer.svg",
    color: "#3b82f6",
    url: "https://ai-github-analyzer-six.vercel.app",
  },
  {
    id: "mentor-os",
    title: "MentorOS",
    subtitle: "Mentorship Platform",
    description:
      "Platform connecting mentors and mentees with structured guidance, sessions, and progress tracking.",
    features: ["Mentor matching", "Session management", "Progress tracking"],
    tech: ["Next.js", "React", "Node.js"],
    category: "fullstack",
    image: "/projects/mentor-os.svg",
    color: "#6366f1",
    url: "https://mentor-os-seven.vercel.app",
  },
  {
    id: "uniloop",
    title: "UniLoop",
    subtitle: "Student Network",
    description: "Student networking platform for collaboration, communication, and peer networking.",
    features: ["Collaboration", "Communication", "Networking"],
    tech: ["React", "Node.js", "MongoDB"],
    category: "fullstack",
    image: "/projects/uniloop.svg",
    color: "#8b5cf6",
  },
  {
    id: "streakfitx",
    title: "StreakFitX",
    subtitle: "Fitness Tracker",
    description: "Habit-based fitness tracking platform with streaks, goals, and progress analytics.",
    features: ["Daily streak tracking", "Goal management", "Progress analytics"],
    tech: ["React", "Node.js", "MongoDB"],
    category: "fullstack",
    image: "/projects/streakfitx.svg",
    color: "#10b981",
    url: "https://streakfitx.vercel.app",
  },
  {
    id: "youtuber-portfolio",
    title: "YouTuber Portfolio",
    subtitle: "Creator Brand",
    description: "Personal brand website for content creators with responsive design and modern UI.",
    features: ["Responsive design", "Modern UI", "Personal branding"],
    tech: ["Next.js", "Tailwind CSS"],
    category: "frontend",
    image: "/projects/youtuber-portfolio.svg",
    color: "#f43f5e",
    url: "https://nidhi-rajakk.vercel.app",
  },
  {
    id: "bgmi-leaderboard",
    title: "BGMI Leaderboard",
    subtitle: "Esports Rankings",
    description:
      "Real-time leaderboard platform for BGMI players and tournaments with live rankings and stats.",
    features: ["Live rankings", "Player stats", "Tournament tracking"],
    tech: ["React", "Node.js", "MongoDB"],
    category: "fullstack",
    image: "/projects/bgmi-leaderboard.svg",
    color: "#f59e0b",
    url: "https://bgmi-leaderboard-psi.vercel.app",
  },
];

export const skills = {
  programming: ["JavaScript", "Python"],
  frontend: ["HTML5", "CSS3", "JavaScript ES6+", "React.js"],
  backend: ["Node.js", "REST APIs"],
  database: ["MongoDB", "MySQL"],
  tools: ["Git", "GitHub", "Postman", "VS Code"],
  soft: ["Communication", "Problem Solving", "Teamwork"],
};

export const skillLevels = [
  { name: "React.js", level: 90 },
  { name: "JavaScript", level: 88 },
  { name: "Node.js", level: 85 },
  { name: "TypeScript", level: 82 },
  { name: "MongoDB", level: 80 },
  { name: "Next.js", level: 85 },
];

export const achievements = [
  {
    title: "AI and Machine Learning Certification",
    issuer: "Microsoft",
    year: "2024",
  },
  {
    title: "Web Development Certification",
    issuer: "Maharashtra Government",
    year: "2024",
  },
];

export const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Tailwind",
  "GSAP",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "Email", href: "mailto:sahilchoradia@gmail.com", icon: "mail" },
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
];

export const themes = [
  {
    id: "modern",
    name: "Modern",
    description: "Apple × Linear — crisp grids, refined motion",
    href: "/modern",
    gradient: "from-slate-100 to-slate-300",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Framer — bold asymmetry, expressive energy",
    href: "/creative",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "premium",
    name: "Premium",
    description: "Stripe × Vercel — luxury gradients, depth",
    href: "/premium",
    gradient: "from-indigo-600 to-cyan-400",
  },
];
