import {
  Users,
  Store,
  Bike,
  MapPin,
  ShieldCheck,
  Layers,
  Check,
  Loader2,
  Clock,
} from "lucide-react";

export const ROUTES = {
  browse: "/",
  howItWorks: "/how-it-works",
};

export const LINKS = {
  repo: "https://github.com/Rakesh-99/dineflow",
  author: "https://github.com/Rakesh-99",
};

export const AUDIENCE = [
  {
    icon: Users,
    title: "Customers",
    text: "Find restaurants near you, browse their menus, and order food without the guesswork.",
  },
  {
    icon: Store,
    title: "Restaurant owners",
    text: "List your restaurant, manage your menu, and handle incoming orders from one place.",
  },
  {
    icon: Bike,
    title: "Delivery agents",
    text: "Accept delivery requests and keep customers updated as the order travels to their door.",
  },
];

export const PRINCIPLES = [
  {
    icon: Layers,
    title: "The whole order, in one place",
    text: "Most tools cover one step. DineFlow follows an order from the menu to the doorstep, so everyone involved sees the same live status.",
  },
  {
    icon: MapPin,
    title: "Local first",
    text: "Discovery starts with where you are. You see restaurants close to you, which keeps delivery quick and food fresh.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by design",
    text: "Cookie-based sessions, hashed passwords, email verification, and role-based access mean each person only reaches what they should.",
  },
];

export const ROADMAP = [
  {
    phase: "Done",
    icon: Check,
    items: [
      "Sign up and log in with email, Google, or GitHub, with email OTP verification",
      "Discover restaurants near your location",
      "Create and manage restaurants, details, and images",
      "Create, update, and delete menu items",
    ],
  },
  {
    phase: "In progress",
    icon: Loader2,
    items: [
      "Browse menus, add items to a cart, and place orders",
      "Order history and profile management",
    ],
  },
  {
    phase: "Up next",
    icon: Clock,
    items: [
      "Online payments with Razorpay",
      "Real-time order and delivery tracking",
      "Order handling for restaurant owners",
      "Delivery requests and status updates for agents",
    ],
  },
];

export const STACK = [
  {
    area: "Frontend",
    tech: "React, Redux Toolkit, React Router, Tailwind CSS, shadcn/ui",
  },
  { area: "Backend", tech: "Node.js, Express, MongoDB" },
  {
    area: "Authentication",
    tech: "JWT with cookies, bcrypt, Firebase Authentication, Google and GitHub OAuth",
  },
  { area: "Payments", tech: "Razorpay" },
  { area: "Media", tech: "Cloudinary" },
  { area: "Location", tech: "Browser Geolocation API" },
];
