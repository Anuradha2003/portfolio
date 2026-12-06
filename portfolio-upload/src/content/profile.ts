/**
 * Everything personal on the site lives in src/content: this file (profile, experience,
 * skills) and case-studies.ts (the project write-ups). The components only lay it out.
 */

export const site = {
  name: "Anuradha Chintala",
  role: "Frontend Developer",
  // What screen readers and search engines get. On screen, the headline shows
  // headlineLead and then cycles through headlineWords.
  headline: "I build fast, reliable web apps with React and Next.js.",
  headlineLead: "I build fast, reliable",
  headlineWords: ["dashboards.", "marketplaces.", "web platforms.", "mobile apps."],
  intro:
    "I’ve shipped role-based dashboards, form-heavy platforms, a peer-to-peer marketplace and a cross-platform app on iOS and Android, and I build with Next.js (this site is one). Currently at Mentor Nest Animation; before that, client projects at Chetu.",
  // Your photo: put the file in /public (for example public/photo.jpg) and set "/photo.jpg" here.
  // While this is empty, the About section shows your initials instead.
  photo: "",
  // About section, in your own words. A draft: edit it until it sounds like you.
  about: [
    "I like the part of frontend work where product and engineering meet: taking a messy workflow and turning it into a screen people can use without thinking about it.",
    "At Chetu I built role-based dashboards, form-heavy apps and a peer-to-peer marketplace for clients. At Mentor Nest Animation I build interactive learning products for the web, iOS and Android. In both, I care about fast first loads, components other people can reuse, and interfaces that work as well with a keyboard as with a mouse.",
  ],
  languages: ["English", "Telugu", "Hindi"],
  // The two rows of the scrolling stack strip under the hero.
  marquee: [
    ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "React Context", "Formik", "HTML5", "CSS3"],
    ["Ionic React", "Capacitor", "Vite", "Node.js", "MongoDB", "Firebase", "REST APIs", "Git", "React Select", "Responsive design"],
  ],
  email: "chintala2003anuradha@gmail.com",
  // CHECK: your resume links to linkedin.com/in/anuradha-chintala, but Naukri lists the URL below.
  // Open both and keep whichever one is really your profile.
  linkedin: "https://www.linkedin.com/in/anuradha-chintala-14744524a/",
  // Your GitHub profile (https://github.com/…). The GitHub link stays hidden while this is empty.
  github: "",
  // This site's repository once you've pushed it. The "View source" links stay hidden while this is empty.
  sourceUrl: "",
  resume: "/resume.pdf",
  noticePeriod: "1 month",
  openTo: ["Hyderabad", "Bengaluru", "Pune", "Chennai", "Noida"],
  copyrightYear: 2026,
};

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "30%", label: "faster initial load on a production app" },
  { value: "40%", label: "faster content updates with a config-driven architecture" },
  { value: "20+", label: "modules running on one shared UI shell" },
  { value: "350+", label: "users on a React app I developed" },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  points: string[];
  /** One line of results, shown highlighted under the bullets. Numbers are bolded automatically. */
  impact?: string;
  also?: string;
};

export const experience: Job[] = [
  {
    company: "Mentor Nest Animation",
    role: "Frontend Developer",
    period: "Nov 2025 – present",
    points: [
      "Delivered 20+ interactive modules for Macmillan on a JSON config architecture, so editors change content without code. Update turnaround dropped 40%.",
      "Built the shared UI shell and asset-preloading pipeline (React, TypeScript, Context, Vite) that every module uses for scoring, timers and navigation.",
      "Launched Learn and Play on iOS and Android with Ionic React and Capacitor: parent onboarding, passkey sign-in, child profiles and a parent dashboard.",
      "Cut initial load time by 30% on the Hindi Pathshala app by lazy-loading audio and compressing media.",
    ],
    impact:
      "Content updates 40% faster across 20+ modules, a 30% faster first load on a production app, and a learning app live on iOS and Android.",
    also: "Also: a pictograph data engine, a multi-language audiobook and 3D geometry modules in Babylon.js.",
  },
  {
    company: "Chetu",
    role: "Software Developer · React frontend",
    // CHECK: your resume says Dec 2023, Naukri says Apr 2024. Use the date on your offer letter.
    period: "Dec 2023 – Oct 2025",
    points: [
      "Built role-based CRM dashboards for three user roles on one shared component library; its tables, charts and filters were adopted by other teams.",
      "Built offer, counter-offer and accept flows with optimistic UI for a trading marketplace, plus the Node.js and MongoDB APIs behind them.",
      "Built form-heavy data entry (Formik, React Select, custom validation) and Redux state for a nutrition app with 350+ users.",
      "Recognised for on-time delivery and UI performance work across 3 client platforms.",
    ],
    impact:
      "Dashboard components adopted by other teams, a nutrition app serving 350+ users, and recognition for on-time delivery across 3 client platforms.",
  },
];

// CHECK: your resume says B.E., Naukri says B.Tech. Use the exact name on your degree certificate.
export const education = {
  degree: "Bachelor’s degree in Computer Science",
  school: "NRI Institute of Technology, Andhra Pradesh",
  period: "2020 – 2024",
  score: "83%",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Core", items: ["React", "Next.js (App Router)", "TypeScript", "JavaScript (ES6+)"] },
  { group: "State & data", items: ["Redux Toolkit", "Redux Thunk", "React Context", "REST APIs"] },
  { group: "UI", items: ["Tailwind CSS", "CSS3", "HTML5", "React Bootstrap", "Responsive design"] },
  { group: "Forms", items: ["Formik", "React Select", "Validation schemas"] },
  { group: "Mobile", items: ["Ionic React", "Capacitor (iOS & Android)"] },
  { group: "Tools & backend", items: ["Git", "Vite", "Firebase", "Node.js", "MongoDB"] },
];
