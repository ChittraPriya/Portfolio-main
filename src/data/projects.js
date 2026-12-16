import mediassistai from "../assets/mediassistai.webp";
import tripora from "../assets/Tripora.webp";
import secureNotes from "../assets/securenotes.webp";
import realnews from "../assets/Project9.webp";
import resumeImage from "../assets/Project11.webp";
import carImage from "../assets/Project10.webp";
import expence from "../assets/Project7.webp";
import invoice from "../assets/Project8.webp";

export const PROJECT_FILTERS = ["All", "Full Stack", "Frontend", "AI"];

export const projects = [
  {
    id: "mediassist-ai",
    title: "MediAssist AI",
    subtitle: "Smart Healthcare Platform",
    category: "AI",
    featured: true,
    description:
      "AI-powered healthcare platform for patient assistance, doctor discovery, appointment booking, clinic workflows, OTP authentication, and secure online payments.",
    caseStudy: {
      problem:
        "Healthcare interactions were fragmented across discovery, booking, and patient support, making it harder to deliver a smooth end-to-end experience.",
      solution:
        "Built a full-stack platform that combines AI-assisted guidance with appointment, clinic, and payment workflows in a single product experience.",
      outcome:
        "Delivered a unified healthcare workflow with authenticated access, booking flows, and payment-ready integration points.",
    },
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Gemini AI",
      "Razorpay",
    ],
    github: "https://github.com/ChittraPriya/MediAssistAI",
    image: mediassistai,
    live: "https://medi-assist-ai-i4kp-git-main-chittra-priya.vercel.app/",
  },
  {
    id: "tokenwise",
    title: "TokenWise",
    subtitle: "LLM Cost Optimizer",
    category: "AI",
    featured: true,
    description:
      "AI-powered dashboard for analyzing LLM usage, comparing model pricing, and surfacing cost-saving recommendations with real-time analytics.",
    caseStudy: {
      problem:
        "Teams using multiple LLMs lack clear visibility into token usage and model cost trade-offs, which leads to avoidable spend.",
      solution:
        "Created a cost-optimization dashboard that analyzes usage, compares pricing across models, and recommends lower-cost alternatives.",
      outcome:
        "Provides a practical decision layer for monitoring AI spend and choosing cost-effective models based on usage patterns.",
    },
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Gemini AI", "Tailwind CSS"],
    github: "https://github.com/ChittraPriya/tokenwise-llm-cost-optimizer",
    image: null,
    live: "",
  },
  {
    id: "tripora",
    title: "Tripora",
    subtitle: "Travel & Booking Platform",
    category: "Full Stack",
    description:
      "Travel and booking platform for discovering destinations, hotels, packages, and booking flights, trains, and buses.",
    caseStudy: {
      problem:
        "Travel planning often requires jumping between multiple tools for discovery and booking.",
      solution:
        "Built a single responsive interface for browsing travel options and handling booking-oriented user flows.",
      outcome:
        "A cohesive travel discovery and booking experience with a modern, motion-enhanced UI.",
    },
    tech: ["React", "Vite", "Firebase", "Express.js", "Node.js", "Framer Motion"],
    github: "https://github.com/ChittraPriya/Tripora-Travel",
    image: tripora,
    live: "https://triporatravel.netlify.app/",
  },
  {
    id: "secure-notes",
    title: "Secure Notes",
    subtitle: "Collaborative Workspace",
    category: "Full Stack",
    description:
      "Collaborative notes and workspace app with authentication, protected sharing, and a structured data layer.",
    caseStudy: {
      problem:
        "Simple note apps often lack secure collaboration and controlled sharing for real workflows.",
      solution:
        "Implemented an authenticated workspace with collaboration features, protected share links, and persistent storage.",
      outcome:
        "A secure, shareable notes workflow built on a modern Next.js stack.",
    },
    tech: ["Next.js", "Clerk", "Prisma", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/ChittraPriya/securenotes",
    image: secureNotes,
    live: "https://securenotes-lilac.vercel.app/",
  },
  {
    id: "real-time-news",
    title: "Realtime News App",
    subtitle: "MERN News Platform",
    category: "Full Stack",
    description:
      "MERN application that delivers real-time news updates using external APIs with a responsive browsing experience.",
    caseStudy: {
      problem: "Users need a simple way to browse current news from live sources.",
      solution:
        "Built a MERN app that fetches and presents live news content through a clean, responsive interface.",
      outcome: "A functional full-stack news reader with API-driven content delivery.",
    },
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/ChittraPriya/Real-TimeNews-App",
    image: realnews,
    live: "https://real-timenews.netlify.app/",
  },
  {
    id: "resume-builder",
    title: "AI Resume Generator",
    subtitle: "MERN + Gemini AI",
    category: "AI",
    description:
      "AI-powered resume builder with real-time preview, structured inputs, and Gemini-assisted content generation.",
    caseStudy: {
      problem: "Creating a polished resume quickly is difficult without guided structure and content support.",
      solution:
        "Built a resume builder with live preview and AI-assisted drafting to speed up resume creation.",
      outcome: "A practical resume workflow that combines editing, preview, and AI assistance.",
    },
    tech: ["MERN", "Tailwind CSS", "JWT", "Gemini AI"],
    github: "https://github.com/ChittraPriya/ResumeBuilder",
    image: resumeImage,
    live: "https://resume-builder-seven-beta-45.vercel.app/",
  },
  {
    id: "car-rental",
    title: "Car Rental Booking System",
    subtitle: "MERN Booking App",
    category: "Full Stack",
    description:
      "MERN car rental platform with booking flows, authentication, and a scalable backend structure.",
    caseStudy: {
      problem: "Rental workflows need clear availability, booking, and account handling.",
      solution:
        "Implemented a booking-focused MERN application with auth and backend-driven rental operations.",
      outcome: "An end-to-end rental booking prototype with core user flows in place.",
    },
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/ChittraPriya/Frontend-Cars",
    image: carImage,
    live: "https://carbookingrent.netlify.app/",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    subtitle: "Personal Finance UI",
    category: "Frontend",
    description:
      "React app for tracking income and expenses with real-time balance updates and a clean interface.",
    caseStudy: {
      problem: "Tracking day-to-day transactions needs to be quick and easy to understand.",
      solution:
        "Built a lightweight React interface for recording transactions and seeing balance changes instantly.",
      outcome: "A simple, responsive personal finance tracker for everyday use.",
    },
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/ChittraPriya/SmartExpenseTracker",
    image: expence,
    live: "https://expense-tracker-cp.netlify.app/",
  },
  {
    id: "invoice-builder",
    title: "Invoice Builder",
    subtitle: "Billing UI Tool",
    category: "Frontend",
    description:
      "Dynamic invoice generator with itemized billing, totals, and downloadable output.",
    caseStudy: {
      problem: "Manual invoice creation is repetitive and error-prone.",
      solution:
        "Created a dynamic form-based invoice builder that calculates totals and generates downloadable invoices.",
      outcome: "Faster invoice creation with a clear, reusable UI flow.",
    },
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/ChittraPriya/InvoiceBuilder",
    image: invoice,
    live: "https://invoice-builder2-cp.netlify.app/",
  },
];
