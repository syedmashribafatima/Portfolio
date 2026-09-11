
export const profile = {
  name: "Syed Mashriba Fatima",
  role: "Computer Engineering Student",
  tagline:
    "I build scalable web applications and AI powered experiences that solve real world problems.",
  bio: "I'm a Bachelor's student in Computer Science & Engineering with a flair for Full Stack Development. I'm particularly fascinated by the intersection of clean software abstractions and real world system challenges where thoughtful design determines whether an application remains reliable and scalable under load. Beyond academics, you'll usually find me building side projects or diving into emerging technologies. Let’s share insights over coffee at a new spot and spark a creative connection.",
  location: "",
  university: "",
  graduationYear: "2027",
  email: "mashribafatima@gmail.com",
  // Drop your photo in frontend/public/ and update this path (e.g. "/profile-photo.jpg").
  photoUrl: "/profile-photo.png",
  resumeUrl: "/Mashriba_Resume.pdf",
  socials: {
    github: "https://github.com/syedmashribafatima",
    linkedin: "https://www.linkedin.com/in/syed-mashriba-fatima-a2b4b1218/",
    twitter: "https://twitter.com/your-username",
  },
};

export const projects = [
  {
    id: "CNS Training Dashboard",
    title: "CNS Training Dashboard",
    description:
      "Developed a full stack training management system for AAI Lucknow, replacing manual, paper based processes with a centralized digital dashboard. The system uses a responsive front end and a Python backend integrated with Supabase (PostgreSQL) to manage trainee records, schedules, and progress tracking. Improved administrative efficiency through streamlined, centralized data storage and retrieval.",
    tech: ["Python", "Supabase(PostgreSQL)"],
    githubUrl: "https://github.com/Sumitda12/AAI-Training-Management-System",
    liveUrl: "",
    imageUrl: "/projects/cns-training-dashboard.png",
  }
];

export const skills = [
  {
    category: "Languages",
    items: ["Java", "Python", "C", "Javascript", "SQL"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs"],
  },
  {
    category: "Tools",
    items: ["Git", "Github", "VS Code"],
  },
];

export const experience = [
  {
    role: "Operational Intern",
    org: "Airport Authority of India, Lucknow",
    period: "Jun 2026 — Jul 2026",
    points: [
      "Built a web-based CNS Training Dashboard to manage trainee records, schedules, and progress, using HTML/CSS, a Python backend, and Supabase (PostgreSQL).",
      "Centralized training data storage and retrieval, streamlining tracking across sessions.",
    ],
  },
  {
    role: "Misinformation Detection System",
    org: "Final Year Project",
    period: "Apr 2026 — Present",
    points: [
      "Developing a real-time misinformation detection system for a decentralized social media platform.",
    ],
  },
  {
    role: "Bachelor's in Computer Science and Engineering",
    org: "United Institute of Technology",
    period: "2023 — 2027",
    points: [
      "Relevant coursework: Data Structures & Algorithms, Database Management Systems, Object-Oriented Programming, Operating Systems, Computer Networks.",
    ],
  },
];
