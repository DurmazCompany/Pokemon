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
    languages: [],
    conditions: [],
    rarities: [],
    features: [],
    minPrice: "",
    maxPrice: "",
  });

  const [sortBy, setSortBy] = useState<string>("recommended");
  const [isGridView, setIsGridView] = useState<boolean>(true); // Demo visual toggle

  const clearFilters = () => {
    setFilters({
      languages: [],
      conditions: [],
      rarities: [],
      features: [],
      minPrice: "",
      maxPrice: "",
    });
  };

  // Filter and Sort Logic
  const processedProducts = useMemo(() => {
    let result = [...initialProducts];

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

    // Features Filter
    if (filters.features.length > 0) {
      result = result.filter((p) => {
        return filters.features.every((f) => {
          if (f === "new-arrival") return p.isNewArrival;
          if (f === "graded") return p.isGraded;
          if (f === "discount") return p.comparePrice !== undefined;
          return true;
        });
      });
    }

    // Price Filter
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
    }

    return result;
  }, [initialProducts, filters, sortBy]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/" className={styles.breadcrumbLink}>
            Anasayfa
          </Link>
          <span className={styles.breadcrumbSeparator}>&gt;</span>
          <span>{categoryName}</span>
        </div>

        {/* Page Title */}
        <div className={styles.titleSection}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>
              <span style={{ marginRight: "4px" }}>{categoryIcon}</span> {categoryName}
            </h1>
            <span className={styles.count}>
              {processedProducts.length} ürün bulundu
            </span>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className={styles.layout}>
          {/* Sidebar */}
          <FilterSidebar
            currentFilters={filters}
            onFilterChange={setFilters}
            onClearFilters={clearFilters}
          />

          {/* Right Main Grid */}
          <div className={styles.mainContent}>
            {/* Toolbar */}
            <div className={styles.toolbar}>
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
                  <option value="newest">Yeni Gelenler</option>
                </select>
              </div>

              {/* View Grid/List togglers */}
              <div className={styles.viewToggle}>
                <button
                  type="button"
                  onClick={() => setIsGridView(true)}
                  className={`${styles.toggleBtn} ${isGridView ? styles.toggleBtnActive : ""}`}
                  title="Grid Görünümü"
                >
                  田
                </button>
                <button
                  type="button"
                  onClick={() => setIsGridView(false)}
                  className={`${styles.toggleBtn} ${!isGridView ? styles.toggleBtnActive : ""}`}
                  title="Liste Görünümü"
                >
                  ☰
                </button>
              </div>
            </div>

            {/* Catalog Grid */}
            {processedProducts.length === 0 ? (
              <div className={styles.noProducts}>
                <span style={{ fontSize: "40px", display: "block", marginBottom: "12px" }}>🔍</span>
                Seçilen filtrelere uygun kart bulunamadı. Lütfen filtreleri temizleyin.
              </div>
            ) : (
              <div className={styles.grid}>
                {processedProducts.map((product) => (
                  <Link
                    href={`/urun/${product.slug}`}
                    key={product.id}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <ProductCard product={product} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
