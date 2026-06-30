"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = [
    { name: "Pokémon", href: "/kategori/pokemon" },
    { name: "One Piece", href: "/kategori/one-piece" },
    { name: "Yu-Gi-Oh!", href: "/kategori/yugioh" },
    { name: "Magic", href: "/kategori/magic" },
    { name: "Spor Kartları", href: "/kategori/sports" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const isActive = (href: string) => pathname === href;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <span>⚡</span> TCG STORE
        </Link>

        {/* Navigation Links */}
        <nav>
          <ul className={styles.nav}>
            {categories.map((cat) => (
              <li key={cat.href}>
                <Link
                  href={cat.href}
                  className={`${styles.navLink} ${
                    isActive(cat.href) ? styles.navLinkActive : ""
                  }`}
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Search Toggle */}
          <button
            type="button"
            className={styles.actionIcon}
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Arama"
          >
            🔍
          </button>

          {/* Cart Icon */}
          <Link href="/sepet" className={styles.cartWrapper}>
            <span className={styles.actionIcon}>🛒</span>
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </Link>

          {/* Login Link */}
          <Link href="#login" className={styles.loginLink}>
            Giriş Yap
          </Link>

          {/* Hamburger (Mobile Menu Toggle) */}
          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menü"
          >
            ☰
          </button>
        </div>

        {/* Search Overlay right under Header */}
        {isSearchOpen && (
          <div className={styles.searchBar}>
            <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
              <input
                type="text"
                placeholder="Ürün, set veya kart adı ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                autoFocus
              />
              <button
                type="button"
                className={styles.actionIcon}
                onClick={() => setIsSearchOpen(false)}
                aria-label="Aramayı kapat"
              >
                ✕
              </button>
            </form>
          </div>
        )}

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className={styles.mobileMenu}>
            <div className={styles.mobileNav}>
              {categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`${styles.mobileNavLink} ${
                    isActive(cat.href) ? styles.mobileNavLinkActive : ""
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                href="#login"
                onClick={() => setIsMobileMenuOpen(false)}
                className={styles.mobileNavLink}
              >
                Giriş Yap
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
