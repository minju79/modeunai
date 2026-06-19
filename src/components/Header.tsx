"use client";

import { useEffect, useState } from "react";
import { brand } from "@/lib/brand";

const navLinks = [
  { href: "#estimate", label: "AI 시세추정" },
  { href: "#listings", label: "AI 추천매물" },
  { href: "#chat", label: "AI 상담" },
  { href: "#trust", label: "회사 소개" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur border-b border-surface-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg tracking-wide text-foreground">
          {brand.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-foreground-muted transition-colors hover:text-gold-bright"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#chat"
          className="hidden rounded-full border border-gold-dim bg-gold/10 px-5 py-2 text-sm text-gold-bright transition-colors hover:bg-gold/20 md:inline-block"
        >
          AI 상담 시작
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-border text-foreground md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-surface-border bg-background px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-base text-foreground-muted hover:text-gold-bright"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#chat"
                onClick={() => setMenuOpen(false)}
                className="mt-2 block rounded-full border border-gold-dim bg-gold/10 px-5 py-2 text-center text-sm text-gold-bright"
              >
                AI 상담 시작
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
