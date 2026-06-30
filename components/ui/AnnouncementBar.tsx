"use client";

import { useState, useEffect } from "react";
import styles from "./AnnouncementBar.module.css";

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isHidden = sessionStorage.getItem("hide_announcement");
    if (!isHidden) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("hide_announcement", "true");
  };

  if (!isVisible) return null;

  return (
    <div className={styles.bar}>
      <span>🚀 500₺ üzeri siparişlerde ÜCRETSİZ KARGO! Türkiye&apos;nin TCG Mağazası &mdash; Orijinal ürün garantisi</span>
      <button
        type="button"
        className={styles.closeBtn}
        onClick={handleClose}
        aria-label="Kapat"
      >
        ×
      </button>
    </div>
  );
}
