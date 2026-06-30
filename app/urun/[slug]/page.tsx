import { mockProducts } from "@/data/mock";
import ImageGallery from "@/components/ui/ImageGallery";
import ProductPurchaseSection from "@/components/ui/ProductPurchaseSection";
import ProductCard from "@/components/ui/ProductCard";
import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return mockProducts.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;

  // Find dynamic product details
  const product = mockProducts.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  // Related products from the same brand
  const relatedProducts = mockProducts.filter(
    (p) => p.brand === product.brand && p.id !== product.id
  );

  // Language flag mapping helper
  const getLanguageLabel = (lang: typeof product.language) => {
    switch (lang) {
      case "TR":
        return "TR 🇹🇷";
      case "EN":
        return "EN 🇬🇧";
      case "JP":
        return "JP 🇯🇵";
      case "CN":
        return "CN 🇨🇳";
      case "KR":
        return "KR 🇰🇷";
      default:
        return lang;
    }
  };

  // Condition styling mapping helper
  const getConditionClass = (cond: typeof product.condition) => {
    switch (cond) {
      case "nm":
        return styles.cond_nm;
      case "lp":
        return styles.cond_lp;
      case "mp":
        return styles.cond_mp;
      case "hp":
        return styles.cond_hp;
      case "new":
        return styles.cond_new;
      default:
        return "";
    }
  };

  const getConditionLabel = (cond: typeof product.condition) => {
    if (cond === "new") return "Sıfır";
    return cond.toUpperCase();
  };

  // Discount percentage calculation
  const discountPercentage = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : null;

  // Placeholder description text based on parameters
  const descriptionText = `Bu premium ${product.brand.toUpperCase()} (${product.categoryType}) ürünü, koleksiyonunuzun en değerli parçalarından biri olmaya adaydır. Ürünün fiziksel durumu "${product.condition.toUpperCase()}" standartlarındadır. Baskı dili ise ${product.language} olup, orijinal lisanslı kart/paket koruması altındadır. Orijinal kutusunda veya koruyucu sleeve/toploader içerisinde gönderim sağlanır.`;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/" className={styles.breadcrumbLink}>
            Anasayfa
          </Link>
          <span className={styles.breadcrumbSeparator}>&gt;</span>
          <Link href={`/kategori/${product.brand}`} className={styles.breadcrumbLink}>
            {product.brand === "one-piece" ? "One Piece" : product.brand === "sports" ? "Spor Kartlar" : product.brand}
          </Link>
          <span className={styles.breadcrumbSeparator}>&gt;</span>
          <span>{product.name}</span>
        </div>

        {/* 2-Column Main Layout Grid */}
        <div className={styles.grid}>
          {/* Left Column - Image Gallery */}
          <div>
            <ImageGallery image={product.image} />
          </div>

          {/* Right Column - Product Meta and Actions */}
          <div className={styles.rightCol}>
            {/* Badges Row */}
            <div className={styles.badgeRow}>
              <span className={`${styles.badge} ${styles.badgeLang}`}>
                {getLanguageLabel(product.language)}
              </span>
              <span className={`${styles.badge} ${styles.badgeCond} ${getConditionClass(product.condition)}`}>
                {getConditionLabel(product.condition)}
              </span>
              {product.isGraded && product.gradeCompany && product.gradeScore && (
                <span className={`${styles.badge} ${styles.badgeGrade}`}>
                  {product.gradeCompany} {product.gradeScore}
                </span>
              )}
            </div>

            {/* Product Title */}
            <h1 className={styles.name}>{product.name}</h1>

            {/* Set & Card Number details */}
            {product.setName && (
              <p className={styles.metaText}>
                {product.setName} {product.cardNumber ? `— #${product.cardNumber}` : ""}
              </p>
            )}

            {/* Price block */}
            <div className={styles.priceBlock}>
              <div className={styles.priceRow}>
                {product.comparePrice && (
                  <span className={styles.comparePrice}>
                    ₺{product.comparePrice.toLocaleString("tr-TR")}
                  </span>
                )}
                <span className={styles.price}>
                  ₺{product.price.toLocaleString("tr-TR")}
                </span>
                {product.comparePrice && (
                  <span className={styles.discountBadge}>
                    %{discountPercentage} İNDİRİM
                  </span>
                )}
              </div>

              {/* Stock Status text */}
              <div>
                {product.stock > product.lowStockThreshold ? (
                  <span className={`${styles.stockStatus} ${styles.stockIn}`}>
                    ✅ Stokta var ({product.stock} adet)
                  </span>
                ) : product.stock <= product.lowStockThreshold && product.stock > 0 ? (
                  <span className={`${styles.stockStatus} ${styles.stockLow}`}>
                    ⚠️ Son {product.stock} adet!
                  </span>
                ) : (
                  <span className={`${styles.stockStatus} ${styles.stockOut}`}>
                    ❌ Tükendi
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Buy / Cart Controls */}
            <ProductPurchaseSection productId={product.id} stock={product.stock} />

            {/* Trust Info Box */}
            <div className={styles.infoBox}>
              <div className={styles.infoItem}>
                <span className={styles.infoEmoji}>🚀</span>
                <span>Aynı gün kargo (14:00&apos;a kadar verilen siparişlerde)</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoEmoji}>✅</span>
                <span>%100 Orijinal TCG Ürün Garantisi</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoEmoji}>🔄</span>
                <span>14 Gün Koşulsuz İade Hakkı</span>
              </div>
            </div>

            {/* Description Tab */}
            <div className={styles.tabsContainer}>
              <h3 className={styles.tabTitle}>Ürün Hakkında</h3>
              <p className={styles.tabContent}>{descriptionText}</p>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className={styles.relatedSection}>
            <h3 className={styles.relatedTitle}>İlginizi Çekebilecek Diğer Ürünler</h3>
            <div className={styles.relatedScroll}>
              {relatedProducts.map((rp) => (
                <div key={rp.id} className={styles.relatedCardWrapper}>
                  <Link href={`/urun/${rp.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <ProductCard product={rp} size="small" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
