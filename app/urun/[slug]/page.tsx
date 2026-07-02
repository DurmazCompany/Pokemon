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
  const displayImages = [product.image, product.image, product.image, product.image];

  // Related products from the same brand (limit to 4)
  const relatedProducts = mockProducts
    .filter((p) => p.brand === product.brand && p.id !== product.id)
    .slice(0, 4);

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

  // Placeholder description text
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
      {/* BREADCRUMB */}
      <div className={styles.breadcrumbBlock}>
        <div className={styles.breadcrumbContainer}>
          <Link href="/" className={styles.breadcrumbLink}>
            Anasayfa
          </Link>
          <span className={styles.breadcrumbSeparator}>›</span>
          <Link href={`/kategori/${product.brand}`} className={styles.breadcrumbLink}>
            {product.brand === "pokemon"
              ? "Pokémon"
              : product.brand === "one-piece"
              ? "One Piece"
              : product.brand === "sports"
              ? "Spor Kartları"
              : product.brand.toUpperCase()}
          </Link>
          <span className={styles.breadcrumbSeparator}>›</span>
          {product.setName && (
            <>
              <span className={styles.breadcrumbLink}>{product.setName}</span>
              <span className={styles.breadcrumbSeparator}>›</span>
            </>
          )}
          <span className={styles.breadcrumbActive}>{product.name}</span>
        </div>
      </div>

      {/* ANA İÇERİK */}
      <section className={styles.mainSection}>
        <div className={styles.grid}>
          {/* Left Column - Image Gallery */}
          <div>
            <div className={styles.imageArea}>
              {product.image && (
                <Image
                  src={displayImages[selectedImageIndex]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority
                  className={styles.mainImage}
                  style={{ objectFit: "contain", padding: "24px" }}
                />
              )}
              {/* Grade Badge */}
              {product.isGraded && product.gradeCompany && product.gradeScore && (
                <span className={styles.badgeGrade}>
                  {product.gradeCompany} {product.gradeScore}
                </span>
              )}
            </div>

            {/* Thumbnail Row */}
            <div className={styles.thumbnailRow}>
              {displayImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`${styles.thumbnailBtn} ${selectedImageIndex === idx ? styles.thumbnailBtnActive : ""}`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="64px"
                    style={{ objectFit: "contain", padding: "2px" }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Product details */}
          <div className={styles.rightCol}>
            {/* Marka name */}
            <span className={styles.brand}>
              {product.brand === "pokemon"
                ? "Pokémon"
                : product.brand === "one-piece"
                ? "One Piece"
                : product.brand === "sports"
                ? "Spor Kart"
                : product.brand.toUpperCase()}
            </span>

            {/* H1 Title */}
            <h1 className={styles.title}>{product.name}</h1>

            {/* Set details */}
            {product.setName && (
              <p className={styles.setDetails}>
                {product.setName} {product.cardNumber ? `— #${product.cardNumber}` : ""}
              </p>
            )}

            {/* Badges row */}
            <div className={styles.badgeRow}>
              <span className={`${styles.badge} ${styles.badgeLang}`}>
                {getLanguageLabel(product.language)}
              </span>
              <span className={`${styles.badge} ${styles.badgeCond} ${getConditionClass(product.condition)}`}>
                {getConditionLabel(product.condition)}
              </span>
              {product.rarity && (
                <span className={`${styles.badge} ${styles.badgeLang}`}>
                  {product.rarity.toUpperCase()}
                </span>
              )}
            </div>

            {/* Price Box */}
            <div className={styles.priceBlock}>
              <div className={styles.priceRow}>
                {product.comparePrice && (
                  <span className={styles.comparePrice}>
                    Normal Fiyat: ₺{product.comparePrice.toLocaleString("tr-TR")}
                  </span>
                )}
                <span className={styles.price}>
                  ₺{product.price.toLocaleString("tr-TR")}
                </span>
                {product.comparePrice && discountPercentage && (
                  <span className={styles.discountBadge}>
                    %{discountPercentage} İNDİRİM
                  </span>
                )}
              </div>

              {/* Stock Status info */}
              <div>
                {product.stock > product.lowStockThreshold ? (
                  <span className={`${styles.stockStatus} ${styles.stockIn}`}>
                    ✓ Stokta ({product.stock} adet)
                  </span>
                ) : product.stock <= product.lowStockThreshold && product.stock > 0 ? (
                  <span className={`${styles.stockStatus} ${styles.stockLow}`}>
                    ⚠️ Son {product.stock} adet!
                  </span>
                ) : (
                  <span className={`${styles.stockStatus} ${styles.stockOut}`}>
                    ✕ Tükendi
                  </span>
                )}
              </div>
            </div>

            {/* SATIN ALMA ALANI */}
            <div className={styles.purchaseSection}>
              <span className={styles.qtyLabel}>Adet</span>

              {/* Quantity increment stepper */}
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

              {/* CTA buttons */}
              <div className={styles.buttonRow}>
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
                    ? "TÜKENDİ"
                    : isAdded
                    ? "✓ SEPETE EKLENDİ"
                    : "SEPETE EKLE"}
                </button>

                <button
                  type="button"
                  className={styles.favBtn}
                  onClick={handleAddToFavorites}
                  aria-label="Favorilere ekle"
                >
                  ♡
                </button>
              </div>
            </div>

            {/* Bilgi Kutusu (trust box) */}
            <div className={styles.infoBox}>
              <div className={styles.infoItem}>
                <span className={styles.infoEmoji}>🚀</span>
                <span>Aynı gün kargo &mdash; Saat 14:00&apos;a kadar</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoEmoji}>✅</span>
                <span>Orijinal ürün garantisi &mdash; %100 orijinal</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoEmoji}>🔄</span>
                <span>Kolay iade &mdash; 14 gün içinde</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoEmoji}>💬</span>
                <span>WhatsApp destek &mdash; 0850 XXX XX XX</span>
              </div>
            </div>

            {/* TABS */}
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

              {/* Tab Contents */}
              <div className={styles.tabContent}>
                {activeTab === "description" && <p>{descriptionText}</p>}

                {activeTab === "details" && (
                  <table className={styles.detailsTable}>
                    <tbody>
                      <tr>
                        <td className={styles.detailsLabel}>Marka</td>
                        <td className={styles.detailsValue}>
                          {product.brand === "pokemon"
                            ? "Pokémon"
                            : product.brand === "one-piece"
                            ? "One Piece"
                            : product.brand === "sports"
                            ? "Spor Kartı"
                            : product.brand.toUpperCase()}
                        </td>
                      </tr>
                      {product.setName && (
                        <tr>
                          <td className={styles.detailsLabel}>Set</td>
                          <td className={styles.detailsValue}>{product.setName}</td>
                        </tr>
                      )}
                      {product.cardNumber && (
                        <tr>
                          <td className={styles.detailsLabel}>Kart No</td>
                          <td className={styles.detailsValue}>#{product.cardNumber}</td>
                        </tr>
                      )}
                      <tr>
                        <td className={styles.detailsLabel}>Dil</td>
                        <td className={styles.detailsValue}>{getLanguageLabel(product.language)}</td>
                      </tr>
                      <tr>
                        <td className={styles.detailsLabel}>Durum</td>
                        <td className={styles.detailsValue}>{getConditionLabel(product.condition)}</td>
                      </tr>
                      {product.rarity && (
                        <tr>
                          <td className={styles.detailsLabel}>Nadirlik</td>
                          <td className={styles.detailsValue}>{product.rarity}</td>
                        </tr>
                      )}
                      {product.isGraded && product.gradeCompany && (
                        <tr>
                          <td className={styles.detailsLabel}>Graded</td>
                          <td className={styles.detailsValue}>
                            {product.gradeCompany} {product.gradeScore}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}

                {activeTab === "shipping" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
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
      </section>

      {/* Benzer Ürünler Section */}
      {relatedProducts.length > 0 && (
        <section className={styles.relatedSection}>
          <h3 className={styles.relatedTitle}>Benzer Ürünler</h3>
          <div className={styles.relatedGrid}>
            {relatedProducts.map((rp) => (
              <ProductCard key={rp.id} product={rp} size="normal" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
