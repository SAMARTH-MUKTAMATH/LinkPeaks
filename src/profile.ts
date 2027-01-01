import type { IconName } from "./components/Icon";

// Everything shown on the page. The link-preview text lives in index.html.
export const profile = {
  firstName: "Samarth",
  lastName: "Muktamath",
  hook: "Got an idea? Let’s build it.",
  role: "Software engineer",
  status: "Open to freelance",
  offer: "I turn rough ideas into simple, useful software, using AI to move faster. You get one person from first sketch to launch.",
  reply: "Tell me about it",
  motto: "Design. Develop. Deploy. Deliver.",
  email: "samarth.muktamath.work@gmail.com",
  emailSubject: "I have an idea",
};

export const links: { label: string; icon: IconName; url: string }[] = [
  { label: "Portfolio", icon: "briefcase", url: "https://port-folio-sam.vercel.app/" },
  { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/samarthmuktamath" },
  { label: "GitHub", icon: "github", url: "https://github.com/SAMARTH-MUKTAMATH" },
  { label: "X", icon: "x", url: "https://x.com/samarth______" },
  { label: "Reddit", icon: "reddit", url: "https://www.reddit.com/u/SAMMY--5/s/CZuhVqKZvF" },
];
