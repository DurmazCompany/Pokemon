"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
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
    slug,
  } = product;

  const isSmall = size === "small";
  const { addItem, isInCart } = useCart();
  const { addToast } = useToast();
  const router = useRouter();

  // Local Quantity Counter
  const [localQty, setLocalQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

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

  // Decrement local qty
  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setLocalQty((prev) => Math.max(1, prev - 1));
  };

  // Increment local qty
  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setLocalQty((prev) => Math.min(stock, prev + 1));
  };

  // Add to cart click handler
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (stock > 0) {
      addItem(product, localQty);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    }
  };

  // Small add handler (always adds 1 item)
  const handleAddToCartSmall = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (stock > 0) {
      addItem(product, 1);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    }
  };

  const isLowStock = stock <= lowStockThreshold && stock > 0;
  const inCart = isInCart(id);

  return (
    <Link href={`/urun/${slug}`} className={styles.article}>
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
            style={{ objectFit: "contain", padding: "16px" }}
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
          <span className={styles.badgeStock}>Son {stock} ad</span>
        )}

        {/* Bottom-Left Badge: GRADED */}
        {isGraded && gradeCompany && gradeScore && (
          <span className={styles.badgeGrade}>
            {gradeCompany} {gradeScore}
          </span>
        )}
      </div>

      {/* Info Area */}
      <div className={`${styles.infoArea} ${isSmall ? styles.smallInfo : ""}`}>
        {/* Row 1 — Brand (Bold Uppercase) */}
        <span className={styles.brand}>
          {brand === "one-piece" ? "One Piece" : brand === "sports" ? "Spor Kart" : brand}
        </span>

        {/* Row 2 — Product Name */}
        <h3 className={`${styles.name} ${isSmall ? styles.smallName : ""}`} title={name}>
          {name}
        </h3>

        {/* Row 3 — Badges Row */}
        <div className={styles.badgesRow}>
          <span className={styles.badgeLang}>
            {getLanguageLabel(language)}
          </span>
          <span className={`${styles.badgeCond} ${getConditionClass(condition)}`}>
            {getConditionLabel(condition)}
          </span>
        </div>

        {/* Row 4 — Price + Action Controls */}
        <div className={styles.priceBlock}>
          {comparePrice && (
            <span className={styles.comparePrice}>
              ₺{comparePrice.toLocaleString("tr-TR")}
            </span>
          )}
          <span className={styles.price}>
            ₺{price.toLocaleString("tr-TR")}
          </span>
        </div>

        {/* Purchase Action row */}
        <div className={styles.actionRow}>
          {isSmall ? (
            /* SMALL SIZE ACTION: compact plus icon button */
            inCart ? (
              <button
                type="button"
                className={`${styles.smallPlusBtn} ${styles.smallPlusBtnInCart}`}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  router.push("/sepet");
                }}
                title="Sepete Git"
              >
                ✓
              </button>
            ) : stock === 0 ? (
              <button
                type="button"
                className={`${styles.smallPlusBtn} ${styles.smallPlusBtnDisabled}`}
                disabled
                title="Tükendi"
              >
                ✕
              </button>
            ) : (
              <button
                type="button"
                className={styles.smallPlusBtn}
                onClick={handleAddToCartSmall}
                aria-label="Sepete ekle"
              >
                {isAdded ? "✓" : "+"}
              </button>
            )
          ) : (
            /* NORMAL SIZE ACTION: qty selector and full button */
            <>
              {stock > 0 && !inCart && (
                <div className={styles.qtySelector}>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={handleDecrement}
                    disabled={localQty <= 1}
                  >
                    -
                  </button>
                  <span className={styles.qtyVal}>{localQty}</span>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={handleIncrement}
                    disabled={localQty >= stock}
                  >
                    +
                  </button>
                </div>
              )}

              {inCart ? (
                <button
                  type="button"
                  className={`${styles.buyBtn} ${styles.buyBtnInCart}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    window.location.href = "/sepet";
                  }}
                >
                  ✓ SEPETTE
                </button>
              ) : stock === 0 ? (
                <button
                  type="button"
                  className={`${styles.buyBtn} ${styles.buyBtnDisabled}`}
                  disabled
                >
                  TÜKENDİ
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.buyBtn}
                  onClick={handleAddToCart}
                >
                  {isAdded ? "✓ EKLENDİ!" : "SEPETE EKLE"}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
