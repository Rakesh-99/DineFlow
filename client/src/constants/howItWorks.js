import {
  ChefHat,
  CreditCard,
  MapPin,
  Bike,
  Store,
  UserRound,
  ShieldCheck,
} from "lucide-react";

export const ORDER_STAGES = [
  {
    name: "Received",
    who: "Restaurant",
    text: "You place an order and the restaurant gets it instantly.",
  },
  {
    name: "Accepted",
    who: "Restaurant",
    text: "The restaurant confirms it can prepare your order.",
  },
  {
    name: "Preparing",
    who: "Restaurant",
    text: "The kitchen starts cooking your food.",
  },
  {
    name: "Ready for pickup",
    who: "Restaurant",
    text: "Your order is packed and waiting for a delivery agent.",
  },
  {
    name: "Out for delivery",
    who: "Delivery agent",
    text: "An agent has picked it up and is on the way to you.",
  },
  {
    name: "Delivered",
    who: "Delivery agent",
    text: "Your food has arrived. Enjoy your meal.",
  },
];

export const STATUS = {
  available: {
    label: "Available",
    className:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  },
  partial: {
    label: "Partly available",
    className: "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20",
  },
  progress: {
    label: "In progress",
    className:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
  },
  soon: {
    label: "Coming soon",
    className: "bg-muted text-muted-foreground border-border",
  },
};

export const ROLES = [
  {
    id: "customer",
    label: "Customer",
    icon: UserRound,
    intro: "Find something good to eat nearby and get it delivered.",
    steps: [
      {
        title: "Create your account",
        text: "Sign up with email and password and Google. We verify your email with a one-time code so your account stays yours.",
        status: "available",
      },
      {
        title: "Discover restaurants near you",
        text: "Allow location access and DineFlow shows restaurants in your area. You can browse without sharing exact coordinates with anyone.",
        status: "available",
      },
      {
        title: "Browse menus and fill your cart",
        text: "Open a restaurant, look through its menu, and add the items you want to your cart.",
        status: "progress",
      },
      {
        title: "Pay online",
        text: "Pay securely through Razorpay when you place your order.",
        status: "soon",
      },
      {
        title: "Track your order live",
        text: "Follow your order from the kitchen to your door and see each status change as it happens.",
        status: "soon",
      },
      {
        title: "Manage your profile and history",
        text: "Update your details and look back at the orders you've placed.",
        status: "partial",
      },
    ],
  },
  {
    id: "owner",
    label: "Restaurant owner",
    icon: Store,
    intro: "Put your restaurant online and manage orders from one place.",
    steps: [
      {
        title: "Create your restaurant",
        text: "Add your restaurant's details and images so customers nearby can find you.",
        status: "available",
      },
      {
        title: "Build your menu",
        text: "Create menu items, update prices and descriptions, or remove items whenever things change.",
        status: "available",
      },
      {
        title: "Accept or reject incoming orders",
        text: "New orders reach you as soon as customers place them. Accept what you can prepare and decline what you can't.",
        status: "soon",
      },
      {
        title: "Update order status",
        text: "Move each order through Preparing and Ready for pickup so customers and delivery agents always know where it stands.",
        status: "soon",
      },
    ],
  },
  {
    id: "agent",
    label: "Delivery agent",
    icon: Bike,
    intro: "Pick up orders from restaurants and deliver them to customers.",
    steps: [
      {
        title: "Receive delivery requests",
        text: "When an order is ready, nearby delivery requests appear for you to accept or reject.",
        status: "soon",
      },
      {
        title: "Manage your deliveries",
        text: "See every delivery assigned to you in one list, with the pickup and drop-off details.",
        status: "soon",
      },
      {
        title: "Update delivery status",
        text: "Mark an order as Out for delivery and then Delivered, so the customer sees progress in real time.",
        status: "soon",
      },
    ],
  },
];

export const GOOD_TO_KNOW = [
  {
    icon: ShieldCheck,
    title: "Your account is protected",
    text: "Passwords are hashed, sessions use secure cookies, and every role can only reach the pages and actions meant for it.",
  },
  {
    icon: MapPin,
    title: "Location is used to help you",
    text: "Your browser's location is used only to show restaurants close to you. You stay in control and can change the permission anytime.",
  },
  {
    icon: CreditCard,
    title: "Payments go through Razorpay",
    text: "Online payment is on the way. DineFlow never needs you to share card details with a restaurant.",
  },
  {
    icon: ChefHat,
    title: "One platform, three roles",
    text: "Customers, restaurant owners, and delivery agents each get their own tools, all working on the same live order.",
  },
];

export const FAQ = [
  {
    q: "Do I need an account to look around?",
    a: "You need an account to place orders and manage a profile. Signing up takes a minute with email, Google, or GitHub.",
  },
  {
    q: "Why do you ask for my location?",
    a: "To show you restaurants near you. If you'd rather not share it, you can deny the permission in your browser settings.",
  },
  {
    q: "Can I pay online yet?",
    a: "Online payment with Razorpay is in development. Ordering and payments are being rolled out step by step.",
  },
  {
    q: "I own a restaurant. How do I get listed?",
    a: "Create an account, set up your restaurant with its details and images, then add your menu. Customers nearby can discover it after that.",
  },
  {
    q: "Is DineFlow finished?",
    a: "Not yet. It's under active development, so some features are marked Coming soon on this page and will appear as they're completed.",
  },
];
