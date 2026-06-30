"use client";

import Image from "next/image";
import { Product } from "@/types";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  size?: "normal" | "small";
}

export default function ProductCard({ product, size = "normal" }: ProductCardProps) {
  const {
    id,
    name,
    brand,
    setName,
    language,
    condition,
    isGraded,
    gradeCompany,
    gradeScore,
    price,
    comparePrice,
    stock,
    lowStockThreshold,
    image,
    isNewArrival,
  } = product;

  const isSmall = size === "small";

  // Brand specific style mapper
  const getBrandClass = (b: typeof brand) => {
    switch (b) {
      case "pokemon":
        return styles.brand_pokemon;
      case "one-piece":
        return styles.brand_onepiece;
      case "yugioh":
        return styles.brand_yugioh;
      case "magic":
        return styles.brand_magic;
      case "sports":
        return styles.brand_sports;
      default:
        return "";
    }
  };

  // Language flag mapping
  const getLanguageLabel = (lang: typeof language) => {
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

  // Condition styling mapping
  const getConditionClass = (cond: typeof condition) => {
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

  // Condition label mapping
  const getConditionLabel = (cond: typeof condition) => {
    if (cond === "new") return "Sıfır";
    return cond.toUpperCase();
  };

  // Add to cart click handler
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Stop click from bubbling to the <article> level
    console.log("Sepete eklendi:", id);
    alert(`DEMO: ${name} sepete eklendi!`);
  };

  const isLowStock = stock <= lowStockThreshold && stock > 0;

  return (
    <article className={styles.article}>
      {/* Visual Area */}
      <div className={styles.imageArea}>
        {image && (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            priority={false}
            className={styles.image}
            style={{ objectFit: "contain", padding: "12px" }}
          />
        )}
        
        {/* Top-Left Badge: NEW */}
        {isNewArrival && (
          <div className={styles.badgeCol}>
            <span className={styles.badgeNew}>YENİ</span>
          </div>
        )}

        {/* Top-Right Badge: LOW STOCK */}
        {isLowStock && (
          <span className={styles.badgeStock}>Son {stock} adet</span>
        )}

        {/* Bottom-Right Badge: GRADED */}
        {isGraded && gradeCompany && gradeScore && (
          <span className={styles.badgeGrade}>
            {gradeCompany} {gradeScore}
          </span>
        )}
      </div>

      {/* Info Area */}
      <div className={`${styles.infoArea} ${isSmall ? styles.smallInfo : ""}`}>
        {/* Brand + Language Row */}
        <div className={styles.metaRow}>
          <span className={`${styles.brand} ${getBrandClass(brand)}`}>
            {brand === "one-piece" ? "One Piece" : brand === "sports" ? "Spor Kart" : brand}
          </span>
          <span className={styles.badgeLang}>
            {getLanguageLabel(language)}
          </span>
        </div>

        {/* Product Name */}
        <h3 className={`${styles.name} ${isSmall ? styles.smallName : ""}`} title={name}>
          {name}
        </h3>

        {/* Set Name */}
        {setName && (
          <p className={styles.setName} title={setName}>
            {setName}
          </p>
        )}

        {/* Condition Badge */}
        <span className={`${styles.badgeCond} ${getConditionClass(condition)}`}>
          {getConditionLabel(condition)}
        </span>

        {/* Price Row */}
        <div className={styles.priceRow}>
          <div className={styles.priceContainer}>
            {comparePrice && (
              <span className={styles.comparePrice}>
                ₺{comparePrice.toLocaleString("tr-TR")}
              </span>
            )}
            <span className={`${styles.price} ${isSmall ? styles.smallPrice : ""}`}>
              ₺{price.toLocaleString("tr-TR")}
            </span>
          </div>

          <button
            className={styles.addButton}
            onClick={handleAddToCart}
            aria-label="Sepete ekle"
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
