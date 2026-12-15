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
      "Health conversations, medical reports, and consultations — connected in one app.",
    role: "Full-stack Engineer · AnchorBlock",
    tags: ["Flutter", "Firebase", "Genkit", "Gemini", "LiveKit"],
    overview:
      "An AI-assisted healthcare app bringing together English and Bangla health conversations, prescription and report uploads, doctor discovery, appointments, and video consultations. Patient and doctor workflows connect everyday questions, visits, and medical documents in one mobile experience.",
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

export const onubotShowcase = {
  features: [
    {
      title: "English & Bangla",
      detail: "Conversational health information in two languages.",
    },
    {
      title: "Reports & prescriptions",
      detail: "Upload medical documents and understand key details.",
    },
    {
      title: "Connected consultations",
      detail:
        "Doctor profiles, appointment queues, video visits, and prescription review.",
    },
    {
      title: "Personalized experience",
      detail:
        "Health profiles, light and dark themes, and appointment notifications.",
    },
  ],
  screenshots: [
    {
      src: "/projects/onubot/anchorblock-product.webp",
      thumbnail: "/projects/onubot/anchorblock-product.webp",
      fullSize: "/projects/onubot/anchorblock-product.png",
      title: "The connected care experience",
      alt: "Onubot health assistant, doctor profile, and prescription screens published by AnchorBlock",
      credit: "AnchorBlock product showcase",
      source: "https://www.anchorblock.ai/#products",
      width: 1746,
      height: 1072,
    },
    {
      src: "/projects/onubot/app-screen-1.webp",
      thumbnail: "/projects/onubot/app-screen-1-thumb.webp",
      fullSize: "/projects/onubot/app-screen-1.webp",
      title: "Meet Onu",
      alt: "Published Onubot welcome screen showing English and Bangla language selection",
      credit: "Onubot on Google Play",
      source:
        "https://play.google.com/store/apps/details?id=com.anchorblock.onubot",
      width: 1080,
      height: 1920,
    },
    {
      src: "/projects/onubot/app-screen-2.webp",
      thumbnail: "/projects/onubot/app-screen-2-thumb.webp",
      fullSize: "/projects/onubot/app-screen-2.webp",
      title: "Conversations with Onu",
      alt: "Published Onubot chat screen with health topics and a message composer",
      credit: "Onubot on Google Play",
      source:
        "https://play.google.com/store/apps/details?id=com.anchorblock.onubot",
      width: 1080,
      height: 1920,
    },
    {
      src: "/projects/onubot/app-screen-3.webp",
      thumbnail: "/projects/onubot/app-screen-3-thumb.webp",
      fullSize: "/projects/onubot/app-screen-3.webp",
      title: "Medical documents, together",
      alt: "Published Onubot document library with reports and prescriptions",
      credit: "Onubot on Google Play",
      source:
        "https://play.google.com/store/apps/details?id=com.anchorblock.onubot",
      width: 1080,
      height: 1920,
    },
    {
      src: "/projects/onubot/app-screen-4.webp",
      thumbnail: "/projects/onubot/app-screen-4-thumb.webp",
      fullSize: "/projects/onubot/app-screen-4.webp",
      title: "Language and appearance",
      alt: "Published Onubot settings screen with dark mode, text size, and language options",
      credit: "Onubot on Google Play",
      source:
        "https://play.google.com/store/apps/details?id=com.anchorblock.onubot",
      width: 1080,
      height: 1920,
    },
    {
      src: "/projects/onubot/anchorblock-profile.png",
      thumbnail: "/projects/onubot/anchorblock-profile.png",
      fullSize: "/projects/onubot/anchorblock-profile.png",
      title: "Featured on AnchorBlock",
      alt: "Captured screenshot of the Onubot project section on AnchorBlock’s public company website",
      credit: "AnchorBlock company profile · captured December 2026",
      source: "https://www.anchorblock.ai/#products",
      width: 958,
      height: 937,
    },
  ],
} as const;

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
