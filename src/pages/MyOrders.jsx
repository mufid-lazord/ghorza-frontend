import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const userId = user.user_id;
    setDebugInfo(`جاري البحث عن طلبات المستخدم رقم: ${userId}`);

    API.get("/orders/get_user_orders.php", { params: { user_id: userId } })
      .then((res) => {
        if (res.data.success) {
          setOrders(res.data.orders);
          setDebugInfo(`عدد الطلبات: ${res.data.orders.length} (المستخدم: ${userId})`);
        } else {
          setDebugInfo("فشل: " + (res.data.message || "خطأ غير معروف"));
        }
      })
      .catch((err) => {
        setDebugInfo("خطأ في الاتصال: " + err.message);
      })
      .finally(() => setLoading(false));
  }, [user]);

  const statusLabel = (s) => {
    const map = {
      pending: "قيد المعالجة",
      paid: "تم الدفع",
      shipped: "تم الشحن",
      delivered: "تم التوصيل",
      cancelled: "ملغي",
    };
    return map[s] || s;
  };

  const statusColor = (s) => {
    const map = {
      pending: { bg: "#fff3e0", text: "#e65100" },
      paid: { bg: "#e3f2fd", text: "#1565c0" },
      shipped: { bg: "#ede7f6", text: "#5e35b1" },
      delivered: { bg: "#e8f5e9", text: "#2e7d32" },
      cancelled: { bg: "#ffebee", text: "#c62828" },
    };
    return map[s] || { bg: "#eee", text: "#555" };
  };

  if (!user) {
    return (
      <div dir="rtl" style={styles.empty}>
        <h2 style={styles.emptyTitle}>سجّلي الدخول أولاً</h2>
        <p style={styles.emptyText}>لمشاهدة طلباتك، يجب تسجيل الدخول</p>
        <Link to="/login" style={styles.emptyBtn}>تسجيل الدخول</Link>
      </div>
    );
  }

  if (loading) return <p style={styles.msg} dir="rtl">جاري التحميل...</p>;

  if (orders.length === 0) {
    return (
      <div dir="rtl" style={styles.empty}>
        <h2 style={styles.emptyTitle}>لا توجد طلبات بعد</h2>
        <p style={styles.emptyText}>لم تقومي بأي طلب حتى الآن</p>
        <p style={{ fontSize: 12, color: "#bbb", marginBottom: 24 }}>{debugInfo}</p>
        <Link to="/" style={styles.emptyBtn}>تصفّحي المنتجات</Link>
      </div>
    );
  }

  return (
    <div dir="rtl" style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>طلباتي ({orders.length})</h1>

        {orders.map((order) => {
          const colors = statusColor(order.status);
          return (
            <div key={order.order_id} style={styles.orderCard}>
              <div style={styles.orderHeader}>
                <div>
                  <span style={styles.orderId}>طلب #{order.order_id}</span>
                  <span style={styles.orderDate}>
                    {new Date(order.order_date).toLocaleDateString("ar-EG")}
                  </span>
                </div>
                <span style={{ ...styles.statusBadge, background: colors.bg, color: colors.text }}>
                  {statusLabel(order.status)}
                </span>
              </div>

              <div style={styles.itemsList}>
                {order.items.map((item, i) => (
                  <div key={i} style={styles.item}>
                    <div style={styles.itemInfo}>
                      <span style={styles.itemName}>{item.product_name}</span>
                      <span style={styles.itemStore}>{item.store_name}</span>
                    </div>
                    <div style={styles.itemQty}>
                      {item.quantity} × {item.price} ج.م
                    </div>
                  </div>
                ))}
              </div>

              <div style={styles.orderFooter}>
                <span style={styles.totalLabel}>الإجمالي</span>
                <span style={styles.totalPrice}>{order.total_price} ج.م</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", padding: "20px 0" },
  container: { maxWidth: 800, margin: "0 auto", padding: 20 },
  title: { fontSize: 28, marginBottom: 24, borderRight: "5px solid #c8102e", paddingRight: 12 },
  msg: { textAlign: "center", fontSize: 18, padding: 60 },
  orderCard: {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 18,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 14,
    borderBottom: "1px solid #f0f0f0",
    flexWrap: "wrap",
    gap: 10,
  },
  orderId: { fontSize: 17, fontWeight: "bold", marginLeft: 12 },
  orderDate: { fontSize: 13, color: "#999" },
  statusBadge: { padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: "bold" },
  itemsList: { padding: "14px 0" },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 0",
    flexWrap: "wrap",
    gap: 6,
  },
  itemInfo: { display: "flex", flexDirection: "column", gap: 2 },
  itemName: { fontSize: 15, fontWeight: "bold" },
  itemStore: { fontSize: 12, color: "#007a3d" },
  itemQty: { fontSize: 14, color: "#666" },
  orderFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 14,
    borderTop: "2px solid #eee",
  },
  totalLabel: { fontSize: 15, fontWeight: "bold", color: "#555" },
  totalPrice: { fontSize: 20, fontWeight: "bold", color: "#c8102e" },
  empty: { textAlign: "center", padding: "100px 20px" },
  emptyTitle: { fontSize: 28, marginBottom: 12, color: "#555" },
  emptyText: { fontSize: 16, color: "#999", marginBottom: 8 },
  emptyBtn: {
    display: "inline-block",
    padding: "12px 30px",
    background: "#007a3d",
    color: "#fff",
    textDecoration: "none",
    borderRadius: 10,
    fontWeight: "bold",
  },
};

export default MyOrders;