import { profile } from "./profile";

export const site = {
  name: profile.name,
  title: profile.role,
  description: "A small personal website for Keshav S, a software engineer.",
  email: "keshavv_s@proton.me",
  linkedIn: "https://www.linkedin.com/in/keshav13142",
  codeberg: "https://codeberg.org/un-defined",
  url: process.env.SITE_URL?.replace(/\/$/, ""),
} as const;
