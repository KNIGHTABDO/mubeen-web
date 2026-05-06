import Link from "next/link";

type SiteNavProps = {
  ctaHref: string;
  ctaLabel: string;
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#studio", label: "Studio" },
  { href: "/#about", label: "About" },
  { href: "/#journal", label: "Journal" },
  { href: "/#reach", label: "Reach Us" },
];

export function SiteNav({ ctaHref, ctaLabel }: SiteNavProps) {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-6">
        <Link
          href="/"
          className="font-display text-3xl tracking-tight text-white"
        >
          Mubeen<sup className="text-xs">®</sup>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-white transition-opacity hover:opacity-80"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={ctaHref}
          className="liquid-glass inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm text-white hover:scale-[1.03] active:scale-[0.99]"
        >
          {ctaLabel}
        </Link>
      </div>
    </header>
  );
}

