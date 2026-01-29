import Link from "next/link";
import { useEffect } from "react";
import { CATEGORIES, slugifyCategory } from "./categories";

export default function Header() {
  const left = CATEGORIES.slice(0, 4);
  const right = CATEGORIES.slice(4, 8);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 80;
      document.body.classList.toggle("so-scrolled", scrolled);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="so-header">
      <div className="container">
        <div className="so-header__top">
          <Link className="so-home" aria-label="Home" title="Home" href="/">
            <span className="so-home__icon" aria-hidden="true" />
          </Link>

          <Link href="/" aria-label="Home" className="so-header__logo-wrap">
            <img className="so-header__logo" src="/logo.png" alt="Shifted Offroad" />
          </Link>

          <Link className="so-cart" aria-label="Cart" title="Cart" href="/cart">
            <span className="so-cart__icon" aria-hidden="true" />
          </Link>
        </div>

        <div className="so-header__bottom" aria-label="Secondary">
          <nav className="so-header__nav so-header__nav--left" aria-label="Primary">
            {left.map((c) => (
              <Link className="so-navitem" key={c} href={`/category/${slugifyCategory(c)}`}>
                {c}
              </Link>
            ))}
          </nav>
          <nav className="so-header__nav so-header__nav--right" aria-label="Primary">
            {right.map((c) => (
              <Link className="so-navitem" key={c} href={`/category/${slugifyCategory(c)}`}>
                {c}
              </Link>
            ))}
          </nav>
        </div>

        <nav className="so-header__mobile-actions" aria-label="Mobile actions">
          <Link className="so-navitem" href="/">Home</Link>
          <Link className="so-navitem" href="/products">Cart</Link>
        </nav>

        <nav className="so-header__mobile-cats" aria-label="Mobile categories">
          {CATEGORIES.map((c) => (
            <Link className="so-navitem" key={c} href={`/category/${slugifyCategory(c)}`}>
              {c}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
