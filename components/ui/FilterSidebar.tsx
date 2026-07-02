"use client";

import { useState, useEffect } from "react";
import styles from "./FilterSidebar.module.css";

export interface FilterState {
  search: string;
  categoryType: string[];
  stockStatus: "all" | "in-stock" | "out-of-stock";
  brands: string[];
  languages: string[];
  conditions: string[];
  rarities: string[];
  sets: string[];
  minPrice: string;
  maxPrice: string;
}

interface FilterSidebarProps {
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
  currentFilters: FilterState;
  counts: {
    stock: { inStock: number; outOfStock: number };
    brands: Record<string, number>;
    languages: Record<string, number>;
    rarities: Record<string, number>;
    sets: Record<string, number>;
    categoryTypes: Record<string, number>;
  };
}

export default function FilterSidebar({
  onFilterChange,
  onClearFilters,
  currentFilters,
  counts,
}: FilterSidebarProps) {
  // Accordion Sections State
  const [openSections, setOpenSections] = useState({
    subcats: true,
    stock: true,
    brands: true,
    languages: true,
    rarities: true,
    sets: true,
    price: true,
  });

  // Local state for search & prices so we don't query instantly while typing
  const [searchInput, setSearchInput] = useState(currentFilters.search);
  const [minPriceInput, setMinPriceInput] = useState(currentFilters.minPrice);
  const [maxPriceInput, setMaxPriceInput] = useState(currentFilters.maxPrice);

  // Show-more toggles for sets and rarities
  const [showAllSets, setShowAllSets] = useState(false);
  const [showAllRarities, setShowAllRarities] = useState(false);

  useEffect(() => {
    setSearchInput(currentFilters.search);
  }, [currentFilters.search]);

  useEffect(() => {
    setMinPriceInput(currentFilters.minPrice);
    setMaxPriceInput(currentFilters.maxPrice);
  }, [currentFilters.minPrice, currentFilters.maxPrice]);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    onFilterChange({
      ...currentFilters,
      search: val,
    });
  };

  const handleCheckboxChange = (
    key: "categoryType" | "brands" | "languages" | "conditions" | "rarities" | "sets",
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

  const handleStockStatusChange = (status: FilterState["stockStatus"]) => {
    onFilterChange({
      ...currentFilters,
      stockStatus: status,
    });
  };

  const handlePriceApply = () => {
    onFilterChange({
      ...currentFilters,
      minPrice: minPriceInput,
      maxPrice: maxPriceInput,
    });
  };

  const handleClearAll = () => {
    setSearchInput("");
    setMinPriceInput("");
    setMaxPriceInput("");
    onClearFilters();
  };

  // Alt Kategoriler list mapping
  const categoryTypes = [
    { label: "Single Kart", value: "single" },
    { label: "Booster Pack", value: "booster-pack" },
    { label: "ETB (Elite Trainer Box)", value: "etb" },
    { label: "Sealed (Kutu/Set)", value: "sealed" },
    { label: "Graded (Slab)", value: "graded" },
    { label: "Bundle (Paket)", value: "bundle" },
  ];

  // Brand mapping
  const brandList = [
    { label: "Pokémon", value: "pokemon" },
    { label: "One Piece", value: "one-piece" },
    { label: "Yu-Gi-Oh!", value: "yugioh" },
    { label: "Magic The Gathering", value: "magic" },
    { label: "Spor Kartları", value: "sports" },
  ];

  // Languages list mapping
  const languagesList = [
    { label: "İngilizce", value: "EN" },
    { label: "Japonca", value: "JP" },
    { label: "Türkçe", value: "TR" },
    { label: "Çince", value: "CN" },
  ];

  // Rarities list mapping
  const raritiesList = [
    { label: "Common", value: "common" },
    { label: "Uncommon", value: "uncommon" },
    { label: "Rare", value: "rare" },
    { label: "Ultra Rare", value: "ultra-rare" },
    { label: "Secret Rare", value: "secret-rare" },
    { label: "Reverse Holo", value: "reverse-holo" },
    { label: "Holo Rare", value: "holo-rare" },
    { label: "Promo", value: "promo" },
  ];

  // Sets mock lists
  const setsList = [
    { label: "Scarlet & Violet", value: "Scarlet & Violet" },
    { label: "Obsidian Flames", value: "Obsidian Flames" },
    { label: "Twilight Masquerade", value: "Twilight Masquerade" },
    { label: "Chaos Rising", value: "Chaos Rising" },
    { label: "Lost Origin", value: "Lost Origin" },
    { label: "Crown Zenith", value: "Crown Zenith" },
    { label: "Silver Tempest", value: "Silver Tempest" },
    { label: "Brilliant Stars", value: "Brilliant Stars" },
  ];

  const visibleRarities = showAllRarities ? raritiesList : raritiesList.slice(0, 5);
  const visibleSets = showAllSets ? setsList : setsList.slice(0, 6);

  return (
    <aside className={styles.sidebar}>
      {/* Search inside sidebar */}
      <div className={styles.searchContainer}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Ne aramıştınız?"
          value={searchInput}
          onChange={(e) => handleSearchChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Accordion 1 — Alt Kategoriler */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection("subcats")}
        >
          <span>Alt Kategoriler</span>
          <span className={`${styles.arrowIcon} ${openSections.subcats ? styles.arrowIconOpen : ""}`}>▼</span>
        </button>
        <div className={`${styles.sectionContent} ${!openSections.subcats ? styles.sectionContentHidden : ""}`}>
          {categoryTypes.map((item) => {
            const count = counts.categoryTypes[item.value] || 0;
            const isSelected = currentFilters.categoryType.includes(item.value);
            return (
              <button
                key={item.value}
                type="button"
                className={`${styles.subcatLink} ${isSelected ? styles.subcatLinkActive : ""}`}
                onClick={() => handleCheckboxChange("categoryType", item.value)}
              >
                <span>{item.label}</span>
                <span className={styles.subcatCount}>({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion 2 — Stok Durumu */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection("stock")}
        >
          <span>Stok Durumu</span>
          <span className={`${styles.arrowIcon} ${openSections.stock ? styles.arrowIconOpen : ""}`}>▼</span>
        </button>
        <div className={`${styles.sectionContent} ${!openSections.stock ? styles.sectionContentHidden : ""}`}>
          <label className={styles.radioLabel} onClick={() => handleStockStatusChange("all")}>
            <div className={`${styles.customRadio} ${currentFilters.stockStatus === "all" ? styles.customRadioChecked : ""}`}>
              {currentFilters.stockStatus === "all" && <div className={styles.customRadioInner} />}
            </div>
            <span>Tümü ({counts.stock.inStock + counts.stock.outOfStock})</span>
          </label>
          <label className={styles.radioLabel} onClick={() => handleStockStatusChange("in-stock")}>
            <div className={`${styles.customRadio} ${currentFilters.stockStatus === "in-stock" ? styles.customRadioChecked : ""}`}>
              {currentFilters.stockStatus === "in-stock" && <div className={styles.customRadioInner} />}
            </div>
            <span>Stokta ({counts.stock.inStock})</span>
          </label>
          <label className={styles.radioLabel} onClick={() => handleStockStatusChange("out-of-stock")}>
            <div className={`${styles.customRadio} ${currentFilters.stockStatus === "out-of-stock" ? styles.customRadioChecked : ""}`}>
              {currentFilters.stockStatus === "out-of-stock" && <div className={styles.customRadioInner} />}
            </div>
            <span>Stokta Yok ({counts.stock.outOfStock})</span>
          </label>
        </div>
      </div>

      {/* Accordion 3 — Marka */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection("brands")}
        >
          <span>Marka</span>
          <span className={`${styles.arrowIcon} ${openSections.brands ? styles.arrowIconOpen : ""}`}>▼</span>
        </button>
        <div className={`${styles.sectionContent} ${!openSections.brands ? styles.sectionContentHidden : ""}`}>
          {brandList.map((item) => {
            const count = counts.brands[item.value] || 0;
            const isChecked = currentFilters.brands.includes(item.value);
            return (
              <label key={item.value} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  style={{ display: "none" }}
                  checked={isChecked}
                  onChange={() => handleCheckboxChange("brands", item.value)}
                />
                <div className={`${styles.customCheckbox} ${isChecked ? styles.customCheckboxChecked : ""}`} />
                <span>{item.label}</span>
                <span className={styles.checkboxCount}>({count})</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Accordion 4 — Dil */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection("languages")}
        >
          <span>Dil</span>
          <span className={`${styles.arrowIcon} ${openSections.languages ? styles.arrowIconOpen : ""}`}>▼</span>
        </button>
        <div className={`${styles.sectionContent} ${!openSections.languages ? styles.sectionContentHidden : ""}`}>
          {languagesList.map((item) => {
            const count = counts.languages[item.value] || 0;
            const isChecked = currentFilters.languages.includes(item.value);
            return (
              <label key={item.value} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  style={{ display: "none" }}
                  checked={isChecked}
                  onChange={() => handleCheckboxChange("languages", item.value)}
                />
                <div className={`${styles.customCheckbox} ${isChecked ? styles.customCheckboxChecked : ""}`} />
                <span>{item.label}</span>
                <span className={styles.checkboxCount}>({count})</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Accordion 5 — Nadirlik */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection("rarities")}
        >
          <span>Nadirlik</span>
          <span className={`${styles.arrowIcon} ${openSections.rarities ? styles.arrowIconOpen : ""}`}>▼</span>
        </button>
        <div className={`${styles.sectionContent} ${!openSections.rarities ? styles.sectionContentHidden : ""}`}>
          {visibleRarities.map((item) => {
            const count = counts.rarities[item.value] || 0;
            const isChecked = currentFilters.rarities.includes(item.value);
            return (
              <label key={item.value} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  style={{ display: "none" }}
                  checked={isChecked}
                  onChange={() => handleCheckboxChange("rarities", item.value)}
                />
                <div className={`${styles.customCheckbox} ${isChecked ? styles.customCheckboxChecked : ""}`} />
                <span>{item.label}</span>
                <span className={styles.checkboxCount}>({count})</span>
              </label>
            );
          })}
          {raritiesList.length > 5 && (
            <button
              type="button"
              className={styles.moreToggleBtn}
              onClick={() => setShowAllRarities(!showAllRarities)}
            >
              {showAllRarities ? "Daha az göster" : "Daha fazla göster"}
            </button>
          )}
        </div>
      </div>

      {/* Accordion 6 — Set */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection("sets")}
        >
          <span>Set</span>
          <span className={`${styles.arrowIcon} ${openSections.sets ? styles.arrowIconOpen : ""}`}>▼</span>
        </button>
        <div className={`${styles.sectionContent} ${!openSections.sets ? styles.sectionContentHidden : ""}`}>
          {visibleSets.map((item) => {
            const count = counts.sets[item.value] || 0;
            const isChecked = currentFilters.sets.includes(item.value);
            return (
              <label key={item.value} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  style={{ display: "none" }}
                  checked={isChecked}
                  onChange={() => handleCheckboxChange("sets", item.value)}
                />
                <div className={`${styles.customCheckbox} ${isChecked ? styles.customCheckboxChecked : ""}`} />
                <span>{item.label}</span>
                <span className={styles.checkboxCount}>({count})</span>
              </label>
            );
          })}
          {setsList.length > 6 && (
            <button
              type="button"
              className={styles.moreToggleBtn}
              onClick={() => setShowAllSets(!showAllSets)}
            >
              {showAllSets ? "Daha az göster" : "Daha fazla &rarr;"}
            </button>
          )}
        </div>
      </div>

      {/* Accordion 7 — Fiyat Aralığı */}
      <div className={styles.section}>
        <button
          type="button"
          className={styles.sectionHeader}
          onClick={() => toggleSection("price")}
        >
          <span>Fiyat Aralığı</span>
          <span className={`${styles.arrowIcon} ${openSections.price ? styles.arrowIconOpen : ""}`}>▼</span>
        </button>
        <div className={`${styles.sectionContent} ${!openSections.price ? styles.sectionContentHidden : ""}`}>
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
          <button type="button" className={styles.applyBtn} onClick={handlePriceApply}>
            Uygula
          </button>
        </div>
      </div>

      {/* Bottom Clear All Wrapper */}
      <button type="button" className={styles.clearFiltersBtn} onClick={handleClearAll}>
        Filtreleri Temizle
      </button>
    </aside>
  );
}
