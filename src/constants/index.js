
import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  mysql,
  express,
  aws,
  mui,

  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
  nevxora,
  vadr,
} from '../assets'


// Import Tekisky separately
import tekisky from "../assets/company/softhrive.png";


export const navLinks = [


  {
    id: "about",
    title: "About",

  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Ui UX Designer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "gsap",
    icon: gsap,
  },
  {
    name: "framer",
    icon: framer,
  },


  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Material Ui",
    icon: mui,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySql",
    icon: mysql,
  },

  {
    name: "git",
    icon: git,
  },



];

const experiences = [
  {
    title: "Full Stack Developer",
    company_name: "Nevxora",
    icon: logo,
    iconBg: "#151030",
    date: "2025 - Present",
    points: [
      "Building and maintaining full-stack web applications using React, Node.js, Express, and MongoDB.",
      "Designing and implementing RESTful APIs and scalable backend architectures.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design, modern UI patterns, and ensuring cross-browser compatibility.",
    ],
  },
  {
    title: "Seasonal Flutter Developer",
    company_name: "Softhrive",
    icon: tekisky,
    iconBg: "#E6DEDD",
    date: "May 2025 - Aug 2025",
    points: [
      "Developed and maintained mobile applications using Flutter and Dart.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Integrated REST APIs, Firebase, and local databases to ensure seamless data flow and real-time functionality.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a app as beautiful as our product, but Taha proved me wrong.",
    name: "MD Mustaqeem",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      "I've never met a developer who truly cares about their clients' success like Taha does.",
    name: "Abdul Rehman",
    designation: "Ecommerce Business",
    company: "justbuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      "After Taha optimized our app, our traffic increased by 50%. We can't thank them enough!",
    name: "James Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: thirdTestimonial,
  },
];

const projects = [
  {
    name: "Nevxora",
    tagline: "Digital Architects",
    headline: "Building the Future with Innovative Software Solutions",
    description:
      "Transform your digital presence with cutting-edge development services. From web applications to AI solutions, we architect tomorrow's technology today.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "fullstack",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "nodejs",
        color: "orange-text-gradient",
      },
    ],
    image: nevxora,
    source_code_link: "https://github.com/Taharehmann",
  },
  {
    name: "VADR",
    tagline: "AI Healthcare",
    headline: "Visual Assessment of Diabetic Retinopathy",
    description:
      "An AI-powered clinical workstation that analyzes fundus eye scans to detect diabetic retinopathy stages, track disease progression, and streamline physician verification.",
    tags: [
      {
        name: "ai/ml",
        color: "blue-text-gradient",
      },
      {
        name: "healthcare",
        color: "green-text-gradient",
      },
      {
        name: "python",
        color: "pink-text-gradient",
      },
      {
        name: "react",
        color: "orange-text-gradient",
      },
    ],
    image: vadr,
    source_code_link: "https://github.com/Taharehmann",
  },
];

export { services, technologies, experiences, testimonials, projects };
