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
    "Senior product engineer with over 15 years of building product frontends and design systems, mostly in TypeScript, React and Vue. These days I also ship LLM features and build the agentic tooling my team uses to take work from bug report to merged pull request.",

  experience: [
    {
      title: "Senior Frontend Engineer",
      company: "reteach",
      descriptor: "Corporate training LMS",
      location: "Berlin, Germany",
      start: "May 2026",
      end: "Present",
      highlights: [
        "Build the frontend for the product's LLM features",
        "Build the team's agentic tooling, including the review and QA steps every pull request now goes through",
        "Own the editor and learner frontend, and the design system behind them",
      ],
    },
    {
      title: "Senior Software Developer",
      company: "Lightspeed Commerce",
      location: "Berlin, Germany",
      start: "Aug 2025",
      end: "Feb 2026",
      highlights: [
        "Built merchant-facing features for a commerce platform in TypeScript and React",
        "Worked on consumer payment flows built with Next.js",
      ],
    },
    {
      title: "Senior Frontend Engineer",
      company: "Aplos",
      location: "Remote, Vancouver, Canada",
      start: "May 2024",
      end: "Dec 2024",
      highlights: [
        "Moved a nonprofit accounting and donations platform from Spring Boot and Ember to React and TypeScript",
      ],
    },
    {
      title: "Senior Frontend Developer",
      company: "Highspot",
      location: "Remote, Vancouver, Canada",
      start: "Feb 2023",
      end: "Mar 2024",
      highlights: [
        "Helped bring a React-based learning platform to market",
        "Provided technical leadership and mentored engineers on the team",
      ],
    },
    {
      title: "Senior Frontend Developer",
      company: "1Password / AgileBits",
      location: "Remote",
      start: "Jul 2022",
      end: "Feb 2023",
      highlights: [
        "Built features for a browser extension and an Electron desktop app, in React and TypeScript",
      ],
    },
    {
      title: "Senior Frontend Engineer, then Staff Engineer, Design Systems",
      company: "Thinkific",
      descriptor: "Online course platform",
      location: "Vancouver, Canada",
      start: "Sep 2019",
      end: "Apr 2022",
      highlights: [
        "Promoted to lead the design system, the shared UI layer for every internal app, including the core product",
        "Built documented, reusable components in Storybook and set the roadmap with design and product",
        "Before that, built product features in React, GraphQL and Ruby on Rails on a sprint team",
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
        "Led frontend development for the online store and set its architecture",
        "Moved the codebase to reusable React and Redux components",
        "Did UX research and UI design for checkout",
        "Interviewed, hired and trained frontend, UX and UI staff",
      ],
    },
    {
      title: "Senior Web Developer",
      company: "Carter Hales",
      location: "Vancouver, Canada",
      start: "2015",
      end: "2016",
      highlights: [
        "Led a small development team inside a design agency",
        "Built API-driven React sites for agency clients",
        "Ran content workshops with clients and drew up sitemaps and wireframes",
      ],
    },
    {
      title: "Web Developer",
      company: "Domain7",
      location: "Vancouver, Canada",
      start: "2012",
      end: "2015",
      highlights: [
        "Built frontends for WordPress and Drupal client sites",
        "Looked after the team's boilerplates, code review and onboarding",
      ],
    },
    {
      title: "Freelance Web Developer/Designer",
      company: "Little Penguin Studio",
      location: "Victoria / Vancouver",
      start: "2000",
      end: "2012",
      highlights: ["Designed, built and supported websites for my own clients"],
    },
  ],

  projects: [
    {
      title: "Personal work",
      start: "Ongoing",
      highlights: [
        "Built my own agent setup: shared skills and rules for coding agents, plus scheduled agents connected to my mail, calendar and docs",
        "Built and shipped a native iOS app in SwiftUI, now live on the App Store with subscriptions",
      ],
    },
  ],

  skills: [
    {
      label: "Agentic & AI",
      items: ["Claude Code", "Cursor", "MCP", "LLM integration", "Spec-driven development"],
    },
    {
      label: "Frontend",
      items: [
        "TypeScript",
        "JavaScript",
        "React",
        "Vue / Nuxt",
        "Next.js",
        "GraphQL",
        "Storybook",
        "Design systems",
        "Accessibility",
        "Redux",
      ],
    },
    { label: "Testing", items: ["Playwright"] },
    { label: "Also", items: ["SwiftUI", "Ruby on Rails"] },
  ],

  music:
    "Independent musician and composer with formal jazz piano training. I write, release, and perform original piano-based work alongside my engineering career.",
};
