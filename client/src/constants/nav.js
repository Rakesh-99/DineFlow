import { FileUser } from "lucide-react";
import { FaRegQuestionCircle } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";

export const customNavLinks = [
  {
    label: "About",
    path: "/about",
    icon: FileUser,
  },
  {
    label: "Contact",
    path: "/contact",
    icon: IoMdContact,
  },
  {
    label: "How it works",
    path: "/how-it-works",
    icon: FaRegQuestionCircle,
  },
];
