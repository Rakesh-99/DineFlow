import { Globe } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const CONTACT = {
  email: "rakeshkumarparida424@gmail.com",
  github: "https://github.com/Rakesh-99",
  linkedin: "https://www.linkedin.com/in/rakeshparida99/",
  portfolio: "https://rakesh-parida.vercel.app/",
};

export const LINKS = [
  {
    label: "GitHub",
    value: CONTACT.github.replace(/^https?:\/\/(www\.)?/, ""),
    href: CONTACT.github,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    href: CONTACT.linkedin,
    icon: FaLinkedin,
  },
  {
    label: "Portfolio",
    value: CONTACT.portfolio.replace(/^https?:\/\/(www\.)?/, ""),
    href: CONTACT.portfolio,
    icon: Globe,
  },
];
