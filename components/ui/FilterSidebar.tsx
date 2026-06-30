"use client";

import { useState, useEffect } from "react";
import styles from "./FilterSidebar.module.css";

export interface FilterState {
  languages: string[];
  conditions: string[];
  rarities: string[];
  features: string[]; // 'new' | 'graded' | 'sale'
  minPrice: string;
  maxPrice: string;
}

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
  currentFilters: FilterState;
}

export default function FilterSidebar({
  onFilterChange,
  onClearFilters,
  currentFilters,
}: FilterSidebarProps) {
  // Local price buffers so we don't filter instantly while typing
  const [minPriceInput, setMinPriceInput] = useState(currentFilters.minPrice);
  const [maxPriceInput, setMaxPriceInput] = useState(currentFilters.maxPrice);

  // Keep local price input state in sync with external resets
  useEffect(() => {
    setMinPriceInput(currentFilters.minPrice);
    setMaxPriceInput(currentFilters.maxPrice);
  }, [currentFilters.minPrice, currentFilters.maxPrice]);

  // Checkbox toggle helpers
  const handleCheckboxChange = (
    key: "languages" | "conditions" | "rarities" | "features",
    value: string
  ) => {
    const list = currentFilters[key];
    const isChecked = list.includes(value);
    const updatedList = isChecked
      ? list.filter((item) => item !== value)
      : [...list, value];

    onFilterChange({
      ...currentFilters,
      [key]: updatedList,
    });
  };

  const handlePriceApply = () => {
    onFilterChange({
      ...currentFilters,
      minPrice: minPriceInput,
      maxPrice: maxPriceInput,
    });
  };

  const handleClear = () => {
    setMinPriceInput("");
    setMaxPriceInput("");
    onClearFilters();
  };

  return (
    <aside className={styles.sidebar}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.title}>Filtreler</span>
        <button className={styles.clearBtn} onClick={handleClear}>
          Temizle
        </button>
      </div>

      {/* Bölüm 1 - Dil */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Dil</h4>
        <div className={styles.list}>
          {[
            { label: "🇹🇷 Türkçe", value: "TR" },
            { label: "🇬🇧 İngilizce", value: "EN" },
            { label: "🇯🇵 Japonca", value: "JP" },
            { label: "🇨🇳 Çince", value: "CN" },
            { label: "🇰🇷 Korece", value: "KR" },
          ].map((item) => (
            <label key={item.value} className={styles.label}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={currentFilters.languages.includes(item.value)}
                onChange={() => handleCheckboxChange("languages", item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      {/* Bölüm 2 - Durum */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Durum (Condition)</h4>
        <div className={styles.list}>
          {[
            { label: "Sıfır", value: "new" },
            { label: "NM (Near Mint)", value: "nm" },
            { label: "LP (Lightly Played)", value: "lp" },
            { label: "MP (Moderately Played)", value: "mp" },
            { label: "HP (Heavily Played)", value: "hp" },
          ].map((item) => (
            <label key={item.value} className={styles.label}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={currentFilters.conditions.includes(item.value)}
                onChange={() => handleCheckboxChange("conditions", item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      {/* Bölüm 3 - Fiyat Aralığı */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Fiyat Aralığı</h4>
        <div className={styles.priceInputs}>
          <input
            type="number"
            placeholder="Min ₺"
            value={minPriceInput}
            onChange={(e) => setMinPriceInput(e.target.value)}
            className={styles.priceInput}
          />
          <span className={styles.priceSeparator}>-</span>
          <input
            type="number"
            placeholder="Max ₺"
            value={maxPriceInput}
            onChange={(e) => setMaxPriceInput(e.target.value)}
            className={styles.priceInput}
          />
        </div>
        <button className={styles.applyBtn} onClick={handlePriceApply}>
          Uygula
        </button>
      </div>

      {/* Bölüm 4 - Nadirlik */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Nadirlik (Rarity)</h4>
        <div className={styles.list}>
          {[
            { label: "Common", value: "common" },
            { label: "Uncommon", value: "uncommon" },
            { label: "Rare", value: "rare" },
            { label: "Ultra Rare", value: "ultra-rare" },
            { label: "Secret Rare", value: "secret-rare" },
            { label: "Promo", value: "promo" },
          ].map((item) => (
            <label key={item.value} className={styles.label}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={currentFilters.rarities.includes(item.value)}
                onChange={() => handleCheckboxChange("rarities", item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      {/* Bölüm 5 - Özellik */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Özellik</h4>
        <div className={styles.list}>
          {[
            { label: "✨ Yeni Gelenler", value: "new-arrival" },
            { label: "🏷️ Graded Kartlar", value: "graded" },
            { label: "💸 İndirimli Ürünler", value: "discount" },
          ].map((item) => (
            <label key={item.value} className={styles.label}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={currentFilters.features.includes(item.value)}
                onChange={() => handleCheckboxChange("features", item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
