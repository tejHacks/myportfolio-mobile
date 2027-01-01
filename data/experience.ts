/** Work history and education, newest first. */
export interface Experience {
  company: string;
  type?: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
  current: boolean;
}

export const experiences: Experience[] = [
  {
    company: "Favourite Books World",
    type: "Book publisher",
    role: "Freelance Mobile Developer",
    period: "Nov 2026 – Present",
    location: "Remote",
    description:
      "I built the publisher's staff app and public website: where each book is in production, who is doing what, HR, finance and an enquiry inbox.",
    highlights: ["Staff app in Expo and Firebase, with roles for each team", "Public website and enquiry inbox"],
    tags: ["React Native", "Expo", "TypeScript", "Firebase"],
    current: true,
  },
  {
    company: "CSMTech",
    type: "NYSC service year",
    role: "Project Lead & Frontend Developer",
    period: "Apr 2026 – Nov 2026",
    location: "Nigeria",
    description:
      "I led the repair marketplace project, where customers find technicians and follow a repair to the end. I ran the calls, worked with the UI and UX designers and backend developers, and built the frontend myself.",
    highlights: [
      "Led the designers and backend developers on the marketplace, and ran the project calls",
      "Built 50+ screens across the customer and technician journeys",
      "Frontend development from design to working app",
    ],
    tags: ["React Native", "Expo", "TypeScript", "Team leadership"],
    current: false,
  },
  {
    company: "LumiCare & MamaCare",
    type: "Maternal and newborn health",
    role: "Lead Engineer",
    period: "Mar 2025 – Oct 2026",
    location: "Nigeria",
    description:
      "One product for mothers and newborns. MamaCare covers pregnancy and the months after birth, and LumiCare helps caregivers and health workers spot newborn jaundice early. I led the engineering: the Expo app, records that work offline, and the model that checks every eye photo on the phone. It won the MTN PachiPanda Challenge 3.0 and represented Nigeria at the Africa finale.",
    highlights: [
      "1st place, MTN PachiPanda Challenge 3.0 (₦5 million team prize)",
      "Eye-photo checks on the phone with YOLOv8 and ONNX Runtime",
      "Encrypted offline records, PDF export and follow-up reminders",
      "Pregnancy and fetal development tracking, weekly guidance and wellness tools",
      "20 language options, including Yoruba, Igbo and Hausa",
    ],
    tags: ["React Native", "Expo", "TypeScript", "ONNX Runtime", "SQLite", "Firebase"],
    current: false,
  },
  {
    company: "Kairos Initiative",
    role: "Mobile Developer",
    period: "Oct 2025 – Aug 2026",
    location: "Remote",
    description:
      "Led mobile development for a prayer reminder application built around consistency, offline access, and timely notifications. Worked through the less glamorous parts of mobile engineering: background tasks, state, notifications, and production behaviour.",
    highlights: ["Scheduled prayer notifications", "Background task handling", "Offline-first architecture", "Bible verse integration"],
    tags: ["React Native", "Expo", "TypeScript", "Notifications"],
    current: false,
  },
  {
    company: "Exodox",
    role: "Frontend & Mobile Developer",
    period: "Jun 2025 – Mar 2026",
    location: "Remote",
    description:
      "I led the frontend for two products, an online marketplace in Next.js and a ride-hailing app, along with the admin dashboards behind them. Together they came to more than 80 screens.",
    highlights: ["Marketplace built in Next.js", "Ride-hailing app in React Native", "Admin dashboards for both products", "80+ screens in total"],
    tags: ["Next.js", "React", "React Native", "TypeScript"],
    current: false,
  },
  {
    company: "HNG Internship",
    role: "Mobile Developer Intern",
    period: "Oct 2025 – Dec 2025",
    location: "Remote",
    description: "I shipped a Bible quiz game with a remote team, working through Git, code reviews and short deadlines.",
    highlights: ["Shipped a Bible quiz game", "Code review and teamwork on a remote team"],
    tags: ["React Native", "Git", "Teamwork"],
    current: false,
  },
  {
    company: "Midas-Tech Training Institute",
    role: "Programming Instructor & Lead Frontend Mentor",
    period: "Jun 2024 – Oct 2024",
    location: "Nigeria",
    description:
      "Taught and mentored developers through frontend and backend fundamentals, while helping students move from tutorials into actually building software.",
    highlights: ["Mentored 20+ students", "React & JavaScript instruction", "Laravel & backend fundamentals", "Project-based learning"],
    tags: ["Teaching", "React", "Laravel", "JavaScript"],
    current: false,
  },
  {
    company: "ATC Africa",
    role: "Community Lead",
    period: "Feb 2024 – Dec 2024",
    location: "Remote",
    description:
      "Led developer-focused community initiatives, helping beginners learn by doing through technical sessions, code-alongs, mentorship, and open-source activities.",
    highlights: ["Developer workshops", "Code-along sessions", "Mentorship programmes", "50+ developers reached"],
    tags: ["Leadership", "Community", "Mentorship", "Open Source"],
    current: false,
  },
  {
    company: "Ntech Systems",
    role: "Web Developer & Web Development Trainer",
    period: "Jun 2023 – Nov 2023",
    location: "Nigeria",
    description:
      "I built websites in PHP and JavaScript and taught web development to more than 20 students. I also ran the school's learning management system and looked after its computers and network.",
    highlights: ["Taught 20+ students web development, Git and JavaScript basics", "Managed the school's learning management system", "Set up Linux machines, networking and day-to-day troubleshooting"],
    tags: ["PHP", "JavaScript", "Git", "Linux", "Networking"],
    current: false,
  },
];

export const education = {
  school: "Achievers University, Owo",
  degree: "B.Sc. Computer Science",
  period: "2021 – 2025",
  achievements: ["President, Computer Science Department", "SRC Lead", "Class Representative", "Lead & Mentor at ATC Africa"],
  coursework: ["Software Engineering", "Data Structures & Algorithms", "Artificial Intelligence", "Object-Oriented Programming", "Cybersecurity", "Human-Computer Interaction"],
};
