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

  // Category specific hover colors mapping
  const getCategoryColor = (slug: string) => {
    switch (slug) {
      case "pokemon":
        return "var(--color-pokemon)";
      case "one-piece":
        return "var(--color-onepiece)";
      case "yugioh":
        return "var(--color-yugioh)";
      case "magic":
        return "var(--color-magic)";
      case "sports":
        return "var(--color-sports)";
      default:
        return "var(--accent-gold)";
    }
  };

  return (
    <div style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      {/* SECTION 1: Announcement Bar */}
      <AnnouncementBar />

      {/* SECTION 2: Hero Banner */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            {/* Left Column */}
            <div className={styles.heroLeft}>
              <span className={styles.heroTag}>🃏 TÜRKİYE&apos;NİN TCG MAĞAZASI</span>
              <h1 className={styles.heroTitle}>
                Koleksiyonunu{"\n"}
                <span style={{ color: "var(--accent-gold)" }}>Bir Üst Seviyeye</span>{"\n"}
                Taşı
              </h1>
              <p className={styles.heroSubtitle}>
                Pokémon, One Piece, Yu-Gi-Oh! ve daha fazlası. Her kart orijinal ürün garantisi ile.
              </p>
              <div className={styles.heroCtas}>
                <Link href="/kategori/pokemon" className={styles.btnPrimary}>
                  Alışverişe Başla &rarr;
                </Link>
                <Link href="#categories" className={styles.btnSecondary}>
                  Tüm Kategoriler
                </Link>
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

      {/* SECTION 3: Yeni Gelenler Carousel */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Yeni Gelenler</h2>
            <Link href="/kategori/pokemon?filter=new" className={styles.viewAllLink}>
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

      {/* SECTION 4: Kategori Grid */}
      <section id="categories" className={styles.section} style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <h2 className={styles.sectionTitle} style={{ marginBottom: "20px" }}>Kategoriler</h2>
          
          <div className={styles.categoryGrid}>
            {mockCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/kategori/${cat.slug}`}
                className={styles.categoryCard}
                style={{
                  "--cat-hover-color": getCategoryColor(cat.slug),
                } as React.CSSProperties}
              >
                <span className={styles.categoryIcon}>{cat.icon}</span>
                <h3 className={styles.categoryName}>{cat.name}</h3>
                <span className={styles.categoryCount}>{cat.productCount} ürün</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Öne Çıkanlar Grid */}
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

      {/* SECTION 6: Güven Rozetleri */}
      <section className={styles.trustSection}>
        <div className="container">
          <div className={styles.trustGrid}>
            <div className={styles.trustBadge}>
              <div className={styles.trustIconWrapper}>✅</div>
              <div className={styles.trustContent}>
                <h4 className={styles.trustTitle}>Orijinal Ürün Garantisi</h4>
                <p className={styles.trustDesc}>Tüm ürünlerimiz %100 orijinaldir.</p>
              </div>
            </div>
            <div className={styles.trustBadge}>
              <div className={styles.trustIconWrapper}>🚀</div>
              <div className={styles.trustContent}>
                <h4 className={styles.trustTitle}>Hızlı Kargo</h4>
                <p className={styles.trustDesc}>14:00&apos;a kadar siparişler aynı gün.</p>
              </div>
            </div>
            <div className={styles.trustBadge}>
              <div className={styles.trustIconWrapper}>🔒</div>
              <div className={styles.trustContent}>
                <h4 className={styles.trustTitle}>Güvenli Alışveriş</h4>
                <p className={styles.trustDesc}>256-bit SSL ile korunan ödeme.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
