import type { Resume } from "../types.ts";

export const resume: Resume = {
  name: "Nathan Shubert-Harbison",
  role: "Senior Agentic Product Engineer",

  contact: {
    email: "hello@nathansh.com",
    site: { label: "nathansh.com", url: "https://nathansh.com" },
    linkedin: {
      label: "linkedin.com/in/nathanshubertharbison",
      url: "https://www.linkedin.com/in/nathanshubertharbison/",
    },
    location: "Berlin, Germany",
    pronouns: "they/them",
  },

  profile:
    "Senior agentic product engineer. I build product frontends and design systems in TypeScript, React and Vue, connecting 15+ years of engineering depth with the multiplier of agentic engineering. I ship LLM features, and I build the Claude Code skills, review gates and QA agents that take work from bug report to merged PR.",

  experience: [
    {
      title: "Senior Frontend Engineer",
      company: "reteach",
      descriptor: "Corporate training LMS",
      location: "Berlin, Germany",
      start: "May 2026",
      end: "Present",
      highlights: [
        "Shipped the frontend for AI Course Generation v2 on Claude (EU Bedrock): outline and lesson generation and AI editor actions, live for all editors",
        "Built 9 of the team's 37 Claude Code skills, including `/pr-preflight`, now required before every PR: six review modules, independently verified findings, browser QA and a READY or BLOCKED verdict",
        "Own the editor and learner frontend and the Storybook design system; about 290 merged PRs in six months",
      ],
    },
    {
      title: "Senior Software Developer",
      company: "Lightspeed Commerce",
      location: "Berlin, Germany",
      start: "Aug 2025",
      end: "Feb 2026",
      highlights: [
        "Built and shipped merchant-facing features in TypeScript and React on Lightspeed's commerce platform",
        "Worked on consumer payments in the Next.js Scan & Pay receipt flow",
      ],
    },
    {
      title: "Senior Frontend Engineer",
      company: "Aplos",
      location: "Remote, Vancouver, Canada",
      start: "May 2024",
      end: "Dec 2024",
      highlights: [
        "Built product features for Aplos's nonprofit accounting and donations platform",
        "Ported features from Spring Boot and Ember to a React and TypeScript platform",
      ],
    },
    {
      title: "Senior Frontend Developer",
      company: "Highspot",
      location: "Remote, Vancouver, Canada",
      start: "Feb 2023",
      end: "Mar 2024",
      highlights: [
        "Helped bring Highspot's React-based learning platform (LMS) to market",
        "Provided technical leadership and mentoring within the team",
      ],
    },
    {
      title: "Senior Frontend Developer",
      company: "1Password / AgileBits",
      location: "Remote",
      start: "Jul 2022",
      end: "Feb 2023",
      highlights: [
        "Built and maintained features in 1Password's browser extension and Electron desktop app",
        "Worked in React and TypeScript on production apps used at scale",
      ],
    },
    {
      title: "Staff Engineer, Design Systems",
      company: "Thinkific",
      descriptor: "Online course platform",
      location: "Vancouver, Canada",
      start: "Sep 2019",
      end: "Apr 2022",
      highlights: [
        "Promoted from Senior Frontend Engineer to Staff to own Thinkific's design system",
        "Primary engineer for the design system, the shared UI layer for every internal app, including the core product",
        "Built documented, reusable Storybook components and set the roadmap with design and product",
        "As Senior, built product features in React, GraphQL and Ruby on Rails on a product sprint team",
      ],
    },
    {
      title: "Senior Frontend Developer",
      company: "MEC",
      location: "Vancouver, Canada",
      start: "2016",
      end: "2019",
      pageBreakBefore: true,
      highlights: [
        "Led frontend development for customer-facing web products at MEC",
        "Developed performant, testable frontend code at scale using ES6, React, and Redux",
        "Helped move more of the frontend stack toward reusable React-based components",
      ],
    },
    {
      title: "Senior Web Developer",
      company: "Carter Hales",
      location: "Vancouver, Canada",
      start: "2015",
      end: "2016",
      highlights: [
        "Led development for a small web team delivering production client projects",
        "Built a custom API-driven system that transformed airport data for use across multiple React-based websites",
        "Worked across architecture, implementation, deployment, and client-facing delivery",
      ],
    },
    {
      title: "Web Developer",
      company: "Domain7",
      location: "Vancouver, Canada",
      start: "2012",
      end: "2015",
      highlights: [
        "Frontend across WordPress and Drupal client work; owned boilerplates, code review, and onboarding",
        "Developer on Imperial College London's website, a 2015 Webby Honoree (Websites: School/University)",
      ],
    },
    {
      title: "Freelance Web Developer/Designer",
      company: "Little Penguin Studio",
      location: "Victoria / Vancouver",
      start: "2000",
      end: "2012",
      highlights: [
        "Delivered end-to-end web solutions including design, frontend development, deployment, and client support",
      ],
    },
  ],

  projects: [
    {
      title: "Personal work",
      start: "Ongoing",
      highlights: [
        "Personal agent system: one skill and rule set shared across Claude Code and Cursor, with scheduled agents and MCP connectors",
        "FlagFolio: a native SwiftUI iOS app, live on the App Store with subscriptions",
      ],
    },
  ],

  skills: [
    {
      label: "Agentic",
      items: [
        "Claude Code",
        "Cursor",
        "Subagents",
        "MCP",
        "Spec-driven dev",
        "LLM features",
        "Playwright",
      ],
    },
    {
      label: "Frontend",
      items: [
        "TypeScript",
        "React",
        "Vue / Nuxt",
        "Next.js",
        "GraphQL",
        "Storybook",
        "Design systems",
        "Accessibility",
      ],
    },
    { label: "Also", items: ["Swift", "Rails"] },
  ],

  music:
    "Independent musician and composer with formal jazz piano training. I write, release, and perform original piano-based work alongside my engineering career.",
};
