// Homepage shows only `featured: true` projects. Move the flag to swap one in.
export const projects = [
  {
    id: "skilliton",
    featured: true,
    title: "Skilliton",
    kind: "UniHack 2026 web app",
    description:
      "A peer-to-peer skill exchange built at UniHack 2026, created mainly with Antigravity and hosted via AI Studio. Students sign in with Google, share what they can teach and what they want to learn, and get matched with partners for skill swaps. A Genkit and Gemini assistant suggests personalised matches and chats in real time, running on a Next.js and Firebase stack.",
    image: `/images/skill-issue.png`,
    width: 2048,
    height: 1168,
    alt: "Skilliton peer skill exchange web interface showing skill matching inputs and recommended student profiles",
    tags: [
      "Antigravity",
      "Next.js",
      "Firebase",
      "TypeScript",
      "Genkit",
      "Gemini",
    ],
    github: "https://github.com/pjrus/unihack-2026-final",
    visit: "https://skilliton.ai.studio",
  },
  {
    id: "inkboard",
    featured: true,
    title: "Inkboard",
    kind: "Local-first canvas app",
    description:
      "A local-first infinite canvas for handwriting, typed notes and PDF annotation. Boards live in IndexedDB on a Yjs CRDT model, so edits merge cleanly and nothing leaves your device. A built-in MCP server lets AI assistants read, preview and export boards, and an opt-in, token-authenticated loopback bridge streams their edits live and reversibly.",
    image: `/images/inkboard.png`,
    width: 1600,
    height: 1000,
    alt: "Inkboard infinite canvas workspace displaying handwritten sketches, typed notes and PDF export controls",
    tags: ["TypeScript", "Vite", "IndexedDB", "CRDT", "MCP", "Local-first"],
    github: "https://github.com/pjrus/inkboard",
    visit: "https://pjrus.github.io/inkboard/",
  },
  {
    id: "braille-visualiser",
    featured: true,
    title: "Braille Keyboard Visualiser",
    kind: "3D assistive hardware tool",
    description:
      "A 3D visualiser for exploring Hable-inspired braille keyboard layouts in the browser. Switch between five layouts, from Triangular to Chameleon, and tune key indent, incline angle and key diameter live. Type with Perkins-style chords on clickable 3D dots, remap shortcuts, and save PNG screenshots from preset camera angles, all rendered in Three.js.",
    image: `/images/visualiser.png`,
    width: 2880,
    height: 1800,
    alt: "Braille Keyboard Visualiser 3D model with six tactile key dots and layout geometry sliders",
    tags: ["Next.js", "React", "Three.js", "TypeScript", "WebGL"],
    github: "https://github.com/pjrus/braille-keyboard-visualizer",
    visit: "https://pjrus.github.io/braille-keyboard-visualizer/",
  },
  {
    id: "ressie",
    featured: true,
    title: "Ressie",
    kind: "Local-first LaTeX tool",
    description:
      "A local-first resume builder that turns simple form fields into polished LaTeX, with no LaTeX knowledge needed. A WebAssembly TeX engine compiles in the browser as you type, with a live PDF preview across four templates including Jake's Resume and Awesome-CV. A local MCP server and a WebMCP interface let AI assistants like Claude and Codex edit sections, tailor a resume to a job ad and check it for ATS, and an opt-in loopback bridge shows their edits live in the preview.",
    image: `/images/ressie.png`,
    width: 1024,
    height: 640,
    alt: "Ressie split-pane resume editor with structured form inputs beside a live rendered LaTeX document preview",
    tags: [
      "React",
      "Vite",
      "JavaScript",
      "LaTeX",
      "WebAssembly",
      "MCP",
      "Local-first",
    ],
    github: "https://github.com/pjrus/ressie",
    visit: "https://pjrus.github.io/ressie/",
  },
  {
    id: "trackie",
    title: "Trackie",
    kind: "Local-first workspace",
    description:
      "A private, local-first workspace for tracking job applications from first save through to offer.",
    image: `/images/trackie.png`,
    alt: "Trackie local-first job application Kanban board with search, filter and pipeline tracking views",
    tags: ["Next.js", "React", "TypeScript", "Local-first", "dnd-kit"],
    github: "https://github.com/pjrus/trackie",
    visit: "https://pjrus.github.io/trackie/kanban/",
  },
  {
    id: "pomo-app",
    featured: false,
    device: "phone",
    title: "Pomo App",
    kind: "Expo mobile app",
    description:
      "A cross-platform Pomodoro focus timer built with Expo, React Native and TypeScript for structured study and work sessions. Switch smoothly between focus, short break and long break intervals with clear session tracking, tactile controls and persistent local preferences in an intuitive mobile interface.",
    image: `/images/pomo-app.svg`,
    alt: "Pomo App mobile Pomodoro timer showing Focus mode active, a 25:00 circular progress ring for Session 1 of 4, current task label, and Start, Reset and Skip controls",
    tags: ["Expo", "React Native", "TypeScript", "Mobile UI", "Local storage"],
    github: "https://github.com/pjrus/pomo-app",
  },
];

export const education = [
  {
    period: "Jan 2024 – Jul 2027",
    institution: "Monash University",
    location: "Clayton, Victoria",
    award: "Bachelor of Computer Science",
    detail: "Mathematics minor · WAM 74.703 · GPA 3.045",
  },
  {
    period: "Jan 2019 – Dec 2023",
    institution: "Viewbank College",
    location: "Rosanna, Victoria",
    award: "Victorian Certificate of Education (VCE)",
    detail: "ATAR 90.15",
  },
];

export const experience = [
  {
    period: "Mar 2026 – present",
    role: "Web Developer",
    organisation: "Ocean Connect",
    location: "Remote",
    summary:
      "I volunteer with Ocean Connect to lead a full visual redesign and rebuild of its public website so community programmes, events and citizen science projects are easier to find. I presented multiple UI layout concepts to stakeholders, iterated on feedback to reach an approved direction (still unpublished), managed content migration, and integrated tools for memberships, donations and the online store while payment integration remains pending.",
  },
  {
    period: "Feb 2026 – present",
    role: "Operations Officer",
    organisation: "Monash Assistive Technology Team",
    location: "Clayton, Victoria, Australia",
    summary:
      "I help build and deploy AI automations, custom Discord bots and internal tools for the Processes & Systems branch to simplify team communication and reduce repetitive work. Alongside teammates, I design, test and maintain automated workflows and help keep technical operations and project delivery running smoothly across the team’s accessibility projects.",
  },
  {
    period: "Aug 2025 – present",
    role: "Project Coordinator",
    organisation: "Monash Assistive Technology Team",
    location: "Clayton, Victoria, Australia",
    summary:
      "I lead the Tactile Display Project, collaborating with our academic supervisor and project officers to design low-cost refreshable Braille displays and Braille keyboards. I also built a browser-based simulator to validate layout decisions before prototyping, design user surveys, lead development of the companion React Native app, and run school demonstrations to promote user-centred design.",
  },
  {
    period: "Jun 2026 – Sep 2026",
    role: "Full-Stack Engineering Intern",
    organisation: "PlasmIT Vector",
    location: "Docklands, Victoria, Australia · Remote",
    summary:
      "Built mobile and Next.js web applications across the user interface, backend and database layers. Worked with engineers to implement, test and document new features, diagnose and resolve defects across the stack, and follow agreed development practices.",
  },
  {
    period: "Mar 2026 – Jul 2026",
    role: "Outreach Officer",
    organisation: "Monash Assistive Technology Team",
    location: "Clayton, Victoria, Australia",
    summary:
      "Worked with schools supporting students with disabilities to plan workshops and demonstrate how tactile displays work in person. Kept in touch with school staff between programmes to coordinate scheduling, gather feedback and promote user-centred accessibility design.",
  },
  {
    period: "Mar 2025 – Aug 2025",
    role: "Projects Officer",
    organisation: "Monash Assistive Technology Team",
    location: "Clayton, Victoria, Australia",
    summary:
      "Collaborated with our academic supervisor and fellow project officers to brainstorm accessibility solutions for blind and low-vision users. Designed, developed and tested early tactile display components and helped document findings to guide the next iteration of the hardware.",
  },
];

// About page timeline. Facts only: no awards or metrics that aren't on the résumé.
export const milestones = [
  {
    date: "Dec 2023",
    kind: "study",
    title: "Finished VCE with an ATAR of 90.15",
    detail: "Viewbank College, Rosanna.",
  },
  {
    date: "Jan 2024",
    kind: "study",
    title: "Started Computer Science at Monash",
    detail: "Bachelor of Computer Science with a Mathematics minor.",
  },
  {
    date: "Mar 2025",
    kind: "work",
    title: "Joined the Monash Assistive Technology Team",
    detail:
      "Designed and tested tactile display parts for blind and low-vision users.",
  },
  {
    date: "Aug 2025",
    kind: "lead",
    title: "Took the lead on the Tactile Display Project",
    detail:
      "Became Project Coordinator for a low-cost refreshable Braille display.",
  },
  {
    date: "Feb 2026",
    kind: "project",
    title: "Built Skilliton at UniHack 2026",
    detail:
      "A skill exchange where a Gemini assistant suggests who could teach you.",
    project: "skilliton",
  },
  {
    date: "Mar 2026",
    kind: "work",
    title: "Started rebuilding Ocean Connect’s website",
    detail: "Volunteer redesign, approved by the Ocean Connect team.",
  },
  {
    date: "Apr 2026",
    kind: "project",
    title: "Released the Braille Keyboard Visualiser",
    detail:
      "A 3D model to compare keyboard layouts before building a prototype.",
    project: "braille-visualiser",
  },
  {
    date: "Jun 2026",
    kind: "work",
    title: "Full-stack internship at PlasmIT Vector",
    detail:
      "Built mobile and Next.js apps across the interface, backend and database.",
  },
  {
    date: "Sep 2026",
    kind: "project",
    title: "Launched Inkboard",
    detail: "A local-first canvas for handwriting, notes and PDF annotation.",
    project: "inkboard",
  },
  {
    date: "Jul 2027",
    kind: "study",
    title: "Graduating from Monash",
    detail: "Looking for graduate full-stack roles in Melbourne.",
    upcoming: true,
  },
];
