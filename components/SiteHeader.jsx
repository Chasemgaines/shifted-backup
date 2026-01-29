import Link from "next/link";
import { useRouter } from "next/router";

const leftLinks = [
  { label: "Exterior", href: "/category/exterior" },
  { label: "Interior", href: "/category/interior" },
  { label: "Lighting", href: "/category/lighting" },
  { label: "Audio", href: "/category/audio" },
];

const rightLinks = [
  { label: "Performance", href: "/category/performance" },
  { label: "Tools", href: "/category/tools" },
  { label: "Maintenance", href: "/category/maintenance" },
  { label: "Suspension", href: "/category/suspension" },
];

export default function SiteHeader() {
  const router = useRouter();

  return (
    <header className="so-header">
      <div className="so-header__row">
        <div className="so-header__leftIcon" aria-hidden="true" />

        <div className="so-header__logoWrap">
          <Link href="/" className="so-header__logoLink" aria-label="Home">
            <img className="so-header__logo" src="/shifted/logo.png" alt="Shifted Offroad" />
          </Link>
        </div>

        <Link href="/cart" className="so-header__cart" aria-label="Cart">
          <span className="so-header__cartIcon" aria-hidden="true" />
        </Link>
      </div>

      <nav className="so-header__nav" aria-label="Primary">
        <div className="so-header__navSide">
          {leftLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`so-header__navLink ${router.asPath === l.href ? "is-active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="so-header__navSpacer" />

        <div className="so-header__navSide">
          {rightLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`so-header__navLink ${router.asPath === l.href ? "is-active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="so-header__divider" />
    </header>
  );
}
