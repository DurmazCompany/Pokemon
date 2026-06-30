"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import styles from "./page.module.css";

interface ShippingData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  address: string;
  zip: string;
}

interface CardData {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { addToast } = useToast();

  // Redirect if cart is empty
  const isCartEmpty = items.length === 0;

  // Checkout Steps: 'shipping' | 'payment'
  const [step, setStep] = useState<"shipping" | "payment">("shipping");

  // Shipping Form State
  const [shippingData, setShippingData] = useState<ShippingData>({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    district: "",
    address: "",
    zip: "",
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ShippingData, string>>>({});

  // Shipping Methods
  const [shippingMethod, setShippingMethod] = useState<"yurtici" | "aras" | "ptt">("yurtici");

  // Payment Methods
  const [paymentMethod, setPaymentMethod] = useState<"card" | "kapida">("card");

  // Card Data Form State
  const [cardData, setCardData] = useState<CardData>({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [cardErrors, setCardErrors] = useState<Partial<Record<keyof CardData, string>>>({});

  // Loading indicator for processing submit
  const [isProcessing, setIsProcessing] = useState(false);

  // Dynamic Shipping Fees Calculation
  const isShippingFree = totalPrice >= 500;
  const getShippingFee = () => {
    if (isShippingFree && shippingMethod === "yurtici") return 0;
    switch (shippingMethod) {
      case "yurtici":
        return 79.9;
      case "aras":
        return 69.9;
      case "ptt":
        return 49.9;
      default:
        return 0;
    }
  };

  // Cash on Delivery Fee
  const getCodFee = () => {
    return paymentMethod === "kapida" ? 29.9 : 0;
  };

  // Grand Total Calculation
  const grandTotal = totalPrice + getShippingFee() + getCodFee();

  // Validate Shipping form
  const validateShippingForm = (): boolean => {
    const errors: Partial<Record<keyof ShippingData, string>> = {};
    if (!shippingData.fullName.trim()) errors.fullName = "Ad Soyad zorunludur";
    if (!shippingData.phone.trim()) errors.phone = "Telefon zorunludur";
    if (!shippingData.email.trim()) {
      errors.email = "E-posta zorunludur";
    } else if (!/\S+@\S+\.\S+/.test(shippingData.email)) {
      errors.email = "Geçersiz e-posta formatı";
    }
    if (!shippingData.city.trim()) errors.city = "Şehir zorunludur";
    if (!shippingData.district.trim()) errors.district = "İlçe zorunludur";
    if (!shippingData.address.trim()) errors.address = "Zorunlu alan";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShippingForm()) {
      setStep("payment");
    } else {
      addToast({
        message: "Lütfen zorunlu alanları doldurun.",
        type: "error",
      });
    }
  };

  // Format Card Number (adds space every 4 digits)
  const handleCardNumberChange = (value: string) => {
    const cleanValue = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const formatted = cleanValue.replace(/(\d{4})/g, "$1 ").trim();
    setCardData((prev) => ({ ...prev, number: formatted.substring(0, 19) }));
  };

  const validateCardForm = (): boolean => {
    const errors: Partial<Record<keyof CardData, string>> = {};
    if (paymentMethod === "card") {
      const cleanNum = cardData.number.replace(/\s+/g, "");
      if (cleanNum.length < 16) errors.number = "Eksik kart numarası";
      if (!cardData.name.trim()) errors.name = "Kart sahibi adı zorunludur";
      if (cardData.expiry.length < 5) errors.expiry = "Geçersiz tarih";
      if (cardData.cvv.length < 3) errors.cvv = "Eksik CVV";
    }
    setCardErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOrderSubmit = async () => {
    if (paymentMethod === "card" && !validateCardForm()) {
      addToast({
        message: "Kart bilgilerini kontrol edin.",
        type: "error",
      });
      return;
    }

    setIsProcessing(true);
    // Fake processing latency
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      const randOrderNo = Math.floor(1000 + Math.random() * 9000);
      router.push(`/siparis-tamamlandi?order=ORD-2024-${randOrderNo}`);
    }, 1800);
  };

  if (isCartEmpty && !isProcessing) {
    return (
      <div className={styles.page}>
        <div className="container" style={{ textAlign: "center", padding: "80px 24px" }}>
          <h2>Sepetiniz Boş</h2>
          <p style={{ color: "var(--text-secondary)", margin: "16px 0 24px 0" }}>
            Ödeme yapabilmek için sepetinize en az bir ürün eklemelisiniz.
          </p>
          <Link href="/" className={styles.submitBtn} style={{ maxWidth: "200px", margin: "0 auto" }}>
            Alışverişe Başla
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Stepper indicator */}
        <div className={styles.stepper}>
          {/* Step 1 */}
          <div className={styles.step}>
            <div
              className={`${styles.stepCircle} ${
                step === "shipping" ? styles.circleActive : styles.circleCompleted
              }`}
            >
              {step === "shipping" ? "1" : "✓"}
            </div>
            <span className={styles.stepText}>Teslimat</span>
          </div>

          <div className={styles.stepLine}></div>

          {/* Step 2 */}
          <div className={styles.step}>
            <div
              className={`${styles.stepCircle} ${
                step === "payment" ? styles.circleActive : styles.circlePending
              }`}
            >
              2
            </div>
            <span className={styles.stepText}>Ödeme</span>
          </div>

          <div className={styles.stepLine}></div>

          {/* Step 3 */}
          <div className={styles.step}>
            <div className={`${styles.stepCircle} ${styles.circlePending}`}>3</div>
            <span className={styles.stepText}>Onay</span>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className={styles.checkoutGrid}>
          {/* LEFT: Checkout steps form */}
          <div>
            {step === "shipping" ? (
              <form onSubmit={handleShippingSubmit} className={styles.formSection}>
                <h2 className={styles.sectionTitle}>Teslimat Bilgileri</h2>

                <div className={styles.formGrid}>
                  {/* Full Name */}
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Ad Soyad *</label>
                    <input
                      type="text"
                      className={`${styles.input} ${formErrors.fullName ? styles.inputError : ""}`}
                      value={shippingData.fullName}
                      onChange={(e) => setShippingData((p) => ({ ...p, fullName: e.target.value }))}
                    />
                    {formErrors.fullName && <span className={styles.errorText}>{formErrors.fullName}</span>}
                  </div>

                  {/* Phone */}
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Telefon *</label>
                    <input
                      type="tel"
                      placeholder="0555 555 5555"
                      className={`${styles.input} ${formErrors.phone ? styles.inputError : ""}`}
                      value={shippingData.phone}
                      onChange={(e) => setShippingData((p) => ({ ...p, phone: e.target.value }))}
                    />
                    {formErrors.phone && <span className={styles.errorText}>{formErrors.phone}</span>}
                  </div>

                  {/* Email */}
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>E-posta Adresi *</label>
                    <input
                      type="email"
                      className={`${styles.input} ${formErrors.email ? styles.inputError : ""}`}
                      value={shippingData.email}
                      onChange={(e) => setShippingData((p) => ({ ...p, email: e.target.value }))}
                    />
                    {formErrors.email && <span className={styles.errorText}>{formErrors.email}</span>}
                  </div>

                  {/* City */}
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Şehir *</label>
                    <input
                      type="text"
                      className={`${styles.input} ${formErrors.city ? styles.inputError : ""}`}
                      value={shippingData.city}
                      onChange={(e) => setShippingData((p) => ({ ...p, city: e.target.value }))}
                    />
                    {formErrors.city && <span className={styles.errorText}>{formErrors.city}</span>}
                  </div>

                  {/* District */}
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>İlçe *</label>
                    <input
                      type="text"
                      className={`${styles.input} ${formErrors.district ? styles.inputError : ""}`}
                      value={shippingData.district}
                      onChange={(e) => setShippingData((p) => ({ ...p, district: e.target.value }))}
                    />
                    {formErrors.district && <span className={styles.errorText}>{formErrors.district}</span>}
                  </div>

                  {/* Zip code */}
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Posta Kodu</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={shippingData.zip}
                      onChange={(e) => setShippingData((p) => ({ ...p, zip: e.target.value }))}
                    />
                  </div>

                  {/* Full address */}
                  <div className={`${styles.inputGroup} ${styles.fullWidthCol}`}>
                    <label className={styles.label}>Açık Adres *</label>
                    <textarea
                      rows={3}
                      className={`${styles.input} ${formErrors.address ? styles.inputError : ""}`}
                      style={{ resize: "vertical" }}
                      value={shippingData.address}
                      onChange={(e) => setShippingData((p) => ({ ...p, address: e.target.value }))}
                    ></textarea>
                    {formErrors.address && <span className={styles.errorText}>{formErrors.address}</span>}
                  </div>
                </div>

                {/* Kargo options */}
                <h3 className={styles.sectionTitle} style={{ marginTop: "12px", border: "none" }}>
                  Kargo Yöntemi
                </h3>
                <div className={styles.optionsList}>
                  {/* Yurtiçi */}
                  <div
                    className={`${styles.optionCard} ${
                      shippingMethod === "yurtici" ? styles.optionSelected : ""
                    }`}
                    onClick={() => setShippingMethod("yurtici")}
                  >
                    <div className={styles.optionLeft}>
                      <input
                        type="radio"
                        checked={shippingMethod === "yurtici"}
                        className={styles.radioInput}
                        readOnly
                      />
                      <div>
                        <span className={styles.companyName}>Yurtiçi Kargo</span>
                        <span className={styles.deliveryTime}>1-3 iş günü</span>
                      </div>
                    </div>
                    <span className={styles.priceTag}>
                      {isShippingFree ? "Ücretsiz" : "₺79,90"}
                    </span>
                  </div>

                  {/* Aras */}
                  <div
                    className={`${styles.optionCard} ${
                      shippingMethod === "aras" ? styles.optionSelected : ""
                    }`}
                    onClick={() => setShippingMethod("aras")}
                  >
                    <div className={styles.optionLeft}>
                      <input
                        type="radio"
                        checked={shippingMethod === "aras"}
                        className={styles.radioInput}
                        readOnly
                      />
                      <div>
                        <span className={styles.companyName}>Aras Kargo</span>
                        <span className={styles.deliveryTime}>2-4 iş günü</span>
                      </div>
                    </div>
                    <span className={styles.priceTag}>₺69,90</span>
                  </div>

                  {/* PTT */}
                  <div
                    className={`${styles.optionCard} ${
                      shippingMethod === "ptt" ? styles.optionSelected : ""
                    }`}
                    onClick={() => setShippingMethod("ptt")}
                  >
                    <div className={styles.optionLeft}>
                      <input
                        type="radio"
                        checked={shippingMethod === "ptt"}
                        className={styles.radioInput}
                        readOnly
                      />
                      <div>
                        <span className={styles.companyName}>PTT Kargo</span>
                        <span className={styles.deliveryTime}>3-5 iş günü</span>
                      </div>
                    </div>
                    <span className={styles.priceTag}>₺49,90</span>
                  </div>
                </div>

                <button type="submit" className={styles.submitBtn} style={{ marginTop: "24px" }}>
                  Devam Et &rarr;
                </button>
              </form>
            ) : (
              <div className={styles.formSection}>
                <h2 className={styles.sectionTitle}>Ödeme Yöntemi</h2>

                <div className={styles.optionsList}>
                  {/* Card */}
                  <div
                    className={`${styles.optionCard} ${
                      paymentMethod === "card" ? styles.optionSelected : ""
                    }`}
                    onClick={() => setPaymentMethod("card")}
                  >
                    <div className={styles.optionLeft}>
                      <input
                        type="radio"
                        checked={paymentMethod === "card"}
                        className={styles.radioInput}
                        readOnly
                      />
                      <div>
                        <span className={styles.companyName}>💳 Kredi / Banka Kartı</span>
                      </div>
                    </div>
                  </div>

                  {/* Kapıda ödeme */}
                  <div
                    className={`${styles.optionCard} ${
                      paymentMethod === "kapida" ? styles.optionSelected : ""
                    }`}
                    onClick={() => setPaymentMethod("kapida")}
                  >
                    <div className={styles.optionLeft}>
                      <input
                        type="radio"
                        checked={paymentMethod === "kapida"}
                        className={styles.radioInput}
                        readOnly
                      />
                      <div>
                        <span className={styles.companyName}>🚪 Kapıda Ödeme</span>
                        <span className={styles.deliveryTime}>+₺29,90 hizmet bedeli</span>
                      </div>
                    </div>
                    <span className={styles.priceTag}>₺29,90</span>
                  </div>
                </div>

                {/* Credit Card inputs */}
                {paymentMethod === "card" && (
                  <div className={styles.cardForm}>
                    {/* Card Number */}
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Kart Numarası *</label>
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        className={`${styles.input} ${cardErrors.number ? styles.inputError : ""}`}
                        value={cardData.number}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                      />
                      {cardErrors.number && <span className={styles.errorText}>{cardErrors.number}</span>}
                    </div>

                    {/* Holder name */}
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Kart Üzerindeki Ad Soyad *</label>
                      <input
                        type="text"
                        className={`${styles.input} ${cardErrors.name ? styles.inputError : ""}`}
                        value={cardData.name}
                        onChange={(e) => setCardData((p) => ({ ...p, name: e.target.value }))}
                      />
                      {cardErrors.name && <span className={styles.errorText}>{cardErrors.name}</span>}
                    </div>

                    {/* Expiry & Cvv */}
                    <div className={styles.formGrid}>
                      <div className={styles.inputGroup}>
                        <label className={styles.label}>Son Kullanma Tarihi *</label>
                        <input
                          type="text"
                          placeholder="AA/YY"
                          maxLength={5}
                          className={`${styles.input} ${cardErrors.expiry ? styles.inputError : ""}`}
                          value={cardData.expiry}
                          onChange={(e) => {
                            let val = e.target.value.replace(/[^0-9]/g, "");
                            if (val.length > 2) {
                              val = val.substring(0, 2) + "/" + val.substring(2, 4);
                            }
                            setCardData((p) => ({ ...p, expiry: val }));
                          }}
                        />
                        {cardErrors.expiry && <span className={styles.errorText}>{cardErrors.expiry}</span>}
                      </div>

                      <div className={styles.inputGroup}>
                        <label className={styles.label}>CVV / Güvenlik Kodu *</label>
                        <input
                          type="password"
                          placeholder="123"
                          maxLength={3}
                          className={`${styles.input} ${cardErrors.cvv ? styles.inputError : ""}`}
                          value={cardData.cvv}
                          onChange={(e) =>
                            setCardData((p) => ({ ...p, cvv: e.target.value.replace(/[^0-9]/g, "") }))
                          }
                        />
                        {cardErrors.cvv && <span className={styles.errorText}>{cardErrors.cvv}</span>}
                      </div>
                    </div>

                    <div className={styles.demoAlert}>
                      ℹ️ Bu bir demo sitedir. Gerçek ödeme alınmamaktadır.
                    </div>
                  </div>
                )}

                {/* Back button */}
                <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    style={{ padding: "12px 20px" }}
                    onClick={() => setStep("shipping")}
                  >
                    Geri Dön
                  </button>
                  <button
                    type="button"
                    className={`${styles.submitBtn} ${isProcessing ? styles.submitBtnDisabled : ""}`}
                    style={{ margin: 0 }}
                    onClick={handleOrderSubmit}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <div className={styles.spinner}></div>
                        <span>İşleniyor...</span>
                      </>
                    ) : (
                      "Siparişi Tamamla"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Order Summary panel */}
          <div className={styles.summaryCol}>
            <div className={styles.summaryCard}>
              <h3 className={styles.sectionTitle}>Sipariş Özeti</h3>

              {/* Items Summary list */}
              <div className={styles.itemList}>
                {items.map((item) => (
                  <div key={item.product.id} className={styles.summaryItem}>
                    <div className={styles.summaryItemImage}>
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="40px"
                        style={{ objectFit: "contain" }}
                      />
                    </div>
                    <div className={styles.summaryItemInfo}>
                      <h4 className={styles.summaryItemName}>{item.product.name}</h4>
                      <span className={styles.summaryItemPrice}>
                        {item.quantity} adet x ₺{item.product.price.toLocaleString("tr-TR")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Calculation Rows */}
              <div className={styles.calcRow}>
                <span>Ara Toplam</span>
                <span>₺{totalPrice.toLocaleString("tr-TR")}</span>
              </div>
              <div className={styles.calcRow}>
                <span>Kargo ({shippingMethod === "yurtici" ? "Yurtiçi" : shippingMethod === "aras" ? "Aras" : "PTT"})</span>
                <span>
                  {getShippingFee() === 0 ? "Ücretsiz" : `₺${getShippingFee().toLocaleString("tr-TR")}`}
                </span>
              </div>
              {paymentMethod === "kapida" && (
                <div className={styles.calcRow}>
                  <span>Kapıda Ödeme Farkı</span>
                  <span>₺29,90</span>
                </div>
              )}

              <div className={styles.totalRow}>
                <span>Genel Toplam</span>
                <span>₺{grandTotal.toLocaleString("tr-TR")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
