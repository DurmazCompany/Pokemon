"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdmin } from "@/context/AdminContext";
import ProductCard from "@/components/ui/ProductCard";
import { Product } from "@/types";
import styles from "./page.module.css";

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct } = useAdmin();

  // Local Form state
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [isSlugLocked, setIsSlugLocked] = useState(true);

  const [brand, setBrand] = useState<Product["brand"]>("pokemon");
  const [category, setCategory] = useState("single");
  const [categoryType, setCategoryType] = useState<Product["categoryType"]>("single");
  const [setNameField, setSetNameField] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [language, setLanguage] = useState<Product["language"]>("TR");
  const [condition, setCondition] = useState<Product["condition"]>("new");
  const [rarity, setRarity] = useState("");
  
  const [price, setPrice] = useState<number>(0);
  const [comparePrice, setComparePrice] = useState<number | undefined>(undefined);
  const [stock, setStock] = useState<number>(5);
  const [lowStockThreshold, setLowStockThreshold] = useState<number>(2);
  const [image, setImage] = useState("");

  const [isGraded, setIsGraded] = useState(false);
  const [gradeCompany, setGradeCompany] = useState("");
  const [isNewArrival, setIsNewArrival] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Format slug helper
  const formatSlug = (val: string) => {
    return val
      .toLowerCase()
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .trim();
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    if (isSlugLocked) {
      setSlug(formatSlug(val));
    }
  };

  // Validate form inputs
  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Ürün adı zorunludur";
    if (!slug.trim()) errs.slug = "Slug zorunludur";
    if (price <= 0) errs.price = "Fiyat 0'dan büyük olmalıdır";
    if (stock < 0) errs.stock = "Stok 0 veya üzeri olmalıdır";
    if (!language) errs.language = "Baskı dili zorunludur";
    if (!condition) errs.condition = "Kondisyon zorunludur";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const defaultImg = image.trim() || `https://placehold.co/400x560/1E1E23/E8C547?text=${encodeURIComponent(name)}`;

    const newProductData: Omit<Product, "id" | "createdAt"> = {
      name,
      slug,
      brand,
      categoryType,
      setName: setNameField.trim() || undefined,
      cardNumber: cardNumber.trim() || undefined,
      language,
      condition,
      rarity: rarity.trim() || undefined,
      price,
      comparePrice: comparePrice && comparePrice > 0 ? comparePrice : undefined,
      stock,
      lowStockThreshold,
      image: defaultImg,
      isGraded,
      gradeCompany: isGraded ? (gradeCompany.trim() as 'PSA' | 'PGA' | 'BGS') || "PSA" : undefined,
      gradeScore: isGraded ? "10" : undefined,
      isNewArrival,
      isFeatured: false,
      isActive: true,
      tags: categoryType === "sealed" ? ["sealed"] : [],
    };

    addProduct(newProductData);
    router.push("/admin/urunler");
  };

  // Mock product object for preview display
  const previewProduct: Product = {
    id: "preview",
    name: name || "Ürün Adı Önizleme",
    slug,
    brand,
    categoryType,
    setName: setNameField || "Set Adı",
    cardNumber: cardNumber || "001",
    language,
    condition,
    rarity: rarity || "Rare",
    price: price || 0,
    comparePrice,
    stock,
    lowStockThreshold,
    image: image.trim() || "https://placehold.co/400x560/1E1E23/E8C547?text=Görsel+Yok",
    isGraded,
    gradeCompany: isGraded ? (gradeCompany as 'PSA' | 'PGA' | 'BGS') || "PSA" : undefined,
    gradeScore: isGraded ? "10" : undefined,
    isNewArrival,
    isFeatured: false,
    isActive: true,
    tags: [],
    createdAt: new Date().toISOString().split("T")[0],
  };

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header Title */}
        <div className={styles.header}>
          <h1 className={styles.title}>
            Yeni Ürün <span className={styles.titleAccent}>Ekle</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "4px" }}>
            Kataloğa yeni bir kart, paket ya da kapalı kutu ekleyin. Canlı önizlemeyi sağ panelden takip edebilirsiniz.
          </p>
        </div>

        {/* Form grid */}
        <div className={styles.grid}>
          {/* Form col */}
          <form onSubmit={handleSubmit} className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Ürün Özellikleri</h2>

            <div className={styles.formGrid}>
              {/* Product name */}
              <div className={`${styles.inputGroup} ${styles.fullWidthCol}`}>
                <label className={styles.label}>Ürün Adı *</label>
                <input
                  type="text"
                  placeholder="Örn: Charizard ex Alt Art"
                  className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                  value={name}
                  onChange={handleNameChange}
                />
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
              </div>

              {/* Product URL Slug */}
              <div className={`${styles.inputGroup} ${styles.fullWidthCol}`}>
                <label className={styles.label}>Slug (Kalıcı Bağlantı) *</label>
                <div className={styles.slugRow}>
                  <input
                    type="text"
                    className={styles.slugInput}
                    disabled={isSlugLocked}
                    value={slug}
                    onChange={(e) => setSlug(formatSlug(e.target.value))}
                  />
                  <button
                    type="button"
                    className={styles.slugLockBtn}
                    onClick={() => setIsSlugLocked(!isSlugLocked)}
                    title={isSlugLocked ? "Kilidi Aç" : "Kilitle"}
                  >
                    {isSlugLocked ? "🔒" : "🔓"}
                  </button>
                </div>
                {errors.slug && <span className={styles.errorText}>{errors.slug}</span>}
              </div>

              {/* Brand select */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Marka *</label>
                <select
                  className={styles.input}
                  value={brand}
                  onChange={(e) => setBrand(e.target.value as Product["brand"])}
                >
                  <option value="pokemon">Pokémon</option>
                  <option value="one-piece">One Piece</option>
                  <option value="yugioh">Yu-Gi-Oh!</option>
                  <option value="magic">Magic</option>
                  <option value="sports">Spor Kartları</option>
                </select>
              </div>

              {/* Category type select */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Kategori Tipi *</label>
                <select
                  className={styles.input}
                  value={categoryType}
                  onChange={(e) => {
                    const val = e.target.value as Product["categoryType"];
                    setCategoryType(val);
                    setCategory(val === "sealed" ? "booster-pack" : "single");
                  }}
                >
                  <option value="single">Tekil Kart (Single)</option>
                  <option value="sealed">Paketli Ürün (Sealed)</option>
                </select>
              </div>

              {/* Set name input */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Set Adı</label>
                <input
                  type="text"
                  placeholder="Örn: Obsidian Flames"
                  className={styles.input}
                  value={setNameField}
                  onChange={(e) => setSetNameField(e.target.value)}
                />
              </div>

              {/* Card number */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Kart No / Kodu</label>
                <input
                  type="text"
                  placeholder="Örn: 223/197"
                  className={styles.input}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
              </div>

              {/* Language flag select */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Dil *</label>
                <select
                  className={styles.input}
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Product["language"])}
                >
                  <option value="TR">Türkçe</option>
                  <option value="EN">İngilizce</option>
                  <option value="JP">Japonca</option>
                  <option value="CN">Çince</option>
                  <option value="KR">Korece</option>
                </select>
              </div>

              {/* Condition quality select */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Kondisyon *</label>
                <select
                  className={styles.input}
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as Product["condition"])}
                >
                  <option value="new">Sıfır (Sealed/Yeni)</option>
                  <option value="nm">Near Mint (NM)</option>
                  <option value="lp">Light Played (LP)</option>
                  <option value="mp">Moderately Played (MP)</option>
                  <option value="hp">Heavily Played (HP)</option>
                </select>
              </div>

              {/* Rarity */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Nadirlik</label>
                <input
                  type="text"
                  placeholder="Örn: Secret Rare"
                  className={styles.input}
                  value={rarity}
                  onChange={(e) => setRarity(e.target.value)}
                />
              </div>

              {/* Image URL link */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Görsel Bağlantısı (URL)</label>
                <input
                  type="text"
                  placeholder="Örn: https://images.pokemontcg.io/..."
                  className={styles.input}
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
              </div>

              {/* Price input */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Satış Fiyatı (₺) *</label>
                <input
                  type="number"
                  placeholder="0"
                  className={`${styles.input} ${errors.price ? styles.inputError : ""}`}
                  value={price || ""}
                  onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                />
                {errors.price && <span className={styles.errorText}>{errors.price}</span>}
              </div>

              {/* Compare discount price */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>İndirimsiz Fiyatı (₺)</label>
                <input
                  type="number"
                  placeholder="Karşılaştırma fiyatı"
                  className={styles.input}
                  value={comparePrice || ""}
                  onChange={(e) => setComparePrice(parseFloat(e.target.value) || undefined)}
                />
              </div>

              {/* Stock quantity */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Stok Adedi *</label>
                <input
                  type="number"
                  className={`${styles.input} ${errors.stock ? styles.inputError : ""}`}
                  value={stock}
                  onChange={(e) => setStock(parseInt(e.target.value, 10) || 0)}
                />
                {errors.stock && <span className={styles.errorText}>{errors.stock}</span>}
              </div>

              {/* Low stock threshold limits */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Kritik Stok Uyarısı Limiti</label>
                <input
                  type="number"
                  className={styles.input}
                  value={lowStockThreshold}
                  onChange={(e) => setLowStockThreshold(parseInt(e.target.value, 10) || 2)}
                />
              </div>

              {/* Graded checkbox */}
              <div className={`${styles.inputGroup} ${styles.fullWidthCol}`} style={{ flexDirection: "row", gap: "10px", marginTop: "10px" }}>
                <input
                  type="checkbox"
                  id="isGraded"
                  checked={isGraded}
                  onChange={(e) => setIsGraded(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "var(--accent-gold)" }}
                />
                <label htmlFor="isGraded" className={styles.label} style={{ cursor: "pointer", fontSize: "13px" }}>
                  Derecelendirilmiş Kart (Graded Card)
                </label>
              </div>

              {/* Grading company details */}
              {isGraded && (
                <div className={`${styles.inputGroup} ${styles.fullWidthCol}`}>
                  <label className={styles.label}>Derecelendirme Şirketi ve Notu</label>
                  <input
                    type="text"
                    placeholder="Örn: PSA 10"
                    className={styles.input}
                    value={gradeCompany}
                    onChange={(e) => setGradeCompany(e.target.value)}
                  />
                </div>
              )}

              {/* New arrival checkbox */}
              <div className={`${styles.inputGroup} ${styles.fullWidthCol}`} style={{ flexDirection: "row", gap: "10px" }}>
                <input
                  type="checkbox"
                  id="isNewArrival"
                  checked={isNewArrival}
                  onChange={(e) => setIsNewArrival(e.target.checked)}
                  style={{ width: "16px", height: "16px", accentColor: "var(--accent-gold)" }}
                />
                <label htmlFor="isNewArrival" className={styles.label} style={{ cursor: "pointer", fontSize: "13px" }}>
                  Yeni Ürün Olarak İşaretle (New Arrival)
                </label>
              </div>
            </div>

            {/* Action buttons footer */}
            <div className={styles.actionsRow}>
              <Link href="/admin/urunler" className={styles.btnSecondary} style={{ flex: 1 }}>
                İptal Et
              </Link>
              <button type="submit" className={styles.btnPrimary} style={{ flex: 2 }}>
                Ürünü Kaydet
              </button>
            </div>
          </form>

          {/* Preview col */}
          <div className={styles.previewCol}>
            <h3 className={styles.previewTitle}>Canlı Ön İzleme</h3>
            <div className={styles.previewCardWrapper}>
              <ProductCard product={previewProduct} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
