import Link from "next/link";
import { bookingHref, navLinks } from "@/lib/nav";
import { withBasePath } from "@/lib/paths";

const links = [...navLinks, { href: bookingHref, label: "Book Now" }];

export function FooterLinks() {
  return (
    <ul className="mt-3 columns-2 gap-6 text-sm">
      {links.map((link) => (
        <li key={link.href} className="mb-2">
          {link.href.startsWith("/#") ? (
            <a
              className="font-bold tracking-nav text-parchment uppercase transition-colors hover:text-gold-bright"
              href={withBasePath(link.href)}
            >
              {link.label}
            </a>
          ) : (
            <Link
              className="font-bold tracking-nav text-parchment uppercase transition-colors hover:text-gold-bright"
              href={link.href}
            >
              {link.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
