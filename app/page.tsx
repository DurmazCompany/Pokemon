import Link from "next/link";
import { mockCategories, mockProducts } from "@/data/mock";
import AnnouncementBar from "@/components/ui/AnnouncementBar";
import ProductCard from "@/components/ui/ProductCard";
import Carousel from "@/components/ui/Carousel";
import styles from "./page.module.css";

export default function Home() {
  // Extract products based on attributes
  const heroFeaturedProducts = mockProducts.filter((p) => p.isFeatured).slice(0, 3);
  const newArrivals = mockProducts.filter((p) => p.isNewArrival);
  const featuredProducts = mockProducts.filter((p) => p.isFeatured);

  return (
    <div style={{ background: "var(--bg-secondary)", color: "var(--text-primary)" }}>
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* SECTION 1: Hero Banner */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            {/* Left Column */}
            <div className={styles.heroLeft}>
              <span className={styles.heroTag}>🃏 TÜRKİYE&apos;NİN TCG MAĞAZASI</span>
              <h1 className={styles.heroTitle}>
                Koleksiyonunu{"\n"}
                Bir Üst Seviyeye <span style={{ color: "var(--accent-orange)" }}>Taşı</span>
              </h1>
              <p className={styles.heroSubtitle}>
                Pokémon, One Piece, Yu-Gi-Oh! ve daha fazlasında 17.000+ ürün. Türkiye&apos;nin en güvenilir TCG mağazası.
              </p>
              <div className={styles.heroCtas}>
                <Link href="/kategori/pokemon" className={styles.btnPrimary}>
                  Alışverişe Başla &rarr;
                </Link>
                <Link href="#categories" className={styles.btnSecondary}>
                  Kategorileri Gör
                </Link>
              </div>
              
              {/* Trust chips */}
              <div className={styles.trustRowCompact}>
                <span className={styles.trustItemCompact}>✓ Orijinal Ürün</span>
                <span className={styles.trustItemCompact}>🚀 Hızlı Kargo</span>
                <span className={styles.trustItemCompact}>🔒 Güvenli Ödeme</span>
              </div>
            </div>

            {/* Right Column - 3 flat small ProductCards */}
            <div className={styles.heroRight}>
              <div className={styles.heroCardsGrid}>
                {heroFeaturedProducts.map((product) => (
                  <div key={product.id}>
                    <ProductCard product={product} size="small" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Kategori Bar */}
      <section id="categories" className={styles.kategoriBar}>
        <div className="container">
          <div className={styles.kategoriScroll}>
            {mockCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/kategori/${cat.slug}`}
                className={styles.kategoriLink}
              >
                <span>{cat.icon}</span>
                <span>{cat.name} ({cat.productCount})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Yeni Gelenler */}
      <section className={styles.section} style={{ background: "var(--bg-primary)" }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Yeni Gelenler</h2>
            <Link href="/kategori/pokemon" className={styles.viewAllLink}>
              Tümünü Gör &rarr;
            </Link>
          </div>

          <Carousel>
            {newArrivals.map((product) => (
              <div key={product.id} className={styles.carouselItem}>
                <ProductCard product={product} size="small" />
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* SECTION 4: Öne Çıkan Ürünler */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Öne Çıkan Ürünler</h2>
            <Link href="/kategori/pokemon" className={styles.viewAllLink}>
              Tümünü Gör &rarr;
            </Link>
          </div>

          <div className={styles.featuredGrid}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} size="normal" />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: İkincil Banner */}
      <section className={styles.bannerSecondary}>
        <h2 className={styles.bannerTitle}>17.000+ Ürün Sizi Bekliyor</h2>
        <p className={styles.bannerSubtitle}>Türkiye&apos;nin en geniş TCG koleksiyonu</p>
        <Link href="/kategori/pokemon" className={styles.bannerBtn}>
          Tüm Ürünleri İncele &rarr;
        </Link>
      </section>

      {/* SECTION 6: Güven Bölümü */}
      <section className={styles.trustSection}>
        <div className="container">
          <div className={styles.trustGrid}>
            <div className={styles.trustCard}>
              <span className={styles.trustIcon}>✅</span>
              <h4 className={styles.trustTitle}>Orijinal Ürün</h4>
              <p className={styles.trustDesc}>Tüm ürünler %100 orijinaldir</p>
            </div>
            <div className={styles.trustCard}>
              <span className={styles.trustIcon}>🚀</span>
              <h4 className={styles.trustTitle}>Hızlı Kargo</h4>
              <p className={styles.trustDesc}>Hafta içi 14:00&apos;a kadar aynı gün</p>
            </div>
            <div className={styles.trustCard}>
              <span className={styles.trustIcon}>🔒</span>
              <h4 className={styles.trustTitle}>Güvenli Ödeme</h4>
              <p className={styles.trustDesc}>256-bit SSL ile korunmaktadır</p>
            </div>
            <div className={styles.trustCard}>
              <span className={styles.trustIcon}>🔄</span>
              <h4 className={styles.trustTitle}>Kolay İade</h4>
              <p className={styles.trustDesc}>14 gün içinde ücretsiz iade</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
