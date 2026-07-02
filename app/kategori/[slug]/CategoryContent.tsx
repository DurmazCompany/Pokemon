"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import FilterSidebar, { FilterState } from "../../../components/ui/FilterSidebar";
import ProductCard from "../../../components/ui/ProductCard";
import { Product } from "../../../types";
import styles from "./CategoryContent.module.css";

interface CategoryContentProps {
  categorySlug: string;
  categoryName: string;
  categoryIcon: string;
  initialProducts: Product[];
}

export default function CategoryContent({
  categorySlug,
  categoryName,
  categoryIcon,
  initialProducts,
}: CategoryContentProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    categoryType: [],
    stockStatus: "all",
    brands: [],
    languages: [],
    conditions: [],
    rarities: [],
    sets: [],
    minPrice: "",
    maxPrice: "",
  });

  const [sortBy, setSortBy] = useState<string>("recommended");
  const [isGridView, setIsGridView] = useState<boolean>(true); // Layout view toggle

  const clearFilters = () => {
    setFilters({
      search: "",
      categoryType: [],
      stockStatus: "all",
      brands: [],
      languages: [],
      conditions: [],
      rarities: [],
      sets: [],
      minPrice: "",
      maxPrice: "",
    });
  };

  // Dynamic counts calculations based on all initial products in this category
  const counts = useMemo(() => {
    const stock = { inStock: 0, outOfStock: 0 };
    const brands: Record<string, number> = {};
    const languages: Record<string, number> = {};
    const rarities: Record<string, number> = {};
    const sets: Record<string, number> = {};
    const categoryTypes: Record<string, number> = {};

    initialProducts.forEach((p) => {
      // Stock
      if (p.stock > 0) stock.inStock++;
      else stock.outOfStock++;

      // Brands
      brands[p.brand] = (brands[p.brand] || 0) + 1;

      // Languages
      languages[p.language] = (languages[p.language] || 0) + 1;

      // Rarities
      if (p.rarity) rarities[p.rarity] = (rarities[p.rarity] || 0) + 1;

      // Sets
      if (p.setName) {
        sets[p.setName] = (sets[p.setName] || 0) + 1;
      }

      // Category Types
      categoryTypes[p.categoryType] = (categoryTypes[p.categoryType] || 0) + 1;
    });

    return { stock, brands, languages, rarities, sets, categoryTypes };
  }, [initialProducts]);

  // Filter and Sort Processing
  const processedProducts = useMemo(() => {
    let result = [...initialProducts];

    // Sidebar search input
    if (filters.search.trim() !== "") {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.setName && p.setName.toLowerCase().includes(q)) ||
          (p.rarity && p.rarity.toLowerCase().includes(q))
      );
    }

    // Category Type Filter
    if (filters.categoryType.length > 0) {
      result = result.filter((p) => filters.categoryType.includes(p.categoryType));
    }

    // Stock Status Filter
    if (filters.stockStatus === "in-stock") {
      result = result.filter((p) => p.stock > 0);
    } else if (filters.stockStatus === "out-of-stock") {
      result = result.filter((p) => p.stock === 0);
    }

    // Brand Filter
    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
    }

    // Language Filter
    if (filters.languages.length > 0) {
      result = result.filter((p) => filters.languages.includes(p.language));
    }

    // Condition Filter
    if (filters.conditions.length > 0) {
      result = result.filter((p) => filters.conditions.includes(p.condition));
    }

    // Rarity Filter
    if (filters.rarities.length > 0) {
      result = result.filter((p) => p.rarity && filters.rarities.includes(p.rarity));
    }

    // Sets Filter
    if (filters.sets.length > 0) {
      result = result.filter((p) => p.setName !== undefined && filters.sets.includes(p.setName));
    }

    // Price range filters
    if (filters.minPrice !== "") {
      const min = parseFloat(filters.minPrice);
      if (!isNaN(min)) {
        result = result.filter((p) => p.price >= min);
      }
    }
    if (filters.maxPrice !== "") {
      const max = parseFloat(filters.maxPrice);
      if (!isNaN(max)) {
        result = result.filter((p) => p.price <= max);
      }
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else if (sortBy === "a-z") {
      result.sort((a, b) => a.name.localeCompare(b.name, "tr"));
    } else if (sortBy === "z-a") {
      result.sort((a, b) => b.name.localeCompare(a.name, "tr"));
    }

    return result;
  }, [initialProducts, filters, sortBy]);

  // Generate active chips list
  const activeChips = useMemo(() => {
    const chips: { key: keyof FilterState; value: string; label: string }[] = [];

    filters.categoryType.forEach((val) => {
      chips.push({ key: "categoryType", value: val, label: val.toUpperCase() });
    });

    if (filters.stockStatus !== "all") {
      chips.push({
        key: "stockStatus",
        value: filters.stockStatus,
        label: filters.stockStatus === "in-stock" ? "Stokta" : "Stokta Yok",
      });
    }

    filters.brands.forEach((val) => {
      chips.push({ key: "brands", value: val, label: val.toUpperCase() });
    });

    filters.languages.forEach((val) => {
      chips.push({ key: "languages", value: val, label: val });
    });

    filters.conditions.forEach((val) => {
      chips.push({ key: "conditions", value: val, label: val.toUpperCase() });
    });

    filters.rarities.forEach((val) => {
      chips.push({ key: "rarities", value: val, label: val.toUpperCase() });
    });

    filters.sets.forEach((val) => {
      chips.push({ key: "sets", value: val, label: val });
    });

    if (filters.minPrice !== "") {
      chips.push({ key: "minPrice", value: "", label: `Min: ₺${filters.minPrice}` });
    }
    if (filters.maxPrice !== "") {
      chips.push({ key: "maxPrice", value: "", label: `Max: ₺${filters.maxPrice}` });
    }

    return chips;
  }, [filters]);

  const removeChip = (key: keyof FilterState, value: string) => {
    if (key === "stockStatus") {
      setFilters({ ...filters, stockStatus: "all" });
    } else if (key === "minPrice" || key === "maxPrice") {
      setFilters({ ...filters, [key]: "" });
    } else {
      const list = filters[key] as string[];
      setFilters({
        ...filters,
        [key]: list.filter((item) => item !== value),
      });
    }
  };

  return (
    <div className={styles.page}>
      {/* Sayfa Başlığı Section */}
      <section className={styles.headerSection}>
        <div className={styles.headerContainer}>
          <div className={styles.titleCol}>
            <div className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>
                Anasayfa
              </Link>
              <span className={styles.breadcrumbSeparator}>/</span>
              <span>{categoryName}</span>
            </div>
            <h1 className={styles.title}>
              <span>{categoryIcon}</span> {categoryName} Kartları
            </h1>
          </div>
          <span className={styles.count}>
            {processedProducts.length} ürün bulundu
          </span>
        </div>
      </section>

      {/* Main Grid Layout */}
      <div className={styles.layout}>
        {/* Sidebar Accordion */}
        <FilterSidebar
          currentFilters={filters}
          onFilterChange={setFilters}
          onClearFilters={clearFilters}
          counts={counts}
        />

        {/* Right Main Grid Area */}
        <div className={styles.mainContent}>
          {/* Toolbar */}
          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <span>{processedProducts.length} ürün</span>
            </div>

            <div className={styles.toolbarRight}>
              {/* Sıralama Select */}
              <div className={styles.sortWrapper}>
                <span className={styles.sortLabel}>Sıralama:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={styles.select}
                >
                  <option value="recommended">Önerilen</option>
                  <option value="price-asc">Fiyat: Artan</option>
                  <option value="price-desc">Fiyat: Azalan</option>
                  <option value="newest">Son Eklenenler</option>
                  <option value="a-z">A - Z</option>
                  <option value="z-a">Z - A</option>
                </select>
              </div>

              {/* Grid / List Toggler */}
              <div className={styles.viewToggle}>
                <button
                  type="button"
                  onClick={() => setIsGridView(true)}
                  className={`${styles.toggleBtn} ${isGridView ? styles.toggleBtnActive : ""}`}
                  title="Grid Görünümü"
                >
                  ▦
                </button>
                <button
                  type="button"
                  onClick={() => setIsGridView(false)}
                  className={`${styles.toggleBtn} ${!isGridView ? styles.toggleBtnActive : ""}`}
                  title="Liste Görünümü"
                >
                  ≡
                </button>
              </div>
            </div>
          </div>

          {/* Active Chips container */}
          {activeChips.length > 0 && (
            <div className={styles.activeChips}>
              {activeChips.map((chip, idx) => (
                <div
                  key={idx}
                  className={styles.chip}
                  onClick={() => removeChip(chip.key, chip.value)}
                >
                  <span>{chip.label}</span>
                  <span className={styles.chipClose}>×</span>
                </div>
              ))}
            </div>
          )}

          {/* Catalog grid */}
          {processedProducts.length === 0 ? (
            <div className={styles.noProducts}>
              <span style={{ fontSize: "40px" }}>🔍</span>
              <h3>Sonuç bulunamadı</h3>
              <p>Seçilen filtrelere uygun kart bulunamadı. Lütfen filtrelerinizi düzenleyin veya temizleyin.</p>
              <button
                type="button"
                className={styles.changeFilterBtn}
                onClick={clearFilters}
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {processedProducts.map((product) => (
                <ProductCard key={product.id} product={product} size="normal" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
