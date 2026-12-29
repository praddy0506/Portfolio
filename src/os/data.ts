
import type { IconName } from './pixel';

/**
 * Paste your access key from https://web3forms.com between the quotes to have
 * contact form messages sent straight to your inbox. The key is meant to be public.
 * While it is empty, the form opens Gmail or the visitor's mail app instead.
 */
export const WEB3FORMS_KEY: string = '';

export const PROFILE = {
  name: 'Pradeep Kumar M',
  osName: 'PRADEEP.OS',
  role: 'Aspiring Software Engineer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'praddy506@gmail.com',
  years: 0,
  tagline:
    'B.Tech Information Technology student passionate about Java, problem-solving, and building practical software solutions.',
  bio: [
    'I am Pradeep Kumar M, a B.Tech Information Technology student at Velammal Engineering College, Chennai, with a strong foundation in Java, Data Structures and Algorithms, and problem-solving.',
    'My technical interests include software development, web technologies, Artificial Intelligence, and IoT. I enjoy building practical applications and exploring technologies that solve real-world problems.',
    'I am focused on strengthening my technical skills and applying my knowledge to develop efficient software solutions. I graduate in 2027 and am looking for a Graduate Engineer Trainee or Software Engineer role.',
],
  facts: [
    ['Location', 'Chennai, Tamil Nadu, India'],
    ['Education', 'B.Tech Information Technology'],
    ['College', 'Velammal Engineering College'],
    ['Focus', 'Java · DSA · Software Development'],
    ['Graduating', '2027'],
    ['Looking for', 'Graduate Engineer Trainee / Software Engineer role'],
  ] as [string, string][],
  socials: [
    {
      label: 'GitHub',
      handle: '@praddy0506',
      url: 'https://github.com/praddy0506',
    },
    {
      label: 'LinkedIn',
      handle: 'm-pradeepkumar1',
      url: 'https://www.linkedin.com/in/m-pradeepkumar1',
    },
    {
      label: 'LeetCode',
      handle: '@pradeeep_10',
      url: 'https://leetcode.com/u/pradeeep_10/',
    },
  ],
};

export type Project = {
  id: string;
  name: string;
  year: string;
  desc: string;
  detail: string;
  stack: string[];
  role: string;
  /** Public repository, if there is one. */
  link?: string;
};

// Strongest first: the first project starts expanded.
export const PROJECTS: Project[] = [
  {
    id: 'morphed-image-detection',
    name: 'Morphed Image Detection',
    year: '2025',
    desc: 'An Android application that detects tampered facial images using OpenCV and Java.',
    detail:
      'Developed an Android application using Java and OpenCV to identify manipulated facial images. The project achieved approximately 85–90% detection accuracy.',
    stack: ['Java', 'Android', 'OpenCV', 'Image Processing'],
    role: 'Android Application Development',
  },
  {
    id: 'ai-blockchain-payment',
    name: 'AI Blockchain Payment Authentication',
    year: '2026',
    desc: 'An AI-powered payment security system that detects fraudulent transactions and securely records genuine payments on blockchain.',
    detail:
      'Developed a secure payment authentication system using XGBoost and SHAP for fraud detection and explainability, with Hyperledger Fabric to record genuine transactions. Integrated React, Node.js, Express, Python, and MongoDB to build the application.',
    stack: ['React', 'Node.js', 'Express.js', 'Python', 'XGBoost', 'SHAP', 'Hyperledger Fabric', 'MongoDB'],
    role: 'System Design and Development',
    link: 'https://github.com/praddy0506/AI-Blockchain-Payment-Authentication',
  },
  {
    id: 'electric-fault-detection',
    name: 'IoT-Based Real-Time Electric Line Fault Detection',
    year: '2025',
    desc: 'An IoT-based system that detects electrical faults using ESP32 and current sensors.',
    detail:
      'Developed an ESP32-based system to detect real-time electrical faults using current sensors. Built a Node.js backend and React dashboard with Socket.IO to support live monitoring and automated alerts.',
    stack: ['ESP32', 'Current Sensors', 'Node.js', 'React', 'Socket.IO'],
    role: 'IoT and Full-Stack Development',
    link: 'https://github.com/praddy0506/real-time-electric-line-fault-detection',
  },
  {
    id: 'quantum-blockchain',
    name: 'Quantum-Resistant Blockchain Database System',
    year: '2025',
    desc: 'A healthcare record management system combining blockchain and post-quantum cryptography.',
    detail:
      'Developed a healthcare record system using post-quantum cryptography, IPFS, and role-based access control on blockchain to support secure record management.',
    stack: ['Blockchain', 'Post-Quantum Cryptography', 'IPFS', 'RBAC'],
    role: 'System Design and Development',
  },
  {
    id: 'ai-resume-analyzer',
    name: 'AI Resume Analyzer',
    year: '2024',
    desc: 'A Python and Streamlit application that analyzes PDF resumes and generates ATS scores.',
    detail:
      'Built an application that parses PDF resumes, calculates ATS scores, and generates suggestions to help users improve their resumes.',
    stack: ['Python', 'Streamlit', 'PDF Processing', 'AI'],
    role: 'Application Development',
    link: 'https://github.com/praddy0506/AI-Resume-Analyzer',
  },
  {
    id: 'pradeepos',
    name: 'Portfolio',
    year: '2026',
    desc: 'An interactive desktop-style portfolio built to showcase my profile and projects.',
    detail:
      'A browser-based portfolio designed like a desktop operating system, featuring draggable windows, desktop icons, a terminal, and sections for my profile, skills, projects, and contact information.',
    stack: ['React', 'TypeScript', 'CSS', 'Vite'],
    role: 'Portfolio Development',
  },
];

export type SkillGroup = {
  title: string;
  skills: [string, number][];
};

export const SKILLS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    skills: [
      ['Java', 80],
      ['Python', 65],
      ['SQL', 70],
      ['JavaScript', 65],
    ],
  },
  {
    title: 'Web Technologies & Tools',
    skills: [
      ['HTML', 75],
      ['CSS', 70],
      ['Node.js', 65],
      ['Express.js', 60],
      ['Socket.IO', 60],
      ['Git / GitHub', 65],
    ],
  },
  {
    title: 'Core Concepts & Technologies',
    skills: [
      ['Data Structures & Algorithms', 65],
      ['Object-Oriented Programming', 70],
      ['DBMS', 65],
      ['Operating Systems', 60],
      ['Computer Networks', 60],
      ['OpenCV', 60],
      ['ESP32', 60],
    ],
  },
];

export const EXPERIENCE = [
  {
    when: 'May 2026',
    role: 'Python & AI Concept Intern',
    org: 'Apollo Computer Education Ltd., Chennai',
    points: [
      'Completed training in Python and Artificial Intelligence.',
      'Strengthened programming and analytical skills through practical tasks.',
    ],
  },
  {
    when: 'June 2025',
    role: 'Data Science & ML Intern',
    org: 'NSIC, Guindy',
    points: [
      'Performed data preprocessing and feature scaling.',
      'Worked on model evaluation and supervised learning techniques.',
    ],
  },
];

export const EDUCATION = {
  when: '2023 — 2027',
  title: 'B.Tech — Information Technology',
  org: 'Velammal Engineering College, Chennai',
};

export type AppId =
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'terminal'
  | 'contact'
  | 'resume'
  | 'readme'
  | 'trash';

export type AppDef = {
  id: AppId;
  title: string;
  icon: IconName;
  width: number;
  height: number;
};

export const APPS: Record<AppId, AppDef> = {
  about: {
    id: 'about',
    title: 'About Me',
    icon: 'user',
    width: 560,
    height: 520,
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    icon: 'folder',
    width: 640,
    height: 520,
  },
  skills: {
    id: 'skills',
    title: 'Skills',
    icon: 'tools',
    width: 520,
    height: 470,
  },
  experience: {
    id: 'experience',
    title: 'Experience',
    icon: 'briefcase',
    width: 620,
    height: 500,
  },
  terminal: {
    id: 'terminal',
    title: 'C:\\PRADEEP> terminal.exe',
    icon: 'terminal',
    width: 640,
    height: 420,
  },
  contact: {
    id: 'contact',
    title: 'Contact — Message Pradeep',
    icon: 'mail',
    width: 520,
    height: 560,
  },
  resume: {
    id: 'resume',
    title: 'resume.txt — Notepad',
    icon: 'floppy',
    width: 560,
    height: 540,
  },
  readme: {
    id: 'readme',
    title: 'README.TXT — Notepad',
    icon: 'notepad',
    width: 520,
    height: 440,
  },
  trash: {
    id: 'trash',
    title: 'Recycle Bin',
    icon: 'trash',
    width: 440,
    height: 320,
  },
};

export const DESKTOP_ICONS: { app: AppId; label: string }[] = [
  { app: 'about', label: 'About Me' },
  { app: 'projects', label: 'Projects' },
  { app: 'skills', label: 'Skills' },
  { app: 'experience', label: 'Internships' },
  { app: 'terminal', label: 'Terminal' },
  { app: 'contact', label: 'Contact' },
  { app: 'resume', label: 'Resume' },
  { app: 'readme', label: 'README.TXT' },
  { app: 'trash', label: 'Recycle Bin' },
];

export const RESUME_TEXT = `PRADEEP KUMAR M
Aspiring Software Engineer
Chennai, Tamil Nadu
praddy506@gmail.com

SUMMARY
-------
B.Tech Information Technology student with a strong foundation in Java, Data Structures, and problem-solving.
Seeking a Graduate Engineer Trainee / Software Engineer role.

EDUCATION
---------
B.Tech Information Technology
Velammal Engineering College, Chennai
2023 — 2027 

HSC & SSLC
Sacred Heart Matriculation Higher Secondary School

TECHNICAL SKILLS
----------------
Java, Python, SQL, HTML, CSS, JavaScript
Node.js, Express.js, Socket.IO, OpenCV, ESP32, Git / GitHub
Data Structures and Algorithms, OOP, DBMS, OS, Computer Networks

PROJECTS
--------
Morphed Image Detection
AI Blockchain Payment Authentication
IoT-Based Real-Time Electric Line Fault Detection
Quantum-Resistant Blockchain Database System
AI Resume Analyzer
Interactive Desktop Portfolio

INTERNSHIPS
-----------
Python & AI Concept Intern — Apollo Computer Education Ltd.
May 2026

Data Science & ML Intern — NSIC, Guindy
June 2025

CERTIFICATIONS
--------------
Deloitte Australia, Data Analytics Job Simulation — Forage, Jun 2026
Cloud Computing — NPTEL, Apr 2026
AWS, Solutions Architecture Job Simulation — Forage, Dec 2025
Google AI Essentials — Coursera, Feb 2025
Tata, Data Visualisation: Business Insights — Forage, Jan 2025

ACHIEVEMENTS
------------
2nd Place, Mini Project Expo (TEXPO'26), Velammal Engineering College, 2026
2nd Place, Velammal Hackathon 2025 (Social Impact & Inclusion)
Presented "Quantum-Resistant Blockchain Database System" at NCECTISS-25,
R.M.K. Engineering College
Presented technical papers at Saveetha Engineering College and
SA Engineering College

PROFILES
--------
GitHub: github.com/praddy0506
LinkedIn: linkedin.com/in/m-pradeepkumar1
LeetCode: leetcode.com/u/pradeeep_10/
`;

export const README_TEXT = `WELCOME TO PORTFOLIO
=====================

Welcome to my interactive developer portfolio.

I am a B.Tech Information Technology student at Velammal Engineering College, Chennai, with a strong interest in software development and emerging technologies.

GETTING AROUND
--------------
- Double-click desktop icons to open windows.
- Drag windows using their title bars.
- Minimize, maximize, restore, or close windows.
- Use the Start button to explore applications.
- Open the terminal and try the 'help' command.

EXPLORE
-------
- About Me: My background and interests.
- Projects: My academic and personal projects.
- Skills: My technical skills.
- Internships: My industry training experience.
- Resume: My education and professional details.
- Contact: Get in touch.

(c) 2026 Pradeep Kumar M.
`;
