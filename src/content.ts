export const profile = {
  name: "Mahim Khan",
  email: "engr.mahim.khan.98@gmail.com",
  github: "https://github.com/Mahim-Khan",
  linkedin: "https://linkedin.com/in/mahim-khan-dev",
  resume: "/Mahim_Khan_CV.pdf",
};

export const projects = [
  {
    id: "onubot",
    name: "Onubot",
    category: "Healthcare · Mobile & applied AI",
    description:
      "Making the journey from finding a doctor to receiving care feel connected.",
    role: "Full-stack Engineer · AnchorBlock",
    tags: ["Flutter", "Firebase", "Genkit", "Gemini", "LiveKit"],
    overview:
      "An AI-assisted healthcare platform connecting patient and doctor experiences, from discovery and appointment booking to video consultations, prescriptions, and medical-document sharing.",
    contributions: [
      "Develop patient and doctor application workflows with Flutter and Riverpod.",
      "Build and integrate backend services using Firebase and TypeScript Cloud Functions.",
      "Contribute AI-assisted experiences with Genkit and Gemini, alongside video consultation workflows with LiveKit.",
    ],
    link: "https://play.google.com/store/apps/details?id=com.anchorblock.onubot",
    linkLabel: "View on Google Play",
  },
  {
    id: "payments",
    name: "Digital payments",
    category: "Fintech · Full-stack engineering",
    description:
      "Connecting mobile interfaces with the systems that move money.",
    role: "Full-stack Engineer",
    tags: ["Flutter", "FastAPI", "PostgreSQL", "Docker"],
    overview:
      "A mobile and web payments platform covering authentication, identity verification, wallets, and transfers. My contribution spans Flutter interfaces and backend integrations.",
    contributions: [
      "Contributed mobile and web features across authentication, identity verification, and wallet workflows.",
      "Connected Flutter interfaces with Python / FastAPI backend services.",
      "Worked with Supabase / PostgreSQL and containerized services using Docker.",
    ],
    link: null,
    linkLabel: null,
  },
  {
    id: "automation",
    name: "Automation, observed",
    category: "Financial services · Reliability",
    description:
      "Keeping USSD and mobile automation visible, measurable, and running.",
    role: "Maintenance Engineer",
    tags: ["Python", "Appium", "NestJS", "React"],
    overview:
      "Maintenance and service support for an existing financial-services automation platform covering USSD and mobile-app operations, execution monitoring, failure tracking, and response-time reporting.",
    contributions: [
      "Maintained and supported existing USSD and mobile-app automation services.",
      "Worked with execution monitoring, failure tracking, and response-time reporting.",
      "Supported a platform built with Python, Appium, React, TypeScript / NestJS, and Docker.",
    ],
    link: null,
    linkLabel: null,
  },
] as const;

export type Project = (typeof projects)[number];

export const expertise = [
  {
    title: "Interfaces that feel right.",
    label: "Mobile & web",
    description:
      "Responsive experiences, predictable state, and attention to the details people actually feel.",
    tags: [
      "Flutter / Dart",
      "Riverpod / BLoC",
      "Next.js / React",
      "Dart isolates",
    ],
    kind: "mobile",
  },
  {
    title: "Intelligence with intention.",
    label: "Applied AI",
    description:
      "Useful AI experiences with model routing, conversation context, evaluation, and data boundaries.",
    tags: [
      "Gemini / DeepSeek",
      "Firebase Genkit",
      "LangSmith / Langfuse",
      "Data masking",
    ],
    kind: "ai",
  },
  {
    title: "The systems behind it.",
    label: "Backend & infrastructure",
    description:
      "Real-time services, thoughtful data models, and the infrastructure to bring them into production.",
    tags: [
      "Node.js / TypeScript",
      "Django / FastAPI",
      "PostgreSQL / Redis",
      "AWS / Docker",
    ],
    kind: "backend",
  },
] as const;
