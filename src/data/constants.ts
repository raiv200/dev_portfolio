import { PersonalInfo, SocialLinks, Skills, Experience, Project, Education } from '../../types';

export const personalInfo: PersonalInfo = {
  name: "Vikas Rai",
  title: "Full Stack Developer",
  subtitle: "Crafting digital experiences with code and creativity",
  bio: "I am a passionate developer with 2 years of experience in building scalable web applications that solve real user problems. My journey involves navigating through the complexities of modern web development to deliver robust and user-centric solutions. I specialize in the React ecosystem and Next.js, with a strong focus on performance and clean code. I believe in taking the time to deliver quality results rather than rushing to ship—because great software is built with patience, precision, and purpose.",
  location: "New Delhi, India",
  email: "raiv2004322@gmail.com",
  phone: "+91 9643531785",
  resumeLink: "https://drive.google.com/file/d/1gECafsFJd7EEUcfJSCIueUqa64rDSGw4"
};

export const socialLinks: SocialLinks = {
  github: "https://github.com/raiv200",
  linkedin: "https://linkedin.com/in/raivikas200",
  twitter: "https://twitter.com/raivikas20",
  portfolio: "https://raivikas.in"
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
    title: "Full Stack Developer",
    company: "Second Street Partners",
    location: "Dubai, United Arab Emirates",
    duration: "June 2024 - Nov 2025",
    description: [
      "Architected and developed full-stack web applications using React.js, Next.js, Node.js, and MongoDB, serving 10,000+ active users with scalable architecture and optimal performance.",
      "Collaborated with cross-functional teams to deliver 5+ client projects on time, maintaining 95% client satisfaction rate through effective communication and agile development practices.",
      "Optimized frontend performance using code splitting and lazy loading techniques, reducing initial page load time by 35% and improving overall user experience."
    ],
    technologies: ["React.js", "Next.js", "Node.js", "MongoDB", "JavaScript (ES6+)"]
  },
  {
    id: 2,
    title: "Frontend Web Developer",
    company: "Futurebits",
    location: "Dubai, United Arab Emirates",
    duration: "Oct 2023 - May 2024",
    description: [
      "Developed responsive and pixel-perfect UI components using React.js, HTML5, CSS3, and Tailwind CSS, ensuring cross-browser compatibility and mobile-first design approach.",
      "Built reusable component library that reduced development time by 30% across multiple projects, improving code consistency and maintainability.",
      "Implemented state management using Redux and Context API for complex application workflows, optimizing data flow and application performance."
    ],
    technologies: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Redux", "Context API"]
  }
  
];

export const projects: Project[] = [
  // {
  //   id: 1,
  //   title: "Shortly - URL Shortner Web App",
  //   description: "An e-commerce web application  similar to Amamzon.",
  //   longDescription: "A full-featured e-commerce platform built with React.js , Next.js and Sanity CMS, featuring product listings, shopping cart functionality, and user authentication.",
  //   technologies: ["React.js", "Next.js", "Tailwind CSS", "Sanity CMS","Clerk Auth", "Stripe Payments"],
  //   features: [],
  //   image: "https://drive.google.com/file/d/1a2THxGSzEtaMcS3EPGC3Tqlmk1SMnTcO/view?usp=sharing",
  //   githubLink: "",
  //   liveLink: "",
  //   featured: true
  // },
  // {
  //   id: 1,
  //   title: "E-Commerce Web App",
  //   description: "An e-commerce web application  similar to Amamzon.",
  //   longDescription: "A full-featured e-commerce platform built with React.js , Next.js and Sanity CMS, featuring product listings, shopping cart functionality, and user authentication.",
  //   technologies: ["React.js", "Next.js", "Tailwind CSS", "Sanity CMS","Clerk Auth", "Stripe Payments"],
  //   features: [],
  //   image: "",
  //   githubLink: "",
  //   liveLink: "",
  //   featured: true
  // },
  {
    id: 2,
    title: "URL Shortner API",
    description: "A scalable URL shortening service with analytics and user management features.",
    longDescription: "This URL Shortener API provides a robust solution for creating shortened URLs with tracking capabilities. It includes features such as user authentication, link expiration, and click analytics to monitor link performance.",
    technologies: ["Node.js", "Express", "MongoDB"],
    features: [],
    image: "https://ik.imagekit.io/xmwn4jvass/shortly_web_app.png",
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

    image: "https://ik.imagekit.io/xmwn4jvass/todo_list_web_app.png",
    githubLink: "https://github.com/raiv200/TodoList-App",
    liveLink: "https://todo-list-app-raivikas.vercel.app/",
    featured: false
  },
    {
    id: 4,
    title: "Kerjho Landing Page UI",
    description: "A Landing page for a team management software.",
    longDescription: "Kerjho is a team management software that helps teams collaborate and manage their projects effectively. The landing page showcases the features and benefits of the software, providing potential users with all the information they need to get started.",
    technologies: ["React.js", "Tailwind CSS", "Vercel"],
    features: [],
    image: "https://ik.imagekit.io/xmwn4jvass/kerjho_lp.png",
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