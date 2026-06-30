"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "ORD-2024-0000";
  const todayDate = new Date().toLocaleDateString("tr-TR");

  return (
    <div className={styles.centerContent}>
      {/* Success Icon Animation */}
      <div className={styles.checkmarkCircle}>✓</div>

      <h1 className={styles.title}>Siparişiniz Alındı!</h1>
      <p className={styles.subtitle}>Teşekkürler! Siparişiniz başarıyla oluşturuldu.</p>

      {/* Summary Box Card */}
      <div className={styles.infoCard}>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Sipariş No:</span>
          <span className={`${styles.infoValue} ${styles.orderNumber}`}>{orderNumber}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Tarih:</span>
          <span className={styles.infoValue}>{todayDate}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Tahmini Teslimat:</span>
          <span className={styles.infoValue}>2-3 iş günü</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Durum:</span>
          <span className={styles.statusBadge}>Hazırlanıyor</span>
        </div>
      </div>

      {/* Stepper Actions Buttons */}
      <div className={styles.actionsRow}>
        <Link href="/admin" className={styles.btnSecondary}>
          Siparişleri Görüntüle (Admin)
        </Link>
        <Link href="/" className={styles.btnPrimary}>
          Alışverişe Devam Et
        </Link>
      </div>

      <span className={styles.bottomNotice}>
        Sipariş onayı e-posta adresinize gönderildi.
      </span>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className={styles.page}>
      <Suspense fallback={<div>Yükleniyor...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
