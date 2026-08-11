export const profile = {
  name: "Ameer Muhammed",
  first: "AMEER",
  last: "MUHAMMED",
  role: "Aspiring Software Developer",
  roles: [
    "Aspiring Software Developer",
    "Java & Python Programmer",
    "Cloud AI Foundations Associate",
    "Networking & Cybersecurity Enthusiast",
    "BCA Student @ Annamalai University",
  ],
  location: "Karaikal, Puducherry, India",
  phone: "+91 90424 53350",
  phoneHref: "+919042453350",
  email: "ameermuhammed822@gmail.com",
  linkedin: "https://www.linkedin.com/in/ameer-muhammed-4306862a8",
  about: [
    "Motivated BCA student and aspiring Software Developer with certified expertise in Java (DSA), Python (Data Science), and Cloud AI foundations.",
    "Proven ability to bridge theoretical architecture with real-world applications — demonstrated through an advanced IoT/Cloud final year project and practical enterprise networking experience.",
  ],
  tagline: "I build software that connects data, devices and the cloud.",
  photo: "ameer.jpeg",
  resume: "ameer resume.pdf",
  resumeDownloadName: "Ameer-Muhammed-Resume.pdf",
  photoDownloadName: "Ameer-Muhammed-Photo.jpeg",
};



export const stats = [
  { value: 7.11, suffix: "", label: "CGPA · BCA", decimals: 2 },
  { value: 90, suffix: "%", label: "Higher Secondary", decimals: 0 },
  { value: 6, suffix: "+", label: "Certifications", decimals: 0 },
  { value: 5, suffix: "+", label: "Languages & Tools", decimals: 0 },
];

export type SkillGroup = {
  key: string;
  title: string;
  icon: string;
  blurb: string;
  items: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "programming",
    title: "Programming",
    icon: "</>",
    blurb: "Core languages I write algorithms and applications in.",
    items: [
      { name: "Java (DSA)", level: 85 },
      { name: "Python", level: 88 },
      { name: "C", level: 80 },
      { name: "C++", level: 75 },
    ],
  },
  {
    key: "web",
    title: "Web",
    icon: "{ }",
    blurb: "Front-end fundamentals for building interfaces.",
    items: [
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 84 },
      { name: "JavaScript", level: 78 },
      { name: "Responsive UI", level: 80 },
    ],
  },
  {
    key: "networking",
    title: "Networking",
    icon: "◍",
    blurb: "Designing, simulating and securing enterprise networks.",
    items: [
      { name: "Cisco Packet Tracer", level: 85 },
      { name: "LAN Topology Design", level: 82 },
      { name: "Troubleshooting", level: 78 },
      { name: "Cybersecurity Basics", level: 72 },
    ],
  },
  {
    key: "data",
    title: "Data & Cloud",
    icon: "▤",
    blurb: "Storing, querying and reasoning about data at scale.",
    items: [
      { name: "MySQL", level: 82 },
      { name: "Data Science (Python)", level: 80 },
      { name: "Statistics Essentials", level: 76 },
      { name: "Oracle Cloud AI", level: 78 },
    ],
  },
];

export const softSkills = ["Problem Solving", "Communication", "Team Work", "Quick Learner"];

export const tools = [
  "Java",
  "Python",
  "C",
  "C++",
  "HTML",
  "CSS",
  "JavaScript",
  "MySQL",
  "Packet Tracer",
  "VS Code",
  "MS Office",
  "Oracle Cloud",
  "Git",
  "DSA",
];

export type TimelineItem = {
  kind: "work" | "education";
  title: string;
  org: string;
  place?: string;
  period: string;
  meta?: string;
  points: string[];
};

export const timeline: TimelineItem[] = [
  {
    kind: "work",
    title: "Networking & Cybersecurity Intern",
    org: "A1 Techno Skill",
    place: "Mayiladuthurai",
    period: "May 2025",
    meta: "Internship",
    points: [
      "Designed and simulated local area network (LAN) topologies using Cisco Packet Tracer to optimize data flow and routing efficiency.",
      "Performed basic network configuration, troubleshooting connectivity issues, and implementing essential cybersecurity protocols.",
      "Gained hands-on, real-time exposure to enterprise networking environments and infrastructure management.",
    ],
  },
  {
    kind: "education",
    title: "Bachelor of Computer Applications (BCA)",
    org: "Annamalai University",
    period: "2023 — 2026",
    meta: "CGPA 7.11",
    points: [
      "Core coursework in data structures, algorithms, DBMS, operating systems and computer networks.",
      "Final year project focused on an advanced IoT + Cloud architecture.",
    ],
  },
  {
    kind: "education",
    title: "Higher Secondary Education",
    org: "N.S.C Bose GHSS, Karaikal",
    period: "2021 — 2023",
    meta: "90%",
    points: ["Computer Science stream — graduated with distinction (90%)."],
  },
];

export type Project = {
  title: string;
  tag: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accent: string;
  icon: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "IoT + Cloud Monitoring Platform",
    tag: "Final Year Project",
    year: "2025 — 26",
    summary:
      "An advanced IoT/Cloud system that streams live sensor telemetry to the cloud, stores it for analysis and surfaces it on a real-time dashboard with alerting.",
    highlights: [
      "Device → gateway → cloud ingestion pipeline",
      "Time-series storage with MySQL + Python services",
      "Threshold based alerts and live dashboard",
    ],
    stack: ["Python", "IoT", "Oracle Cloud", "MySQL", "REST"],
    accent: "from-cyan-500/25 to-blue-600/10",
    icon: "☁",
    featured: true,
  },
  {
    title: "Enterprise LAN Simulation Lab",
    tag: "Networking",
    year: "2025",
    summary:
      "Multi-department LAN topologies designed and simulated in Cisco Packet Tracer, tuned for routing efficiency and hardened with core security policies.",
    highlights: [
      "VLAN segmentation & inter-VLAN routing",
      "Static/dynamic routing performance comparison",
      "ACLs and baseline cybersecurity protocols",
    ],
    stack: ["Packet Tracer", "Routing", "VLAN", "ACL", "Security"],
    accent: "from-violet-500/25 to-fuchsia-600/10",
    icon: "◍",
    featured: true,
  },
  {
    title: "DSA Toolkit in Java",
    tag: "Algorithms",
    year: "2025",
    summary:
      "A personal library of data structures and algorithms built while earning the Infosys Springboard DSA certification — with complexity notes for each solution.",
    highlights: [
      "Arrays, linked lists, stacks, queues, trees, graphs",
      "Sorting & searching with Big-O breakdowns",
      "Clean OOP structure and unit-tested helpers",
    ],
    stack: ["Java", "OOP", "Big-O", "Problem Solving"],
    accent: "from-amber-500/25 to-orange-600/10",
    icon: "⌘",
  },
  {
    title: "Python Data Science Notebooks",
    tag: "Data Science",
    year: "2025",
    summary:
      "Exploratory data analysis and statistical modelling notebooks covering cleaning, visualisation and insight generation on real datasets.",
    highlights: [
      "Descriptive & inferential statistics",
      "Data cleaning and feature exploration",
      "Charts and narrative reporting",
    ],
    stack: ["Python", "Statistics", "Pandas", "Visualisation"],
    accent: "from-emerald-500/25 to-teal-600/10",
  icon: "▤",
  },
  {
    title: "Student Records Management System",
    tag: "Database",
    year: "2024",
    summary:
      "A normalised MySQL schema with CRUD operations for managing students, courses and results, wrapped in a simple application layer.",
    highlights: [
      "3NF relational schema design",
      "Joins, views and stored procedures",
      "Role-based access to records",
    ],
    stack: ["MySQL", "SQL", "Java", "CRUD"],
    accent: "from-sky-500/25 to-indigo-600/10",
    icon: "▥",
  },
  {
    title: "Responsive Web Interfaces",
    tag: "Frontend",
    year: "2024",
    summary:
      "A collection of hand-coded, responsive pages and components built with semantic HTML, modern CSS layout and vanilla JavaScript interactivity.",
    highlights: [
      "Flexbox & Grid layout systems",
      "Accessible, semantic markup",
      "DOM-driven interactions without frameworks",
    ],
    stack: ["HTML", "CSS", "JavaScript", "UI"],
    accent: "from-rose-500/25 to-pink-600/10",
    icon: "◈",
  },
];

export type Cert = {
  title: string;
  issuer: string;
  date: string;
  accent: string;
};

export const certifications: Cert[] = [
  {
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    date: "2025",
    accent: "text-red-300",
  },
  {
    title: "Data Structures and Algorithms using Java",
    issuer: "Infosys Springboard",
    date: "Mar 2025",
    accent: "text-cyan-300",
  },
  {
    title: "Statistics Essentials with Python",
    issuer: "Infosys Springboard",
    date: "Mar 2025",
    accent: "text-emerald-300",
  },
  {
    title: "Python for Data Science",
    issuer: "Infosys Springboard",
    date: "Mar 2025",
    accent: "text-amber-300",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    date: "Feb 2025",
    accent: "text-violet-300",
  },
  {
    title: "Object Oriented Programming using Python",
    issuer: "Infosys Springboard",
    date: "Oct 2024",
    accent: "text-sky-300",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
