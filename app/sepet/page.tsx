"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    totalItems,
    totalPrice,
  } = useCart();

  // Shipping rules: free if total price >= 500
  const isFreeShipping = totalPrice >= 500;
  const shippingCost = totalPrice === 0 ? 0 : isFreeShipping ? 0 : 50;
  const grandTotal = totalPrice + shippingCost;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Alışveriş Sepetim</h1>

        {items.length === 0 ? (
          /* Empty Cart State */
          <div className={styles.emptyState}>
            <span className={styles.emptyEmoji}>🛒</span>
            <h2 className={styles.emptyTitle}>Sepetiniz Henüz Boş</h2>
            <p>Sepetinizde ürün bulunmamaktadır. Alışverişe başlayarak dilediğiniz kartları ekleyebilirsiniz.</p>
            <Link href="/" className={styles.continueBtn}>
              Alışverişe Devam Et &rarr;
            </Link>
          </div>
        ) : (
          /* Cart Layout: Split list and summary */
          <div className={styles.layout}>
            {/* Left Column: Items */}
            <div className={styles.cartList}>
              {items.map((item) => (
                <div key={item.product.id} className={styles.cartItem}>
                  {/* Image area */}
                  <div className={styles.imageArea}>
                    {item.product.image && (
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="72px"
                        style={{ objectFit: "contain", padding: "4px" }}
                      />
                    )}
                  </div>

                  {/* Info area */}
                  <div className={styles.itemInfo}>
                    <span className={styles.brand}>
                      {item.product.brand === "pokemon"
                        ? "Pokémon"
                        : item.product.brand === "one-piece"
                        ? "One Piece"
                        : item.product.brand === "sports"
                        ? "Spor Kartı"
                        : item.product.brand.toUpperCase()}
                    </span>
                    <div>
                      <Link href={`/urun/${item.product.slug}`} className={styles.name}>
                        {item.product.name}
                      </Link>
                    </div>
                    {item.product.setName && (
                      <span className={styles.set}>{item.product.setName}</span>
                    )}
                  </div>

                  {/* Controls column */}
                  <div className={styles.controlsRow}>
                    <div className={styles.qtySelector}>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className={styles.qtyVal}>{item.quantity}</span>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= item.product.stock}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => removeItem(item.product.id)}
                    >
                      Kaldır
                    </button>
                  </div>

                  {/* Price Column */}
                  <div className={styles.priceBlock}>
                    <div className={styles.price}>
                      ₺{item.product.price.toLocaleString("tr-TR")}
                    </div>
                    <div className={styles.subtotal}>
                      ₺{(item.product.price * item.quantity).toLocaleString("tr-TR")}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Summary Box */}
            <div className={styles.summaryBox}>
              <h2 className={styles.summaryTitle}>Sipariş Özeti</h2>

              <div className={styles.summaryRow}>
                <span>Ürün Toplamı ({totalItems} Adet)</span>
                <span>₺{totalPrice.toLocaleString("tr-TR")}</span>
              </div>

              <div className={styles.summaryRow}>
                <span>Kargo Ücreti</span>
                <span>
                  {shippingCost === 0 ? (
                    <span style={{ color: "#2E7D32", fontWeight: "700" }}>Ücretsiz</span>
                  ) : (
                    `₺${shippingCost}`
                  )}
                </span>
              </div>

              {shippingCost > 0 && (
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "-8px", marginBottom: "12px" }}>
                  💡 500₺ üzeri siparişlerde kargo ücretsiz!
                </div>
              )}

              <div className={styles.summaryTotalRow}>
                <span>Genel Toplam</span>
                <span>₺{grandTotal.toLocaleString("tr-TR")}</span>
              </div>

              <Link href="/odeme" className={styles.checkoutBtn}>
                Ödemeye Geç &rarr;
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
