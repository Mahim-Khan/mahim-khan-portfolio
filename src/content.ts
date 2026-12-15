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
      "A healthcare app with AI chat, medical documents, appointments, and video consultations.",
    role: "Full-stack Engineer · AnchorBlock",
    tags: ["Flutter", "Firebase", "Genkit", "Gemini", "LiveKit"],
    overview:
      "An AI-assisted healthcare app bringing together English and Bangla health conversations, prescription and report uploads, doctor discovery, appointments, and video consultations. Patient and doctor workflows connect everyday questions, visits, and medical documents in one mobile experience.",
    contributions: [
      "Develop patient and doctor application workflows with Flutter and Riverpod.",
      "Build and integrate backend services using Firebase and TypeScript Cloud Functions.",
      "Contribute AI-assisted experiences with Genkit and Gemini, alongside video consultation workflows with LiveKit.",
    ],
    link: "https://play.google.com/store/apps/details, id=com.anchorblock.onubot",
    linkLabel: "View on Google Play",
  },
  {
    id: "muslim-corner",
    name: "Muslim Corner",
    category: "Lifestyle · Published Flutter app",
    description:
      "Prayer schedules, worship tracking, and a Zakat calculator in one Flutter app.",
    role: "Lead Engineer · AgileCrafts LTD",
    tags: ["Flutter", "Firebase", "PHP", "MySQL"],
    overview:
      "A Flutter application that brings prayer schedules, a countdown to the next prayer, worship tracking, and a Zakat calculator into one daily experience. Account sign-in lets people save and manage their calculation history across devices.",
    contributions: [
      "Led mobile application engineering from design through release on Google Play.",
      "Delivered Flutter experiences for daily religious practices, prayer schedules, and Zakat workflows.",
      "Worked with Flutter, Firebase, PHP, and MySQL across the application stack.",
    ],
    link: "https://play.google.com/store/apps/details, id=com.agilecrafts.muslimcorner",
    linkLabel: "View on Google Play",
  },
  {
    id: "allah-names",
    name: "Memorizing 99 Names of Allah",
    category: "Education · Published Flutter app",
    description:
      "A multilingual Flutter app for learning and practicing the 99 Names of Allah.",
    role: "Lead Engineer · AgileCrafts LTD",
    tags: ["Flutter", "Dart", "Localization"],
    overview:
      "A learning app for exploring the 99 Names of Allah through name details, meanings, and multiple audio voices. Dedicated practice and self-assessment flows support recall, while localization makes the learning experience available in multiple languages.",
    contributions: [
      "Led development and Google Play delivery of the Flutter memorization application.",
      "Built learning experiences covering names, meanings, audio playback, practice, and self-assessment.",
      "Delivered a localized mobile experience for learners using different languages.",
    ],
    link: "https://play.google.com/store/apps/details, id=com.agilecrafts.memorizing_99_names_of_allah",
    linkLabel: "View on Google Play",
  },
  {
    id: "payments",
    name: "Digital payments",
    category: "Fintech · Full-stack engineering",
    description:
      "Authentication, identity verification, wallets, and transfer workflows for mobile and web.",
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
    name: "USSD & mobile automation",
    category: "Financial services · Reliability",
    description:
      "Maintenance and monitoring for existing USSD and mobile-app automation services.",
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

export type ShowcaseScreenshot = {
  src: string;
  thumbnail: string;
  fullSize: string;
  title: string;
  alt: string;
  credit: string;
  source: string;
  width: number;
  height: number;
};

export type ProjectShowcase = {
  features: readonly { title: string; detail: string }[];
  screenshots: readonly ShowcaseScreenshot[];
  sources: readonly { label: string; url: string }[];
};

export const onubotShowcase = {
  sources: [
    { label: "AnchorBlock", url: "https://www.anchorblock.ai/#products" },
    {
      label: "Google Play",
      url: "https://play.google.com/store/apps/details, id=com.anchorblock.onubot",
    },
  ],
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
      title: "Onubot product screens",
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
        "https://play.google.com/store/apps/details, id=com.anchorblock.onubot",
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
        "https://play.google.com/store/apps/details, id=com.anchorblock.onubot",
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
        "https://play.google.com/store/apps/details, id=com.anchorblock.onubot",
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
        "https://play.google.com/store/apps/details, id=com.anchorblock.onubot",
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

function storeScreen(
  projectId: string,
  number: number,
  title: string,
  alt: string,
  appId: string,
): ShowcaseScreenshot {
  return {
    src: `/projects/${projectId}/screen-${number}.webp`,
    thumbnail: `/projects/${projectId}/screen-${number}-thumb.webp`,
    fullSize: `/projects/${projectId}/screen-${number}.webp`,
    title,
    alt,
    credit: "Published screenshot · Google Play",
    source: `https://play.google.com/store/apps/details, id=${appId}`,
    width: 864,
    height: 1920,
  };
}

export const projectShowcases: Partial<Record<Project["id"], ProjectShowcase>> =
  {
    onubot: onubotShowcase,
    "muslim-corner": {
      sources: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details, id=com.agilecrafts.muslimcorner",
        },
      ],
      features: [
        {
          title: "Prayer dashboard",
          detail:
            "Prayer timings, the next-prayer countdown, and daily worship tracking.",
        },
        {
          title: "Zakat calculator",
          detail:
            "Calculate contributions and manage saved calculation history.",
        },
        {
          title: "Account sync",
          detail: "Sign in to keep Zakat records available across devices.",
        },
        {
          title: "Daily companion",
          detail:
            "Prayer-time widgets and a central view of everyday religious practices.",
        },
      ],
      screenshots: [
        storeScreen(
          "muslim-corner",
          2,
          "Your daily dashboard",
          "Muslim Corner’s published prayer dashboard with Salat tracking and Zakat tools",
          "com.agilecrafts.muslimcorner",
        ),
        storeScreen(
          "muslim-corner",
          3,
          "Prayer times at a glance",
          "Muslim Corner’s published Salat schedule with individual prayer times",
          "com.agilecrafts.muslimcorner",
        ),
        storeScreen(
          "muslim-corner",
          1,
          "Welcome to Muslim Corner",
          "Muslim Corner’s published welcome and onboarding screen",
          "com.agilecrafts.muslimcorner",
        ),
      ],
    },
    "allah-names": {
      sources: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details, id=com.agilecrafts.memorizing_99_names_of_allah",
        },
      ],
      features: [
        {
          title: "Names & meanings",
          detail: "Explore detailed name pages and their meanings.",
        },
        {
          title: "Audio learning",
          detail: "Listen to the names with a choice of multiple voices.",
        },
        {
          title: "Practice & self-assessment",
          detail:
            "Practice names or meanings, then check recall with dedicated tests.",
        },
        {
          title: "Multiple languages",
          detail:
            "Localized experiences, including Bangla, Hindi, English, and Urdu.",
        },
      ],
      screenshots: [
        storeScreen(
          "allah-names",
          2,
          "Continue learning",
          "Published 99 Names of Allah dashboard with learning, practice, and test options",
          "com.agilecrafts.memorizing_99_names_of_allah",
        ),
        storeScreen(
          "allah-names",
          3,
          "Learn in your language",
          "Published 99 Names of Allah language selector showing Bangla, Hindi, English, and Urdu",
          "com.agilecrafts.memorizing_99_names_of_allah",
        ),
        storeScreen(
          "allah-names",
          1,
          "Welcome screen",
          "Published 99 Names of Allah welcome screen",
          "com.agilecrafts.memorizing_99_names_of_allah",
        ),
      ],
    },
  };

export const expertise = [
  {
    label: "Mobile & web",
    description:
      "Flutter applications with Riverpod and BLoC, efficient widget rebuilds, and Dart isolates. React and Next.js for web interfaces.",
    tags: [
      "Flutter / Dart",
      "Riverpod / BLoC",
      "Next.js / React",
      "Dart isolates",
    ],
    kind: "mobile",
  },
  {
    label: "Applied AI",
    description:
      "Gemini and DeepSeek routing, Genkit chat streaming, conversation context, and sensitive-data masking. LangSmith evaluation and Langfuse monitoring.",
    tags: [
      "Gemini / DeepSeek",
      "Firebase Genkit",
      "LangSmith / Langfuse",
      "Data masking",
    ],
    kind: "ai",
  },
  {
    label: "Backend & infrastructure",
    description:
      "TypeScript cloud functions, Django and Node.js APIs, JWT authentication, and WebSockets. PostgreSQL transactions, Redis caching, and AWS containers.",
    tags: [
      "Node.js / TypeScript",
      "Django / FastAPI",
      "PostgreSQL / Redis",
      "AWS / Docker",
    ],
    kind: "backend",
  },
] as const;
