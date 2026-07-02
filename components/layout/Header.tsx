"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import styles from "./Header.module.css";

// SVG Icons declarations
const MagnifierIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const PersonIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const ShoppingCartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = [
    { name: "Pokémon", href: "/kategori/pokemon", hasDropdown: true },
    { name: "One Piece", href: "/kategori/one-piece", hasDropdown: true },
    { name: "Yu-Gi-Oh!", href: "/kategori/yugioh", hasDropdown: true },
    { name: "Magic The Gathering", href: "/kategori/magic", hasDropdown: true },
    { name: "Spor Kartları", href: "/kategori/sports", hasDropdown: true },
    { name: "Aksesuarlar", href: "/kategori/aksesuarlar", hasDropdown: false },
    { name: "İletişim", href: "/iletisim", hasDropdown: false },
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
        {/* Sol Logo: CardHouse Style */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoBox}></div>
          <span className={styles.logoText}>TCG STORE</span>
        </Link>

        {/* Orta Nav Menu */}
        <nav style={{ height: "100%" }}>
          <ul className={styles.nav}>
            {categories.map((cat) => (
              <li key={cat.href} className={styles.navItem}>
                <Link
                  href={cat.href}
                  className={`${styles.navLink} ${
                    isActive(cat.href) ? styles.navLinkActive : ""
                  }`}
                >
                  {cat.name}
                  {cat.hasDropdown && <span className={styles.arrow}>▾</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sağ Actions */}
        <div className={styles.actions}>
          {/* Arama Ikonu */}
          <button
            type="button"
            className={styles.actionIcon}
            onClick={() => setIsSearchOpen(true)}
            aria-label="Arama"
          >
            <MagnifierIcon />
          </button>

          {/* Hesap Ikonu */}
          <Link href="/hesap" className={styles.actionIcon} aria-label="Hesap">
            <PersonIcon />
          </Link>

          {/* Sepet Ikonu */}
          <Link href="/sepet" className={styles.cartWrapper} aria-label="Sepet">
            <span className={styles.actionIcon}>
              <ShoppingCartIcon />
            </span>
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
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

        {/* Search Overlay overlay */}
        {isSearchOpen && (
          <div className={styles.searchOverlay} onClick={() => setIsSearchOpen(false)}>
            <div className={styles.searchTopBar} onClick={(e) => e.stopPropagation()}>
              <form onSubmit={handleSearchSubmit} style={{ flexGrow: 1, display: "flex", gap: "12px", alignItems: "center" }}>
                <input
                  type="text"
                  placeholder="Ürün, set veya kart adı ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                  autoFocus
                />
                <button type="submit" className={styles.searchBtn}>
                  Ara
                </button>
              </form>
              <button
                type="button"
                className={styles.closeOverlayBtn}
                onClick={() => setIsSearchOpen(false)}
                aria-label="Aramayı kapat"
              >
                ✕
              </button>
            </div>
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
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
