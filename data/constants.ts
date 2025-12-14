import { PersonalInfo, SocialLinks, Skills, Experience, Project, Education } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Vikas Rai",
  title: "Full Stack Developer",
  subtitle: "Crafting digital experiences with code and creativity",
  bio: "I am a passionate developer with 2 years of experience in building scalable web applications that solve real user problems. My journey involves navigating through the complexities of modern web development to deliver robust and user-centric solutions. I specialize in the React ecosystem and Next.js, with a strong focus on performance and clean code. I believe in taking the time to deliver quality results rather than rushing to ship—because great software is built with patience, precision, and purpose.",
  location: "New Delhi, India",
  email: "vikas.rai@example.com",
  phone: "+91 98765 43210",
  resumeLink: "#"
};

export const socialLinks: SocialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  portfolio: "https://vikasrai.dev"
};

export const skills: Skills = {
  frontend: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Redux"],
  backend: ["Node.js", "Express", "Python", "FastAPI"],
  databases: ["PostgreSQL", "MongoDB","Prisma"],
  tools: ["Git", "AWS", "Vercel", "CI/CD",]
};

export const experience: Experience[] = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    company: "TechFlow Solutions",
    location: "Bangalore, India",
    duration: "Jan 2023 - Present",
    description: [
      "Led the migration of a legacy monolith to a micro-frontend architecture using Next.js, improving load times by 40%.",
      "Mentored 3 junior developers and established code quality standards.",
      "Implemented a comprehensive design system using Tailwind CSS and Storybook."
    ],
    technologies: ["React", "TypeScript", "Next.js", "AWS"]
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Innovate Corp",
    location: "Remote",
    duration: "Jun 2020 - Dec 2022",
    description: [
      "Developed and maintained critical features for a high-traffic e-commerce platform.",
      "Optimized database queries in PostgreSQL reducing API latency by 30%.",
      "Integrated third-party payment gateways like Stripe and PayPal."
    ],
    technologies: ["Node.js", "Express", "PostgreSQL", "React"]
  },
  {
    id: 3,
    title: "Junior Web Developer",
    company: "StartUp Inc",
    location: "New Delhi, India",
    duration: "May 2018 - May 2020",
    description: [
      "Collaborated with the design team to implement responsive UI components.",
      "Assisted in backend API development using Python/Django.",
      "Managed deployment pipelines using Docker and Jenkins."
    ],
    technologies: ["Python", "Django", "JavaScript", "Docker"]
  }
];

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Web App",
    description: "An e-commerce web application  similar to Amamzon.",
    longDescription: "A full-featured e-commerce platform built with React.js , Next.js and Sanity CMS, featuring product listings, shopping cart functionality, and user authentication.",
    technologies: ["React.js", "Next.js", "Tailwind CSS", "Sanity CMS","Clerk Auth", "Stripe Payments"],
    features: [],
    image: "",
    githubLink: "",
    liveLink: "",
    featured: true
  },
  {
    id: 2,
    title: "URL Shortner API",
    description: "A scalable URL shortening service with analytics and user management features.",
    longDescription: "This URL Shortener API provides a robust solution for creating shortened URLs with tracking capabilities. It includes features such as user authentication, link expiration, and click analytics to monitor link performance.",
    technologies: ["Node.js", "Express", "MongoDB"],
    features: [],
    image: "",
    githubLink: "https://github.com/raiv200/Shortly-URL-Shortner-API",
    liveLink: "",
    featured: true
  },
  {
    id: 3,
    title: "Todo List App",
    description: "A simple and intuitive todo list application built with React and Tailwind CSS.",
    longDescription: "This Todo List App allows users to create, edit, and delete tasks with a clean and responsive interface. It also features task categorization and due date reminders to help users stay organized.",
    technologies: ["React.js", "Tailwind CSS"],
    features: [],
    image: "",
    githubLink: "https://github.com/raiv200/TodoList-App",
    liveLink: "https://todo-list-app-raivikas.vercel.app/",
    featured: false
  },
    {
    id: 4,
    title: "kerjho-landing-page-raivikas.vercel.app",
    description: "A Landing page for a team management software.",
    longDescription: "Kerjho is a team management software that helps teams collaborate and manage their projects effectively. The landing page showcases the features and benefits of the software, providing potential users with all the information they need to get started.",
    technologies: ["React.js", "Tailwind CSS", "Vercel"],
    features: [],
    image: "",
    githubLink: "https://github.com/raiv200/Kerjho-Landing-Page",
    liveLink: "https://kerjho-landing-page-raivikas.vercel.app",
    featured: false
  }
];

export const education: Education[] = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    field: "Electrical Engineering",
    institution: "Maharaja Agrasen Institute of Technology",
    location: "New Delhi, India",
    duration: "2019 - 2023",
    grade: "CGPA: 8.2/10"
  }
];