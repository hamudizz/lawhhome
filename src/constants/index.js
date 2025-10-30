import {
  benefitIcon1,
  benefitIcon2,
  benefitIcon3,
  benefitIcon4,
  benefitImage2,
  chromecast,
  disc02,
  discord,
  discordBlack,
  facebook,
  figma,
  file02,
  framer,
  homeSmile,
  instagram,
  notification2,
  notification3,
  notification4,
  notion,
  photoshop,
  plusSquare,
  protopie,
  raindrop,
  recording01,
  recording03,
  roadmap1,
  roadmap2,
  roadmap3,
  roadmap4,
  searchMd,
  slack,
  sliders04,
  telegram,
  twitter,
  yourlogo,
} from "../assets";

export const navigation = [
  {
    id: "0",
    title: "Features",
    url: "#features",
  },
  {
    id: "1",
    title: "Pricing",
    url: "#pricing",
  },
  {
    id: "2",
    title: "How to use",
    url: "#how-to-use",
  },
  {
    id: "3",
    title: "Roadmap",
    url: "#roadmap",
  },
  {
    id: "4",
    title: "New account",
    url: "#signup",
    onlyMobile: true,
  },
  {
    id: "5",
    title: "Sign in",
    url: "#login",
    onlyMobile: true,
  },
];

export const heroIcons = [homeSmile, file02, searchMd, plusSquare];

export const notificationImages = [notification4, notification3, notification2];

export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];

export const brainwaveServices = [
  "No-Code AI Tools for Beginners",
  "Comprehensive AI Learning Paths",
  "Certified AI Specialist Courses",
  "Multilingual Support (English & Local Languages)",
  "Business AI Integration Services",
  "Affordable Pricing for Individuals & SMEs",
];

export const brainwaveServicesIcons = [
  recording03,
  recording01,
  disc02,
  chromecast,
  sliders04,
];

export const roadmap = [
  {
    id: "0",
    title: "AI Fundamentals Platform",
    text: "Launching beginner-friendly AI courses and no-code tools designed for non-technical users to start their AI journey.",
    date: "September 2023",
    status: "done",
    imageUrl: roadmap1,
    colorful: true,
  },
  {
    id: "1",
    title: "Enterprise AI Solutions",
    text: "Developing customized AI integration services for businesses looking to transform their operations with artificial intelligence.",
    date: "December 2023",
    status: "progress",
    imageUrl: roadmap2,
  },
  {
    id: "2",
    title: "AI Tool Marketplace",
    text: "Creating a platform where users can access and deploy pre-built AI solutions without technical expertise.",
    date: "March 2024",
    status: "done",
    imageUrl: roadmap3,
  },
  {
    id: "3",
    title: "Advanced AI Certification",
    text: "Introducing specialized certification programs for AI developers, data scientists, and AI business strategists.",
    date: "June 2024",
    status: "progress",
    imageUrl: roadmap4,
  },
];

export const collabText =
  "Lawh AI bridges the gap between complex artificial intelligence and everyday users, making cutting-edge technology accessible to everyone regardless of technical background.";

export const collabContent = [
  {
    id: "0",
    title: "AI Democratization",
    text: collabText,
  },
  {
    id: "1",
    title: "No-Code Focus",
  },
  {
    id: "2",
    title: "Real-World Applications",
  },
];

export const collabApps = [
  {
    id: "0",
    title: "Figma",
    icon: figma,
    width: 26,
    height: 36,
  },
  {
    id: "1",
    title: "Notion",
    icon: notion,
    width: 34,
    height: 36,
  },
  {
    id: "2",
    title: "Discord",
    icon: discord,
    width: 36,
    height: 28,
  },
  {
    id: "3",
    title: "Slack",
    icon: slack,
    width: 34,
    height: 35,
  },
  {
    id: "4",
    title: "Photoshop",
    icon: photoshop,
    width: 34,
    height: 34,
  },
  {
    id: "5",
    title: "Protopie",
    icon: protopie,
    width: 34,
    height: 34,
  },
  {
    id: "6",
    title: "Framer",
    icon: framer,
    width: 26,
    height: 34,
  },
  {
    id: "7",
    title: "Raindrop",
    icon: raindrop,
    width: 38,
    height: 32,
  },
];

export const pricing = [
  {
    id: "0",
    title: "Starter",
    description: "Perfect for beginners starting their AI journey",
    price: "0",
    features: [
      "Access to AI fundamentals course",
      "Basic no-code AI tools",
      "Community support forum",
      "Limited AI model access",
    ],
  },
  {
    id: "1",
    title: "Professional",
    description: "Complete AI toolkit for individuals and professionals",
    price: "299",
    features: [
      "All AI courses and certifications",
      "Advanced no-code AI tools",
      "Priority customer support",
      "Business AI integration templates",
      "Monthly AI tool credits",
    ],
  },
  {
    id: "2",
    title: "Enterprise",
    description: "Custom AI solutions for businesses and organizations",
    price: null,
    features: [
      "Custom AI model development",
      "Dedicated AI specialist",
      "White-label solutions",
      "API access and integration",
      "24/7 premium support",
    ],
  },
];

export const benefits = [
  {
    id: "0",
    title: "AI for Everyone",
    text: "No technical background required - our platform makes artificial intelligence accessible to users of all skill levels.",
    backgroundUrl: "./src/assets/benefits/card-1.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "1",
    title: "Industry Expert Instructors",
    text: "Learn from AI professionals and industry leaders who break down complex concepts into easy-to-understand lessons.",
    backgroundUrl: "./src/assets/benefits/card-2.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "2",
    title: "Practical AI Tools",
    text: "Access ready-to-use AI tools that solve real-world problems for businesses, creators, and everyday users.",
    backgroundUrl: "./src/assets/benefits/card-3.svg",
    iconUrl: benefitIcon3,
    imageUrl: benefitImage2,
  },
  {
    id: "3",
    title: "Multi-Language Support",
    text: "Learn and use AI in your preferred language with comprehensive support for global accessibility.",
    backgroundUrl: "./src/assets/benefits/card-4.svg",
    iconUrl: benefitIcon4,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "4",
    title: "Career Advancement",
    text: "Get certified in AI specialties that are in high demand across industries worldwide.",
    backgroundUrl: "./src/assets/benefits/card-5.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "5",
    title: "Cost-Effective Innovation",
    text: "Access premium AI education and tools at a fraction of traditional costs, with flexible payment options.",
    backgroundUrl: "./src/assets/benefits/card-6.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
  },
];

export const socials = [
  {
    id: "0",
    title: "Telegram",
    iconUrl: telegram,
    url: "#",
  },
  {
    id: "1",
    title: "Facebook",
    iconUrl: facebook,
    url: "#",
  },
  {
    id: "2",
    title: "Instagram",
    iconUrl: instagram,
    url: "#",
  },
  {
    id: "3",
    title: "YouTube",
    iconUrl: twitter,
    url: "#",
  },
];