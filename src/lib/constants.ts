/*  Community Fridge Cleveland  Design Tokens & Constants  */

export const colors = {
  green: {
    900: "#1B4332",
    700: "#2D6A4F",
    600: "#40916C",
    500: "#52B788",
    400: "#74C69D",
    100: "#D8F3DC",
  },
  gold: "#F2C14E",
  amber: "#E09F3E",
  cream: "#FDF8EF",
  linen: "#FAF3E8",
  white: "#FFFFFF",
  charcoal: "#1A1A1A",
  slate: "#4A5568",
} as const;

export const images = {
  heroBackground:
    "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1920&q=80",
  mission:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80",
} as const;

export const stats = [
  { value: "59%", label: "of Cleveland lives in a food desert" },
  { value: "1 in 4", label: "children are food insecure" },
  { value: "100%", label: "volunteer-run, always" },
  { value: "0", label: "questions asked, ever" },
] as const;

export const steps = [
  {
    number: 1,
    emoji: "\uD83C\uDF5A",
    title: "Take",
    description:
      "Visit any fridge. Take whatever you need for yourself or your family. No ID, no signup, no forms. It\u2019s yours.",
  },
  {
    number: 2,
    emoji: "\uD83E\uDD1D",
    title: "Give",
    description:
      "Drop off fresh produce, cooked meals, or pantry staples. Label everything with a date. That\u2019s the only rule.",
  },
  {
    number: 3,
    emoji: "\uD83D\uDCAA",
    title: "Volunteer",
    description:
      "Clean a fridge, restock shelves, or spread the word. Every hour you give keeps a neighbor fed.",
  },
] as const;

export const fridgePreview = {
  name: "Root Cafe Community Fridge",
  address: "15118 Detroit Ave, Lakewood, OH 44107",
  hours: "24/7  Always Open",
  status: "active" as const,
  image:
    "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80",
};

export const testimonial = {
  quote:
    "Because of this project, I was able to put food in the fridge in my home for my children. I didn\u2019t have to choose between rent and groceries that week.",
  author: "Community member, Cleveland",
};

/*  Navigation & Footer  */

export const SITE_NAME = "Community Fridge CLE";
export const SITE_TAGLINE = "Free food. No strings. No questions.";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Find a Fridge", href: "/find-a-fridge" },
  { label: "Get Involved", href: "/get-involved" },
] as const;

export const FOOTER_PAGES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Find a Fridge", href: "/find-a-fridge" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_ACTIONS = [
  { label: "Donate", href: "/get-involved#donate" },
  { label: "Volunteer", href: "/get-involved#volunteer" },
  { label: "Partner With Us", href: "/get-involved#partner" },
  { label: "Start a Fridge", href: "/get-involved#start" },
] as const;

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/communityfridgecle",
  email: "mailto:clecommunityfridge@gmail.com",
} as const;

export const DONATE_INFO = {
  venmo: "@communityfridgecle",
  paypal: "clecommunityfridge@gmail.com",
} as const;
