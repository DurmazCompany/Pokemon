"use client";

import { useState } from "react";
import styles from "./ProductPurchaseSection.module.css";

interface ProductPurchaseSectionProps {
  productId: string;
  stock: number;
}

export default function ProductPurchaseSection({
  productId,
  stock,
}: ProductPurchaseSectionProps) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => {
    if (quantity < stock) {
      setQuantity((q) => q + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const handleAddToCart = () => {
    console.log("Sepete eklendi:", productId, "Adet:", quantity);
    alert(`DEMO: ${quantity} adet ürün sepete eklendi!`);
  };

  const handleAddToFavorites = () => {
    console.log("Favorilere eklendi:", productId);
    alert("DEMO: Ürün favorilerinize eklendi!");
  };

  const isOutOfStock = stock === 0;

  return (
    <div className={styles.container}>
      {/* Qty selector */}
      {!isOutOfStock && (
        <div className={styles.qtySelector}>
          <span className={styles.qtyLabel}>Adet:</span>
          <div className={styles.qtyControls}>
            <button
              type="button"
              onClick={decrement}
              disabled={quantity <= 1}
              className={styles.qtyBtn}
              aria-label="Azalt"
            >
              -
            </button>
            <span className={styles.qtyVal}>{quantity}</span>
            <button
              type="button"
              onClick={increment}
              disabled={quantity >= stock}
              className={styles.qtyBtn}
              aria-label="Arttır"
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className={styles.ctas}>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={styles.addToCartBtn}
        >
          🛒 {isOutOfStock ? "Tükendi" : "Sepete Ekle"}
        </button>

        <button
          type="button"
          onClick={handleAddToFavorites}
          className={styles.favoriteBtn}
        >
          ❤️ Favorilere Ekle
        </button>
      </div>
    </div>
  );
}
