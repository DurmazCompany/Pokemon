"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAdmin } from "@/context/AdminContext";
import styles from "./page.module.css";

export default function AdminProductsPage() {
  const { products, toggleProductActive, deleteProduct, updateProduct } = useAdmin();

  // Search & Filter & Sort States
  const [searchQuery, setSearchQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Bulk Selection States
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Filtered and Sorted products calculation
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.setName && p.setName.toLowerCase().includes(q)) ||
          (p.cardNumber && p.cardNumber.toLowerCase().includes(q))
      );
    }

    // Brand filter
    if (brandFilter !== "all") {
      result = result.filter((p) => p.brand === brandFilter);
    }

    // Status filter
    if (statusFilter !== "all") {
      if (statusFilter === "active") {
        result = result.filter((p) => p.isActive);
      } else if (statusFilter === "passive") {
        result = result.filter((p) => !p.isActive);
      } else if (statusFilter === "low-stock") {
        result = result.filter((p) => p.stock <= p.lowStockThreshold && p.stock > 0);
      } else if (statusFilter === "out-of-stock") {
        result = result.filter((p) => p.stock === 0);
      }
    }

    // Sort order
    if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "stock-asc") {
      result.sort((a, b) => a.stock - b.stock);
    } else if (sortBy === "stock-desc") {
      result.sort((a, b) => b.stock - a.stock);
    }

    return result;
  }, [products, searchQuery, brandFilter, statusFilter, sortBy]);

  // Bulk selection handlers
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const ids = filteredProducts.map((p) => p.id);
      setSelectedIds(ids);
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectIndividual = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  // Bulk operations actions
  const handleBulkActive = (active: boolean) => {
    selectedIds.forEach((id) => {
      updateProduct(id, { isActive: active });
    });
    setSelectedIds([]);
  };

  const handleBulkDelete = () => {
    if (confirm(`Seçilen ${selectedIds.length} ürünü silmek istediğinizden emin misiniz?`)) {
      selectedIds.forEach((id) => {
        deleteProduct(id);
      });
      setSelectedIds([]);
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`"${name}" ürününü silmek istediğinizden emin misiniz?`)) {
      deleteProduct(id);
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  const getBrandClass = (brand: string) => {
    switch (brand) {
      case "pokemon":
        return styles.brand_pokemon;
      case "one-piece":
        return styles.brand_onepiece;
      case "yugioh":
        return styles.brand_yugioh;
      case "magic":
        return styles.brand_magic;
      case "sports":
        return styles.brand_sports;
      default:
        return "";
    }
  };

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header toolbar */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>
              Ürün <span className={styles.titleAccent}>Yönetimi</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "4px" }}>
              Katalogdaki tüm kartları ve paketleri listeleyebilir, düzenleyebilir veya silebilirsiniz.
            </p>
          </div>
          <Link href="/admin/urunler/ekle" className={styles.addBtn}>
            Yeni Ürün Ekle
          </Link>
        </div>

        {/* Filters Toolbar */}
        <div className={styles.toolbar}>
          {/* Search wrapper */}
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Ürün adı, set veya kart no ara..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Brand select */}
          <select
            className={styles.select}
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
          >
            <option value="all">Tüm Markalar</option>
            <option value="pokemon">Pokémon</option>
            <option value="one-piece">One Piece</option>
            <option value="yugioh">Yu-Gi-Oh!</option>
            <option value="magic">Magic</option>
            <option value="sports">Spor Kartları</option>
          </select>

          {/* Status select */}
          <select
            className={styles.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Tüm Durumlar</option>
            <option value="active">Aktifler</option>
            <option value="passive">Pasifler</option>
            <option value="low-stock">Düşük Stok</option>
            <option value="out-of-stock">Tükenenler</option>
          </select>

          {/* Sort select */}
          <select
            className={styles.select}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">En Yeni</option>
            <option value="price-asc">Fiyat ↑ (Artan)</option>
            <option value="price-desc">Fiyat ↓ (Azalan)</option>
            <option value="stock-asc">Stok ↑ (Artan)</option>
            <option value="stock-desc">Stok ↓ (Azalan)</option>
          </select>
        </div>

        {/* Info label count */}
        <div className={styles.metaRow}>
          {filteredProducts.length} ürün gösteriliyor
        </div>

        {/* Products data table */}
        <div className={styles.tableCard}>
          <div className={styles.tableWrapper}>
            {filteredProducts.length > 0 ? (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th style={{ width: "40px" }}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={
                          filteredProducts.length > 0 &&
                          selectedIds.length === filteredProducts.length
                        }
                        onChange={(e) => handleSelectAll(e.target.checked)}
                      />
                    </th>
                    <th>Ürün</th>
                    <th>Kategori / Marka</th>
                    <th>Fiyat</th>
                    <th>Stok</th>
                    <th>Durum</th>
                    <th style={{ width: "100px" }}>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => {
                    const isLow = p.stock <= p.lowStockThreshold && p.stock > 0;
                    const isSelected = selectedIds.includes(p.id);
                    return (
                      <tr key={p.id} style={{ background: isSelected ? "rgba(232, 197, 71, 0.04)" : "none" }}>
                        <td>
                          <input
                            type="checkbox"
                            className={styles.checkbox}
                            checked={isSelected}
                            onChange={(e) => handleSelectIndividual(p.id, e.target.checked)}
                          />
                        </td>
                        <td>
                          <div className={styles.productCell}>
                            <div className={styles.productImageWrapper}>
                              {p.image && (
                                <Image
                                  src={p.image}
                                  alt={p.name}
                                  fill
                                  sizes="44px"
                                  style={{ objectFit: "contain" }}
                                />
                              )}
                            </div>
                            <div style={{ minWidth: 0 }}>
                              <h4 className={styles.productName} title={p.name}>
                                {p.name}
                              </h4>
                              {p.setName && (
                                <p className={styles.productSetName} title={p.setName}>
                                  {p.setName} {p.cardNumber ? `#${p.cardNumber}` : ""}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`${styles.brandBadge} ${getBrandClass(p.brand)}`}>
                            {p.brand === "one-piece" ? "One Piece" : p.brand === "sports" ? "Spor Kart" : p.brand}
                          </span>
                          <span style={{ display: "block", fontSize: "11px", color: "var(--text-secondary)", marginTop: "2px" }}>
                            {p.categoryType.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <div className={styles.priceBlock}>
                            <span className={styles.price}>₺{p.price.toLocaleString("tr-TR")}</span>
                            {p.comparePrice && (
                              <span className={styles.comparePrice}>
                                ₺{p.comparePrice.toLocaleString("tr-TR")}
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          {p.stock === 0 ? (
                            <span className={`${styles.stockBadge} ${styles.stockOut}`}>Tükendi</span>
                          ) : isLow ? (
                            <span className={`${styles.stockBadge} ${styles.stockLow}`}>
                              {p.stock} adet
                            </span>
                          ) : (
                            <span className={`${styles.stockBadge} ${styles.stockHealthy}`}>
                              {p.stock} adet
                            </span>
                          )}
                        </td>
                        <td>
                          {/* CSS only Toggle switch slider */}
                          <label className={styles.switch}>
                            <input
                              type="checkbox"
                              checked={p.isActive}
                              onChange={() => toggleProductActive(p.id)}
                            />
                            <span className={styles.slider}></span>
                          </label>
                        </td>
                        <td>
                          <div className={styles.actionsRow}>
                            <button
                              type="button"
                              className={styles.actionBtn}
                              onClick={() => alert("Düzenleme sayfası yakında eklenecektir.")}
                              title="Düzenle"
                            >
                              ✏️
                            </button>
                            <button
                              type="button"
                              className={`${styles.actionBtn} ${styles.deleteBtn}`}
                              onClick={() => handleDelete(p.id, p.name)}
                              title="Sil"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className={styles.emptyState}>Görünürde hiçbir ürün bulunamadı.</div>
            )}
          </div>
        </div>

        {/* Selection bottom sticky toolbar */}
        {selectedIds.length > 0 && (
          <div className={styles.bottomBar}>
            <div className={styles.bottomLeft}>
              <span>{selectedIds.length} ürün seçildi</span>
            </div>
            <div className={styles.bottomRight}>
              <button
                type="button"
                className={styles.bottomBtn}
                onClick={() => handleBulkActive(true)}
              >
                Aktif Yap
              </button>
              <button
                type="button"
                className={styles.bottomBtn}
                onClick={() => handleBulkActive(false)}
              >
                Pasif Yap
              </button>
              <button
                type="button"
                className={`${styles.bottomBtn} ${styles.bottomBtnDanger}`}
                onClick={handleBulkDelete}
              >
                Seçilenleri Sil
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
