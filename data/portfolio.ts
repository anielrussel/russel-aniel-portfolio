export const profile = {
  name: "Russel Aniel",
  role: "Software Developer",
  location: "Quezon City, Philippines",
  bio: "I build scalable web applications, develop reliable APIs, and create intuitive user interfaces. Passionate about solving problems through technology and continuously improving my craft.",
  photo: "/profile.png",
  email: "anielrussel13@gmail.com",
  resume: "/cv.pdf",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/anielrussel" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/russel-aniel-48353820b/",
  },
];

export const stats = [
  { value: "3+", label: "years coding" },
  { value: "2", label: "certifications" },
];

type Project = {
  title: string;
  summary: string;
  tags: string[];
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    title: "AI Customer Support",
    summary:
      "A learning project built to explore AI integration and develop Python programming skills. It uses Pydantic AI and Anthropic to create an intelligent customer support assistant that understands user inquiries and generates relevant, context-aware responses. It also provides hands-on experience with AI agents, API integration, and database management.",
    tags: [
      "Python",
      "FastAPI",
      "Pydantic AI (Anthropic)",
      "PostgreSQL / Supabase",
      "Google API integration(Gmail)",
    ],
    live: "",
    code: "https://github.com/anielrussel/ai-customer-support",
  },
  {
    title: "Toggl PDF to Excel",
    summary:
      "Next.js application that converts Toggl Track Detailed Report PDFs into organized Excel timesheets (.xlsx). It automatically extracts, groups, and summarizes daily task entries, making time tracking reports easier to review and manage. Includes PDF upload, data preview, Excel generation, and total-hours validation.",
    tags: ["Next.js", "TypeScript", "ExcelJS", "PDF parsing(unpdf)"],
    live: "https://toggl-to-excel-lyart.vercel.app/",
    code: "https://github.com/anielrussel/toggl-to-excel",
  },
];

// Replace these examples with the tools you actually use.
export const stack = [
  // { group: "Languages", items: ["JavaScript", "TypeScript"] },
  {
    group: "Frontend",
    items: [
      "JavaScript",
      "Typescript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
      "ESLint",
      "Prettier",
      "Shadcn UI",
      "Zustand",
      "Redux",
    ],
  },
  {
    group: "Backend",
    items: [
      "C#",
      ".NET Core",
      "Entity Framework",
      "PHP",
      "Laravel",
      "Python",
      "SQL Server",
      "MySQL",
      "PostgreSQL",
      "JWT",
    ],
  },
  { group: "DevOps", items: ["Azure", "Docker"] },
  {
    group: "Developer Tools",
    items: ["Git", "GitHub", "VS Code", "Visual Studio", "Teams", "Discord"],
  },
];

export const experience = [
  {
    period: "May 2026 - Oct 2026",
    role: "IT Application Developer",
    company: "Shearwater Health Advisors Inc.",
    detail: [
      "Revamped existing internal applications by improving their UI/UX to enhance usability and overall user experience",
      "Developed User Acceptance Testing (UAT) scripts and comprehensive user manuals to support testing, onboarding, and system adoption",
      "Managed application deployments across staging and production environments",
      "Collaborated with company stakeholders to gather requirements, address feedback, and ensure application improvements aligned with business needs",
    ],
  },
  {
    period: "Aug 2023 - Apr 2026",
    role: "Web Developer",
    company: "Commerce One Business Solution Inc.",
    detail: [
      "Design, develop, and enhance scalable web applications using Next.js, TypeScript, and .NET Web APIs",
      "Apply clean architecture principles and role-based access control (RBAC) to build secure, maintainable, and scalable solutions",
      "Improve application performance, code quality, and reliability through unit testing, structured development practices, and continuous optimization",
      "Analyze business requirements and plan efficient application workflows to streamline processes and improve operational efficiency",
      "Enhance user experience by developing intuitive, responsive, and user-friendly UI/UX",
      "Collaborate with cross-functional teams using Agile methodologies to deliver reliable features aligned with business objectives",
    ],
  },
];

export const certifications = [
  {
    name: "Back-End Web Development with .NET",
    issuer: "LinkedIn Learning",
    year: "2024",
    href: "/CertificateOfCompletion_BackEnd Web Development with .NET.pdf",
  },
  {
    name: "Building Web APIs with ASP.NET Core 8",
    issuer: "LinkedIn Learning",
    year: "2024",
    href: "/CertificateOfCompletion_Building Web APIs with ASP.NET Core 8.pdf",
  },
];
