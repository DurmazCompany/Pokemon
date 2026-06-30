"use client";

import { useState, useMemo } from "react";
import { useAdmin } from "@/context/AdminContext";
import { Order } from "@/types";
import { useToast } from "@/components/ui/Toast";
import styles from "./page.module.css";

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAdmin();
  const { addToast } = useToast();

  // Filters State
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal State
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [trackingCode, setTrackingCode] = useState("");

  // Statistics calculations
  const stats = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter((o) => o.status === "pending").length;
    const processing = orders.filter((o) => o.status === "processing").length;
    const shipped = orders.filter((o) => o.status === "shipped").length;
    const delivered = orders.filter((o) => o.status === "delivered").length;
    const cancelled = orders.filter((o) => o.status === "cancelled").length;

    return { total, pending, processing, shipped, delivered, cancelled };
  }, [orders]);

  // Filtered orders calculate
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch =
        o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || o.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  const handleStatusChange = (id: string, newStatus: Order["status"]) => {
    updateOrderStatus(id, newStatus);
    // Sync current modal order
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const handleOpenModal = (order: Order) => {
    setSelectedOrder(order);
    setTrackingCode(""); // reset
  };

  const handleSaveTracking = () => {
    if (trackingCode.trim()) {
      addToast({
        message: `${selectedOrder?.orderNumber} için kargo takip kodu (${trackingCode}) kaydedildi!`,
        type: "success",
      });
      setTrackingCode("");
    } else {
      addToast({
        message: "Lütfen geçerli bir takip kodu girin.",
        type: "error",
      });
    }
  };

  const getStatusClass = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return styles.select_pending;
      case "processing":
        return styles.select_processing;
      case "paid":
        return styles.select_paid;
      case "shipped":
        return styles.select_shipped;
      case "delivered":
        return styles.select_delivered;
      case "cancelled":
        return styles.select_cancelled;
      default:
        return "";
    }
  };

  const getSelectStatusClass = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return styles.select_pending;
      case "processing":
        return styles.select_processing;
      case "paid":
        return styles.select_paid;
      case "shipped":
        return styles.select_shipped;
      case "delivered":
        return styles.select_delivered;
      case "cancelled":
        return styles.select_cancelled;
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

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header Title */}
        <div className={styles.header}>
          <h1 className={styles.title}>
            Sipariş <span className={styles.titleAccent}>Yönetimi</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "4px" }}>
            Mağazadan gelen siparişlerin durumlarını güncelleyebilir, müşteri detaylarını inceleyebilirsiniz.
          </p>
        </div>

        {/* Stats Toggle bar */}
        <div className={styles.statBar}>
          <button
            type="button"
            className={`${styles.statTab} ${statusFilter === "all" ? styles.statTabActive : ""}`}
            onClick={() => setStatusFilter("all")}
          >
            Tümü ({stats.total})
          </button>
          <button
            type="button"
            className={`${styles.statTab} ${statusFilter === "pending" ? styles.statTabActive : ""}`}
            onClick={() => setStatusFilter("pending")}
          >
            Bekliyor ({stats.pending})
          </button>
          <button
            type="button"
            className={`${styles.statTab} ${statusFilter === "processing" ? styles.statTabActive : ""}`}
            onClick={() => setStatusFilter("processing")}
          >
            Hazırlanıyor ({stats.processing})
          </button>
          <button
            type="button"
            className={`${styles.statTab} ${statusFilter === "shipped" ? styles.statTabActive : ""}`}
            onClick={() => setStatusFilter("shipped")}
          >
            Kargoda ({stats.shipped})
          </button>
          <button
            type="button"
            className={`${styles.statTab} ${statusFilter === "delivered" ? styles.statTabActive : ""}`}
            onClick={() => setStatusFilter("delivered")}
          >
            Teslim ({stats.delivered})
          </button>
          <button
            type="button"
            className={`${styles.statTab} ${statusFilter === "cancelled" ? styles.statTabActive : ""}`}
            onClick={() => setStatusFilter("cancelled")}
          >
            İptal ({stats.cancelled})
          </button>
        </div>

        {/* Search bar */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Sipariş numarası veya müşteri adı ara..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Data Table */}
        <div className={styles.tableCard}>
          <div className={styles.tableWrapper}>
            {filteredOrders.length > 0 ? (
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
                    <th>İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((o) => (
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
                        {/* Dropdown status changer */}
                        <select
                          className={`${styles.statusSelect} ${getSelectStatusClass(o.status)}`}
                          value={o.status}
                          onChange={(e) => handleStatusChange(o.id, e.target.value as Order["status"])}
                        >
                          <option value="pending">Bekliyor</option>
                          <option value="paid">Ödendi</option>
                          <option value="processing">Hazırlanıyor</option>
                          <option value="shipped">Kargoda</option>
                          <option value="delivered">Teslim Edildi</option>
                          <option value="cancelled">İptal Edildi</option>
                        </select>
                      </td>
                      <td style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{o.createdAt}</td>
                      <td>
                        <button
                          type="button"
                          className={styles.btnDetail}
                          onClick={() => handleOpenModal(o)}
                        >
                          Detay
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className={styles.emptyState}>Aranan kriterlere uygun sipariş bulunamadı.</div>
            )}
          </div>
        </div>

        {/* DETAILS MODAL OVERLAY */}
        {selectedOrder && (
          <div className={styles.modalOverlay} onClick={() => setSelectedOrder(null)}>
            <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>Sipariş: {selectedOrder.orderNumber}</h3>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={() => setSelectedOrder(null)}
                >
                  ×
                </button>
              </div>

              {/* Customer details info */}
              <div className={styles.modalSection}>
                <h4 className={styles.modalSectionTitle}>Müşteri Bilgileri</h4>
                <table className={styles.modalTable}>
                  <tbody>
                    <tr>
                      <td className={styles.modalLabel}>Ad Soyad</td>
                      <td className={styles.modalValue}>{selectedOrder.customerName}</td>
                    </tr>
                    <tr>
                      <td className={styles.modalLabel}>E-posta</td>
                      <td className={styles.modalValue}>{selectedOrder.customerEmail}</td>
                    </tr>
                    <tr>
                      <td className={styles.modalLabel}>Şehir / Adres</td>
                      <td className={styles.modalValue}>
                        {selectedOrder.city} - {selectedOrder.shippingAddress || "Demo Adres Sokak No:1"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Products items info */}
              <div className={styles.modalSection}>
                <h4 className={styles.modalSectionTitle}>Satın Alınan Ürünler</h4>
                <table className={styles.modalTable}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", padding: "8px 0" }}>Ürün</th>
                      <th style={{ textAlign: "center", padding: "8px 0", width: "60px" }}>Adet</th>
                      <th style={{ textAlign: "right", padding: "8px 0", width: "100px" }}>Fiyat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td style={{ padding: "8px 0" }}>{item.name}</td>
                        <td style={{ textAlign: "center", padding: "8px 0" }}>{item.qty}</td>
                        <td style={{ textAlign: "right", padding: "8px 0" }}>
                          ₺{(item.price * item.qty).toLocaleString("tr-TR")}
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={2} style={{ padding: "12px 0 4px 0", fontWeight: 700, textAlign: "right" }}>
                        Genel Toplam:
                      </td>
                      <td style={{ padding: "12px 0 4px 0", fontWeight: 800, textAlign: "right", color: "var(--accent-gold)" }}>
                        ₺{selectedOrder.total.toLocaleString("tr-TR")}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Status Update select bar */}
              <div className={styles.modalSection}>
                <h4 className={styles.modalSectionTitle}>Sipariş Durumu</h4>
                <div style={{ display: "flex", gap: "10px" }}>
                  <select
                    className={`${styles.statusSelect} ${getStatusClass(selectedOrder.status)}`}
                    style={{ flexGrow: 1, padding: "10px" }}
                    value={selectedOrder.status}
                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value as Order["status"])}
                  >
                    <option value="pending">Bekliyor</option>
                    <option value="paid">Ödendi</option>
                    <option value="processing">Hazırlanıyor</option>
                    <option value="shipped">Kargoda</option>
                    <option value="delivered">Teslim Edildi</option>
                    <option value="cancelled">İptal Edildi</option>
                  </select>
                </div>
              </div>

              {/* Shipping Takip Code box */}
              <div className={styles.modalSection} style={{ marginBottom: 0 }}>
                <h4 className={styles.modalSectionTitle}>Kargo Bilgisi</h4>
                <div className={styles.shippingInputRow}>
                  <input
                    type="text"
                    placeholder="Kargo takip barkod numarası"
                    className={styles.modalInput}
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                  />
                  <button
                    type="button"
                    className={styles.modalBtn}
                    onClick={handleSaveTracking}
                  >
                    Kaydet
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
