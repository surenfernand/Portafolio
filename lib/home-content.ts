import { whatsapp } from "./content";

export const homeServices = [
  {
    icon: "✳",
    title: "Web design & development",
    description:
      "A polished, responsive website that makes your business easy to understand and easy to choose.",
    points: [
      "Business and service websites",
      "Landing pages and portfolios",
      "Mobile-first, accessible layouts",
    ],
  },
  {
    icon: "▣",
    title: "Online stores",
    description:
      "A smoother way for customers to discover your products, place orders and stay connected.",
    points: [
      "Product catalogues and checkout",
      "Payments and order workflows",
      "Store setup and integrations",
    ],
  },
  {
    icon: "⌘",
    title: "Custom software",
    description:
      "Purpose-built tools that reduce repetitive work and connect the parts of your business.",
    points: [
      "Portals and dashboards",
      "Booking and workflow tools",
      "APIs and system integrations",
    ],
  },
] as const;

export const homeSteps = [
  {
    num: "01 / DISCOVER",
    title: "Understand the goal",
    description:
      "We learn about your business, audience, priorities and what success should look like.",
  },
  {
    num: "02 / PLAN",
    title: "Shape the direction",
    description:
      "We agree on the structure, content needs, features and a practical project scope.",
  },
  {
    num: "03 / BUILD",
    title: "Design and develop",
    description:
      "We create the experience, share progress and refine it with your feedback.",
  },
  {
    num: "04 / LAUNCH",
    title: "Go live with confidence",
    description:
      "We prepare the launch and can help with updates and ongoing improvements.",
  },
] as const;

export const homeWork = [
  {
    label: "01 / CREATIVE COMMERCE",
    tag: "WEB DESIGN + BUILD",
    title: "Make room\nfor more wonder.",
    description:
      "A refined storefront for art, objects and independent makers.",
    cta: "DISCOVER THE STUDIO ↗",
    caption: "MeRaki Arts",
    sub: "Online store · Brand experience",
    variant: "one",
  },
  {
    label: "02 / LOCAL DISCOVERY",
    tag: "PLATFORM",
    title: "Find your\nlocal butcher.",
    description: "Search, compare and connect with trusted shops.",
    cta: "EXPLORE SHOPS ↗",
    caption: "ButchersOnline",
    sub: "Directory · Search platform",
    variant: "two",
  },
] as const;

export const homeBenefits = [
  {
    title: "Designed for real people",
    description:
      "Simple journeys, readable content and responsive layouts across devices.",
  },
  {
    title: "Made to fit your goals",
    description:
      "Features and structure shaped around what your business actually needs.",
  },
  {
    title: "One connected team",
    description:
      "Design and development work together from the early ideas to launch.",
  },
  {
    title: "Ready to keep improving",
    description:
      "A solid foundation for new content, services and features as you grow.",
  },
] as const;

export const homeFaqs = [
  {
    question: "What kinds of businesses do you work with?",
    answer:
      "We work with businesses and organizations that need a website, online store or custom digital tool. Share a little about your goals and we can discuss whether we're a good fit.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Every project is different. The cost depends on the scope, features, content and integrations. We'll clarify your requirements and provide a proposal before work begins. Visit our pricing page for current package information.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timing depends on the project's size and how quickly content and feedback are available. We'll provide a realistic schedule after discussing the scope.",
  },
  {
    question: "Can you help after the website launches?",
    answer:
      "Yes. We can discuss ongoing support, updates and future improvements based on what your business needs.",
  },
  {
    question: "Can you work with a business outside Sri Lanka?",
    answer:
      "Yes. Web Loom Zone is based in Sri Lanka and works with businesses elsewhere too. We can coordinate project communication remotely.",
  },
] as const;

export { whatsapp };