// All site content lives here. Edit this file to update the portfolio.

export type Row = { name: string; desc: string; year: string; href?: string; /** Hover preview image under /public */ img?: string };
export type SectionData = { id: string; title: string; items: Row[] };

export const profile = {
  name: "Priyanshu Das",
  headline: "Full Stack & AI/ML Engineer",
  photo: "/priyanshu.jpeg",
  avatar: "/priyanshu-avatar.jpg",
  description:
    "Priyanshu Das is a Full Stack & AI/ML Engineer at PropMatters, building AI-powered products and scalable backend systems from 0 to 1.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  socials: [
    { platform: "x", label: "X", href: "https://x.com/priyanshudaas" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/priyanshudas22/" },
    { platform: "github", label: "GitHub", href: "https://github.com/priyanshu-exe" },
  ],
};

export const sections: SectionData[] = [
  {
    id: "experience",
    title: "Experience",
    items: [
      { name: "PropMatters", desc: "associate full stack engineer, founding team", year: "now", href: "https://propmatters.in", img: "/previews/propmatters.jpg" },
      { name: "Egg Bucket", desc: "software developer intern", year: "2025" },
    ],
  },
  {
    id: "education",
    title: "Education",
    items: [{ name: "Vellore Institute of Technology", desc: "B.Tech, Information Technology", year: "2022–26" }],
  },
  {
    id: "community",
    title: "Community",
    items: [{ name: "VIT Trekking Club", desc: "publicity head", year: "2024–25" }],
  },
];
