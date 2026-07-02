"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAdmin } from "@/context/AdminContext";
import { Order } from "@/types";
import styles from "./page.module.css";

export default function AdminPage() {
  const { products, orders, updateProduct, updateOrderStatus, toggleProductActive } = useAdmin();

  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "products">("overview");

  // Search & Filter state
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [productSearch, setProductSearch] = useState("");
  const [productBrandFilter, setProductBrandFilter] = useState("all");

  // CALCULATE STATS
  const stats = useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);

    const pendingCount = orders.filter((o) => o.status === "pending").length;
    const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold && p.stock > 0).length;
    const outOfStockCount = products.filter((p) => p.stock === 0).length;

    return {
      totalRevenue,
      pendingCount,
      lowStockCount,
      outOfStockCount,
    };
  }, [orders, products]);

  // HANDLE ORDER STATUS CHANGE
  const handleStatusChange = (orderId: string, newStatus: Order["status"]) => {
    updateOrderStatus(orderId, newStatus);
  };

  // HANDLE PRODUCT ACTIVE TOGGLE
  const handleProductActiveToggle = (productId: string) => {
    toggleProductActive(productId);
  };

  // FILTERED ORDERS
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch =
        o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.city.toLowerCase().includes(orderSearch.toLowerCase());
      const matchesStatus = orderStatusFilter === "all" || o.status === orderStatusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, orderSearch, orderStatusFilter]);

  // FILTERED PRODUCTS
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        (p.setName && p.setName.toLowerCase().includes(productSearch.toLowerCase()));
      const matchesBrand = productBrandFilter === "all" || p.brand === productBrandFilter;
      return matchesSearch && matchesBrand;
    });
  }, [products, productSearch, productBrandFilter]);

  // LOW STOCK PRODUCTS LIST
  const lowStockProductsList = useMemo(() => {
    return products.filter((p) => p.stock <= p.lowStockThreshold && p.stock > 0);
  }, [products]);

  const getStatusClass = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return styles.status_pending;
      case "processing":
        return styles.status_processing;
      case "paid":
        return styles.status_paid;
      case "shipped":
        return styles.status_shipped;
      case "delivered":
        return styles.status_delivered;
      case "cancelled":
        return styles.status_cancelled;
      default:
        return "";
    }
  };

  const getStatusLabel = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "Bekliyor";
      case "processing":
        return "Hazırlanıyor";
      case "paid":
        return "Ödendi";
      case "shipped":
        return "Kargoda";
      case "delivered":
        return "Teslim Edildi";
      case "cancelled":
        return "İptal";
      default:
        return status;
    }
  };

  const getBrandColor = (brand: string) => {
    switch (brand) {
      case "pokemon":
        return "var(--color-pokemon)";
      case "one-piece":
        return "var(--color-onepiece)";
      case "yugioh":
        return "var(--color-yugioh)";
      case "magic":
        return "var(--color-magic)";
      case "sports":
        return "var(--color-sports)";
      default:
        return "var(--accent-gold)";
    }
  };

  // Stok Güncelle trigger prompt
  const handleUpdateStockPrompt = (id: string, name: string) => {
    const currentStock = products.find((p) => p.id === id)?.stock ?? 0;
    const res = prompt(`${name} için yeni stok adedini girin:`, currentStock.toString());
    if (res !== null) {
      const num = parseInt(res, 10);
      if (!isNaN(num) && num >= 0) {
        updateProduct(id, { stock: num });
      } else {
        alert("Geçersiz stok sayısı.");
      }
    }
  };

  return (
    <div className={styles.adminPage}>
      {/* Sidebar navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.logoSection}>
          <span className={styles.logoText}>TCG STORE</span>
          <span className={styles.logoAdmin}>Admin Paneli</span>
        </div>
        <div className={styles.nav}>
          <button
            type="button"
            className={`${styles.navLink} ${activeTab === "overview" ? styles.navLinkActive : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            📊 Genel Özet
          </button>
          <button
            type="button"
            className={`${styles.navLink} ${activeTab === "orders" ? styles.navLinkActive : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            📦 Siparişler ({orders.length})
          </button>
          <button
            type="button"
            className={`${styles.navLink} ${activeTab === "products" ? styles.navLinkActive : ""}`}
            onClick={() => setActiveTab("products")}
          >
            🃏 Ürünler ({products.length})
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className={styles.mainArea}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>
              Yönetim Paneli
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "4px" }}>
              Mağaza satışlarını, siparişleri ve ürün stok durumlarını buradan yönetebilirsiniz.
            </p>
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            {/* KPI Cards Grid */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: "var(--accent-gold)" }}>📊</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Toplam Ürün</span>
                  <span className={styles.statValue}>{products.length} adet</span>
                  <span style={{ fontSize: "11px", color: "var(--accent-green)", marginTop: "4px", fontWeight: "600" }}>
                    ▲ {products.filter((p) => p.isActive).length} aktif ürün
                  </span>
                </div>
              </div>
              <div
                className={styles.statCard}
                style={{
                  borderColor: stats.pendingCount > 0 ? "var(--accent-red)" : "var(--border)",
                }}
              >
                <div className={styles.statIcon} style={{ color: "var(--accent-blue)" }}>🛍️</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Toplam Sipariş</span>
                  <span className={styles.statValue}>{orders.length} adet</span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: stats.pendingCount > 0 ? "var(--accent-red)" : "var(--text-muted)",
                      marginTop: "4px",
                      fontWeight: "600",
                    }}
                  >
                    {stats.pendingCount > 0 ? `⚠️ ${stats.pendingCount} bekleyen sipariş` : "Bekleyen yok"}
                  </span>
                </div>
              </div>
              <div className={styles.statCard} style={{ borderColor: "var(--accent-red)" }}>
                <div className={styles.statIcon} style={{ color: "var(--accent-red)" }}>⚠️</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Düşük Stok</span>
                  <span className={styles.statValue}>{stats.lowStockCount} ürün</span>
                  <span style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px" }}>
                    Stok seviyesi kritik limitlerin altında
                  </span>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: "var(--text-muted)" }}>❌</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Tükenen Ürün</span>
                  <span className={styles.statValue}>{stats.outOfStockCount} ürün</span>
                  <span style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
                    Stok adedi sıfır olanlar
                  </span>
                </div>
              </div>
            </div>

            {/* Low stock warning panel */}
            {lowStockProductsList.length > 0 && (
              <div
                style={{
                  background: "rgba(231,76,60,0.06)",
                  border: "1px solid rgba(231,76,60,0.25)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px",
                  marginBottom: "24px",
                }}
              >
                <h3 style={{ fontSize: "15px", fontWeight: "700", color: "var(--accent-red)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <span>⚠️</span> Stok Uyarısı ({lowStockProductsList.length} ürün)
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {lowStockProductsList.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 0",
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span style={{ fontSize: "13px", fontWeight: "600" }}>{p.name}</span>
                        <span
                          style={{
                            fontSize: "10px",
                            fontWeight: "700",
                            background: "var(--bg-tertiary)",
                            color: getBrandColor(p.brand),
                            padding: "2px 6px",
                            borderRadius: "3px",
                            textTransform: "uppercase",
                          }}
                        >
                          {p.brand}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <span style={{ color: "var(--accent-red)", fontWeight: "700", fontSize: "13px" }}>
                          Stok: {p.stock}
                        </span>
                        <button
                          type="button"
                          className={styles.statusSelect}
                          onClick={() => handleUpdateStockPrompt(p.id, p.name)}
                        >
                          Stok Güncelle
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "32px" }}>
              <Link href="/admin/urunler/ekle" className={styles.btnPrimary} style={{ padding: "10px 18px", fontSize: "13px" }}>
                ➕ Yeni Ürün Ekle
              </Link>
              <button
                type="button"
                className={styles.btnSecondary}
                style={{ padding: "10px 18px", fontSize: "13px" }}
                onClick={() => setActiveTab("orders")}
              >
                📦 Siparişleri Gör
              </button>
            </div>

            {/* Quick Summary Tables */}
            <div className={styles.header}>
              <h2 className={styles.title} style={{ fontSize: "20px" }}>Son Siparişler</h2>
              <button
                type="button"
                style={{ background: "none", border: "none", color: "var(--accent-gold)", fontWeight: "600", cursor: "pointer" }}
                onClick={() => setActiveTab("orders")}
              >
                Tümünü Gör &rarr;
              </button>
            </div>
            <div className={styles.tableCard}>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Sipariş No</th>
                      <th>Müşteri</th>
                      <th>Şehir</th>
                      <th>Ürünler</th>
                      <th>Tutar</th>
                      <th>Durum</th>
                      <th>Tarih</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id}>
                        <td className={styles.orderNo}>{o.orderNumber}</td>
                        <td>
                          <span className={styles.customerName}>{o.customerName}</span>
                          <span className={styles.customerEmail}>{o.customerEmail}</span>
                        </td>
                        <td>
                          <span className={styles.cityTag}>{o.city}</span>
                        </td>
                        <td className={styles.itemList}>
                          {o.items.map((item, idx) => (
                            <div key={idx}>
                              • {item.name} <span style={{ color: "var(--text-muted)" }}>({item.qty}x)</span>
                            </div>
                          ))}
                        </td>
                        <td style={{ fontWeight: 700 }}>₺{o.total.toLocaleString("tr-TR")}</td>
                        <td>
                          <span className={`${styles.badge} ${getStatusClass(o.status)}`}>
                            {getStatusLabel(o.status)}
                          </span>
                        </td>
                        <td style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{o.createdAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT */}
        {activeTab === "orders" && (
          <div>
            {/* Filter controls */}
            <div className={styles.controlsRow}>
              <div className={styles.searchWrapper}>
                <span className={styles.searchIcon}>🔍</span>
                <input
                  type="text"
                  placeholder="Sipariş no, müşteri veya şehir ara..."
                  className={styles.searchInput}
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                />
              </div>

              <select
                className={styles.filterSelect}
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
              >
                <option value="all">Tüm Durumlar</option>
                <option value="pending">Bekleyenler</option>
                <option value="paid">Ödenmişler</option>
                <option value="processing">Hazırlananlar</option>
                <option value="shipped">Kargodakiler</option>
                <option value="delivered">Teslim Edilenler</option>
                <option value="cancelled">İptal Edilenler</option>
              </select>
            </div>

            {/* Orders Table */}
            <div className={styles.tableCard}>
              <div className={styles.tableWrapper}>
                {filteredOrders.length > 0 ? (
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Sipariş No</th>
                        <th>Tarih</th>
                        <th>Müşteri</th>
                        <th>Şehir</th>
                        <th>Satın Alınanlar</th>
                        <th>Tutar</th>
                        <th>Durum</th>
                        <th>İşlem</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((o) => (
                        <tr key={o.id}>
                          <td className={styles.orderNo}>{o.orderNumber}</td>
                          <td style={{ color: "var(--text-secondary)", fontSize: "13px" }}>{o.createdAt}</td>
                          <td>
                            <span className={styles.customerName}>{o.customerName}</span>
                            <span className={styles.customerEmail}>{o.customerEmail}</span>
                          </td>
                          <td>
                            <span className={styles.cityTag}>{o.city}</span>
                          </td>
                          <td className={styles.itemList}>
                            {o.items.map((item, idx) => (
                              <div key={idx}>
                                • {item.name} <span style={{ color: "var(--text-muted)" }}>({item.qty}x)</span>
                              </div>
                            ))}
                          </td>
                          <td style={{ fontWeight: 700 }}>₺{o.total.toLocaleString("tr-TR")}</td>
                          <td>
                            <span className={`${styles.badge} ${getStatusClass(o.status)}`}>
                              {getStatusLabel(o.status)}
                            </span>
                          </td>
                          <td>
                            <select
                              className={styles.statusSelect}
                              value={o.status}
                              onChange={(e) => handleStatusChange(o.id, e.target.value as Order["status"])}
                            >
                              <option value="pending">Bekliyor</option>
                              <option value="paid">Ödendi</option>
                              <option value="processing">Hazırlanıyor</option>
                              <option value="shipped">Kargola</option>
                              <option value="delivered">Teslim Et</option>
                              <option value="cancelled">İptal Et</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className={styles.emptyState}>Aramanıza uygun sipariş bulunamadı.</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS MANAGEMENT */}
        {activeTab === "products" && (
          <div>
            {/* Filter controls */}
            <div className={styles.controlsRow}>
              <div className={styles.searchWrapper}>
                <span className={styles.searchIcon}>🔍</span>
                <input
                  type="text"
                  placeholder="Ürün adı, set veya kart numarası ara..."
                  className={styles.searchInput}
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                />
              </div>

              <select
                className={styles.filterSelect}
                value={productBrandFilter}
                onChange={(e) => setProductBrandFilter(e.target.value)}
              >
                <option value="all">Tüm Markalar</option>
                <option value="pokemon">Pokémon</option>
                <option value="one-piece">One Piece</option>
                <option value="yugioh">Yu-Gi-Oh!</option>
                <option value="magic">Magic</option>
                <option value="sports">Spor Kartları</option>
              </select>
            </div>

            {/* Products List Grid */}
            {filteredProducts.length > 0 ? (
              <div className={styles.productGrid}>
                {filteredProducts.map((p) => {
                  const isLow = p.stock <= p.lowStockThreshold && p.stock > 0;
                  return (
                    <div key={p.id} className={styles.prodRow}>
                      {/* Image Preview */}
                      <div className={styles.prodImageWrapper}>
                        {p.image && (
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="60px"
                            style={{ objectFit: "contain" }}
                          />
                        )}
                      </div>

                      {/* Info block */}
                      <div className={styles.prodInfo}>
                        <h4 className={styles.prodName} title={p.name}>{p.name}</h4>
                        <span className={styles.prodBrand} style={{ color: getBrandColor(p.brand) }}>
                          {p.brand === "one-piece" ? "One Piece" : p.brand === "sports" ? "Spor Kart" : p.brand}
                        </span>
                        
                        <div className={styles.prodStockBlock}>
                          <span className={`${styles.prodStock} ${isLow || p.stock === 0 ? styles.stockWarning : styles.stockHealthy}`}>
                            {p.stock === 0 ? "Tükendi" : `Stok: ${p.stock} adet`}
                          </span>
                          {isLow && <span style={{ color: "var(--accent-red)", fontSize: "11px", fontWeight: "700" }}>⚠️ KRİTİK</span>}
                        </div>
                      </div>

                      {/* Price & Active switch */}
                      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                        <span className={styles.prodPrice}>₺{p.price.toLocaleString("tr-TR")}</span>
                        
                        {/* Switch wrapper */}
                        <div className={styles.switchWrapper}>
                          <span className={styles.switchLabel}>{p.isActive ? "Aktif" : "Pasif"}</span>
                          <label className={styles.switch}>
                            <input
                              type="checkbox"
                              checked={p.isActive}
                              onChange={() => handleProductActiveToggle(p.id)}
                            />
                            <span className={styles.slider}></span>
                          </label>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={styles.tableCard} style={{ padding: "40px 0" }}>
                <div className={styles.emptyState}>Aramanıza uygun ürün bulunamadı.</div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
