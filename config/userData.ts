export interface PersonalInfo {
  name: string;
  profession: string;
  email: string;
  github: string;
  twitter: string;
  linkedIn: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  link: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  Livelink?: string;
  gitHubLink: string;
  imageSrc?: string;
  date: string;
  working?: boolean;
}

export interface LastUpdated {
  date: string;
  time: string;
}

export interface UserData {
  personalInfo: PersonalInfo;
  about: string;
  summary: string;
  experience: Experience[];
  projects: Project[];
  lastUpdated: LastUpdated;
}

const userData: UserData = {
  personalInfo: {
    name: "DIVYAM SHARMA",
    profession: "SOFTWARE ENGINEER",
    email: "divyam.7379@gmail.com",
    github: "https://github.com/div02-afk",
    twitter: "https://x.com/DivyamsSharma",
    linkedIn: "https://www.linkedin.com/in/sharma-divyam/",
  },
  about:
"Hello, I'm Divyam Sharma.\n I build scalable, reliable software and continuously improve by exploring new technologies and ideas.",
  summary:
    "I'm a software engineer focused on backend systems, performance and developer tools. I've interned at Lumyst, Mastercard and LeadExpo, and built projects like a distributed task queue in Go and Redis and a search CLI in Rust.",
  experience: [
    {
      id: 1,
      role: "Software Engineer Intern",
      company: "Lumyst",
      startDate: "Nov 2025",
      endDate: "Mar 2026",
      link: "https://www.lumystai.com/",
    },
    {
      id: 2,
      role: "Software Engineer Intern",
      company: "Mastercard",
      startDate: "May 2025",
      endDate: "Jul 2025",
      link: "https://www.mastercard.com/",
    },
    {
      id: 3,
      role: "Backend developer Intern",
      company: "LeadExpo",
      startDate: "Jan 2025",
      endDate: "Mar 2025",
      link: "",
    },
  ],
  projects: [
    {
      title: "native-threads",
      description:
        "A Node.js addon that runs TypeScript functions on real OS threads. Compiles them to native code, with shared memory and locks.",
      tags: ["TYPESCRIPT", "NODE.JS", "C++", "N-API", "MULTITHREADING"],
      Livelink: "https://www.npmjs.com/package/native-threads",
      gitHubLink: "https://github.com/div02-afk/native-threads",
      imageSrc: "/projects/native-threads.webp",
      date: "DEC 2026",
      working: false,
    },
    {
      title:"Task-Queue",
      description: "A distributed task queue system built with go and redis, designed for performance, isolation and scalability.",
      tags: ["GO", "REDIS", "DOCKER", "WASM"],
      gitHubLink: "https://github.com/div02-afk/task-queue",
      imageSrc: "/projects/task-queue.webp",
      date: "MAR 2026",
      working: false,
    },
    {
      title: "Light Hooks",
      description:
        "A React and TypeScript based hook library for rapid web development.",
      tags: ["Typescript", "React.js"],
      Livelink: "https://www.lighthooks.com/",
      gitHubLink: "https://github.com/Gourav2609/light-hooks",
      imageSrc: "/projects/lighthooks.webp",
      date: "AUG 2025",
      working: false,
    },
    {
      title: "MEET-BOT",
      description: "Real-Time Meeting Transcription Made Effortless",
      tags: ["NODE.JS", "WebSocket", "Redis", "Puppeteer"],
      gitHubLink: "https://github.com/Lokendrakushwah12/meet-bot",
      imageSrc: "/projects/meet-bot.webp",
      date: "MAR 2025",
      working: false,
    },
    {
      title: "Cauldron",
      description:
        "Video generation platform that allows users to create videos using AI.",
      tags: [
        "REACT.JS",
        "MOVIEPY",
        "PYTHON",
        "PILLOW",
        "EDGE TTS",
        "BEAUTIFULSOUP",
      ],
      Livelink: "https://cauldron-nine.vercel.app/",
      gitHubLink: "https://github.com/Statwals/cauldron",
      imageSrc: "/projects/cauldron.webp",
      date: "OCT 2024",
      working: false,
    },
    {
      title: "Simple Search",
      description:
        "Rust CLI that performs Google Custom Search queries, optionally summarizes results with Gemini, and supports Pirate Bay scraping.",
      tags: ["RUST", "TOKIO", "REQWEST", "CLAP", "HEADLESS CHROME"],
      gitHubLink: "https://github.com/div02-afk/simpleSearch",
      // Placeholder image (update when a dedicated image is added)
      imageSrc: "/projects/simple-search.webp",
      Livelink:"https://crates.io/crates/simpleSearch",
      date: "NOV 2024",
      working: false,
    },
    {
      title: "Simple Share",
      description:
        "Peer-to-peer file sharing app using WebRTC, multi-connection splitting, and a lightweight Socket.IO signaling server.",
      tags: [
        "WEBRTC",
        "REACT",
        "VITE",
        "SOCKET.IO",
        "TAILWIND CSS",
        "FILE TRANSFER",
      ],
      gitHubLink: "https://github.com/div02-afk/simpleShare",
      // Placeholder image (update when a dedicated image is added)
      imageSrc: "/projects/simple-share.webp",
      Livelink:"https://simpleshare.vercel.app/",
      date: "SEP 2024",
      working: false,
    },
  ],
  lastUpdated: {
    date: "SEPT 02, 2025",
    time: "23:36 PM IST",
  },
};

export default userData;
