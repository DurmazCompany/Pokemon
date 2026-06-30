"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { mockProducts } from "@/data/mock";
import ProductCard from "@/components/ui/ProductCard";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ProductPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const product = mockProducts.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  // Context Hooks
  const { addItem } = useCart();
  const { addToast } = useToast();

  // Local States
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"description" | "details" | "shipping">("description");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);

  // Gallery array
  const displayImages = [product.image, product.image, product.image];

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
  const descriptionText = product.tags.includes("sealed")
    ? `Bu premium sealed ${product.brand.toUpperCase()} ürünü, orijinal kapalı kutusundadır. Jelatini ve güvenlik şeritleri hasarsız bir şekilde, kargoda zarar görmeyecek koruyucu paketleme ile tarafınıza sevk edilir. Koleksiyonluk değerini kaybetmemesi adına özel koruma altında tutulmaktadır.`
    : `Bu premium ${product.brand.toUpperCase()} (${product.categoryType}) kartı, kondisyon standartlarına göre korunmaktadır. Kart sleeve ve toploader korumasıyla birlikte paketlenerek gönderilir. Orijinal lisanslı ve hologramlı üründür.`;

  // Quantity Adjusters
  const handleDecrement = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleIncrement = () => {
    setQuantity((q) => Math.min(product.stock, q + 1));
  };

  // Add to cart click handler
  const handleAddToCart = () => {
    if (product.stock === 0) return;
    addItem(product, quantity);
    setIsAdded(true);
    addToast({
      message: `${quantity}x ${product.name} sepete eklendi!`,
      type: "success",
    });
    setTimeout(() => setIsAdded(false), 2000);
  };

  // Add to favorites handler
  const handleAddToFavorites = () => {
    addToast({
      message: `${product.name} favorilerinize eklendi!`,
      type: "info",
    });
  };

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

        {/* 2-Column Grid */}
        <div className={styles.grid}>
          {/* Left Column - Image Gallery */}
          <div>
            <div
              style={{
                position: "relative",
                aspectRatio: "3/4",
                width: "100%",
                background: "var(--bg-primary)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                padding: "16px",
              }}
            >
              <Image
                src={displayImages[selectedImageIndex]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                priority
                style={{ objectFit: "contain", padding: "16px" }}
              />
            </div>

            {/* Thumbnail Row */}
            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
              {displayImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  style={{
                    position: "relative",
                    width: "72px",
                    height: "96px",
                    background: "var(--bg-primary)",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                    cursor: "pointer",
                    border: selectedImageIndex === idx ? "2px solid var(--accent-gold)" : "1px solid var(--border)",
                    padding: "4px",
                  }}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="72px"
                    style={{ objectFit: "contain", padding: "2px" }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Sticky Content */}
          <div>
            <div className={styles.rightColSticky}>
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

              {/* Set details */}
              {product.setName && (
                <p className={styles.metaText}>
                  {product.setName} {product.cardNumber ? `— #${product.cardNumber}` : ""}
                </p>
              )}

              {/* Price Row */}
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

              {/* Interactive Purchase Controls */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div className={styles.actionRow}>
                  {/* Quantity selector */}
                  {product.stock > 0 && (
                    <div className={styles.qtySelector}>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={handleDecrement}
                        disabled={quantity <= 1}
                      >
                        -
                      </button>
                      <span className={styles.qtyVal}>{quantity}</span>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={handleIncrement}
                        disabled={quantity >= product.stock}
                      >
                        +
                      </button>
                    </div>
                  )}

                  {/* Add to Cart button */}
                  <button
                    type="button"
                    className={`${styles.buyBtn} ${
                      product.stock === 0
                        ? styles.buyBtnDisabled
                        : isAdded
                        ? styles.buyBtnAdded
                        : ""
                    }`}
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || isAdded}
                  >
                    {product.stock === 0
                      ? "Stokta Yok"
                      : isAdded
                      ? "✓ Sepete Eklendi!"
                      : "Sepete Ekle"}
                  </button>

                  {/* Favorite button */}
                  <button
                    type="button"
                    className={styles.favBtn}
                    onClick={handleAddToFavorites}
                    aria-label="Favorilere ekle"
                  >
                    ❤️
                  </button>
                </div>
              </div>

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

              {/* Custom Tabs System */}
              <div>
                <div className={styles.tabBar}>
                  <button
                    type="button"
                    className={`${styles.tabButton} ${activeTab === "description" ? styles.tabButtonActive : ""}`}
                    onClick={() => setActiveTab("description")}
                  >
                    Açıklama
                  </button>
                  <button
                    type="button"
                    className={`${styles.tabButton} ${activeTab === "details" ? styles.tabButtonActive : ""}`}
                    onClick={() => setActiveTab("details")}
                  >
                    Detaylar
                  </button>
                  <button
                    type="button"
                    className={`${styles.tabButton} ${activeTab === "shipping" ? styles.tabButtonActive : ""}`}
                    onClick={() => setActiveTab("shipping")}
                  >
                    Kargo & Teslimat
                  </button>
                </div>

                {/* Tab content panel */}
                <div className={styles.tabContent}>
                  {activeTab === "description" && (
                    <p>{descriptionText}</p>
                  )}

                  {activeTab === "details" && (
                    <table className={styles.detailsTable}>
                      <tbody>
                        <tr>
                          <td className={styles.detailsLabel}>Marka</td>
                          <td className={styles.detailsValue}>
                            {product.brand === "one-piece" ? "One Piece" : product.brand === "sports" ? "Spor Kart" : product.brand.toUpperCase()}
                          </td>
                        </tr>
                        {product.setName && (
                          <tr>
                            <td className={styles.detailsLabel}>Set Adı</td>
                            <td className={styles.detailsValue}>{product.setName}</td>
                          </tr>
                        )}
                        {product.cardNumber && (
                          <tr>
                            <td className={styles.detailsLabel}>Kart Numarası</td>
                            <td className={styles.detailsValue}>#{product.cardNumber}</td>
                          </tr>
                        )}
                        <tr>
                          <td className={styles.detailsLabel}>Baskı Dili</td>
                          <td className={styles.detailsValue}>{getLanguageLabel(product.language)}</td>
                        </tr>
                        <tr>
                          <td className={styles.detailsLabel}>Kondisyon</td>
                          <td className={styles.detailsValue}>
                            <span className={`${styles.badge} ${getConditionClass(product.condition)}`}>
                              {getConditionLabel(product.condition)}
                            </span>
                          </td>
                        </tr>
                        {product.rarity && (
                          <tr>
                            <td className={styles.detailsLabel}>Nadirlik</td>
                            <td className={styles.detailsValue}>{product.rarity}</td>
                          </tr>
                        )}
                        {product.isGraded && product.gradeCompany && (
                          <tr>
                            <td className={styles.detailsLabel}>Derecelendirme</td>
                            <td className={styles.detailsValue}>
                              {product.gradeCompany} {product.gradeScore}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  )}

                  {activeTab === "shipping" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <div className={styles.shippingInfoRow}>
                        <span>🚀</span>
                        <span>Aynı Gün Kargo: Hafta içi saat 14:00&apos;a kadar verilen siparişler aynı gün kargoya teslim edilir.</span>
                      </div>
                      <div className={styles.shippingInfoRow}>
                        <span>📦</span>
                        <span>Tahmini Teslimat: Kargonuz yola çıktıktan sonra 1-3 iş günü içerisinde adresinize ulaştırılır.</span>
                      </div>
                      <div className={styles.shippingInfoRow}>
                        <span>🔄</span>
                        <span>İade Koşulu: Hasarsız, kutusu açılmamış sealed ürünler ve sleeve korumalı kartlar için 14 gün iade süresi bulunmaktadır.</span>
                      </div>
                      <div className={styles.shippingInfoRow}>
                        <span>💳</span>
                        <span>Güvenli Ödeme: Ödemeleriniz 256-bit SSL şifreleme alt yapısıyla korunmaktadır.</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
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
                  <ProductCard product={rp} size="small" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
