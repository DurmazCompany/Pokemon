"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { mockOrders as initialOrders, mockProducts as initialProducts } from "@/data/mock";
import { Order, Product } from "@/types";
import styles from "./page.module.css";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "products">("overview");
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [products, setProducts] = useState<Product[]>(initialProducts);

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
    const completedOrdersCount = orders.length;
    const avgOrderValue = completedOrdersCount > 0 ? totalRevenue / completedOrdersCount : 0;
    const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold && p.stock > 0).length;

    return {
      totalRevenue,
      completedOrdersCount,
      avgOrderValue,
      lowStockCount,
    };
  }, [orders, products]);

  // HANDLE ORDER STATUS CHANGE
  const handleStatusChange = (orderId: string, newStatus: Order["status"]) => {
    setOrders((prevOrders) =>
      prevOrders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  // HANDLE PRODUCT ACTIVE TOGGLE
  const handleProductActiveToggle = (productId: string) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => (p.id === productId ? { ...p, isActive: !p.isActive } : p))
    );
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
        return "İptal Edildi";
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

  return (
    <div className={styles.adminPage}>
      <div className="container">
        {/* Header Block */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>
              Yönetim <span className={styles.titleAccent}>Paneli</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "4px" }}>
              Mağaza satışlarını, siparişleri ve ürün stok durumlarını buradan yönetebilirsiniz.
            </p>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === "overview" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            📊 Genel Özet
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === "orders" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            📦 Siparişler ({orders.length})
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === "products" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("products")}
          >
            🃏 Ürünler ({products.length})
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            {/* KPI Cards Grid */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: "var(--accent-green)" }}>💰</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Toplam Ciro (Aktif)</span>
                  <span className={styles.statValue}>₺{stats.totalRevenue.toLocaleString("tr-TR")}</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: "var(--accent-blue)" }}>📦</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Sipariş Sayısı</span>
                  <span className={styles.statValue}>{stats.completedOrdersCount} adet</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: "var(--accent-gold)" }}>📈</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Ort. Sipariş Tutarı</span>
                  <span className={styles.statValue}>₺{Math.round(stats.avgOrderValue).toLocaleString("tr-TR")}</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: "var(--accent-red)" }}>⚠️</div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Kritik Stok Uyarısı</span>
                  <span className={styles.statValue} style={{ color: stats.lowStockCount > 0 ? "var(--accent-red)" : "inherit" }}>
                    {stats.lowStockCount} ürün
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Summary Tables */}
            <div className={styles.header}>
              <h2 className={styles.title} style={{ fontSize: "20px" }}>Son Siparişler</h2>
            </div>
            <div className={styles.tableCard}>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Sipariş No</th>
                      <th>Müşteri</th>
                      <th>Şehir</th>
                      <th>Tutar</th>
                      <th>Durum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 4).map((o) => (
                      <tr key={o.id}>
                        <td className={styles.orderNo}>{o.orderNumber}</td>
                        <td>
                          <span className={styles.customerName}>{o.customerName}</span>
                          <span className={styles.customerEmail}>{o.customerEmail}</span>
                        </td>
                        <td>
                          <span className={styles.cityTag}>{o.city}</span>
                        </td>
                        <td style={{ fontWeight: 700 }}>₺{o.total.toLocaleString("tr-TR")}</td>
                        <td>
                          <span className={`${styles.badge} ${getStatusClass(o.status)}`}>
                            {getStatusLabel(o.status)}
                          </span>
                        </td>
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
      </div>
    </div>
  );
}
