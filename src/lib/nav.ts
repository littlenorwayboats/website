export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/faq", label: "FAQ" },
  { href: "/logbook", label: "Logbook" },
  { href: "/contacts", label: "Contact" },
];

export const bookingHref = "/#booking";
export const packagesHref = "/#packages";
