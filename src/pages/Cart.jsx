import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

function Cart() {
  const { cart, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  if (cart.length === 0) {
    return (
      <div dir="rtl" style={styles.empty}>
        <h2 style={styles.emptyTitle}>سلتك فارغة</h2>
        <p style={styles.emptyText}>أضيفي منتجات للسلة لتبدأي التسوّق</p>
        <Link to="/" style={styles.emptyBtn}>تصفّحي المنتجات</Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!user) {
      setMessage("الرجاء تسجيل الدخول أولاً لإتمام الطلب");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }

    setSubmitting(true);
    setMessage("");

    const items = cart.map((item) => ({
      product_id: item.product_id,
      store_id: item.store_id,
      quantity: item.quantity,
      price: parseFloat(item.price),
    }));

    API.post("/orders/create_order.php", {
      user_id: user.user_id,
      items: items,
    })
      .then((res) => {
        if (res.data.success) {
          setMessage(`تم إنشاء الطلب بنجاح! رقم الطلب: ${res.data.order_id}`);
          clearCart();
          setTimeout(() => navigate("/"), 3000);
        } else {
          setMessage("فشل إنشاء الطلب: " + res.data.message);
        }
      })
      .catch(() => setMessage("خطأ في الاتصال بالخادم"))
      .finally(() => setSubmitting(false));
  };

  return (
    <div dir="rtl" style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>سلة المشتريات</h1>

        <div className="ghorza-cart-layout">
          <div style={styles.items}>
            {cart.map((item) => (
              <div key={item.product_id} className="ghorza-cart-item">
                <div style={styles.imageBox}>
                  <span style={styles.noImage}>صورة</span>
                </div>

                <div style={styles.itemInfo}>
                  <span style={styles.itemStore}>{item.store_name}</span>
                  <h3 style={styles.itemName}>{item.name}</h3>
                  <span style={styles.itemPrice}>{item.price} ج.م</span>
                </div>

                <div style={styles.itemControls}>
                  <div style={styles.qtyBox}>
                    <button
                      style={styles.qtyBtn}
                      onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span style={styles.qtyValue}>{item.quantity}</span>
                    <button
                      style={styles.qtyBtn}
                      onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    style={styles.removeBtn}
                    onClick={() => removeFromCart(item.product_id)}
                  >
                    حذف
                  </button>
                </div>

                <div style={styles.itemTotal}>
                  {(item.price * item.quantity).toFixed(2)} ج.م
                </div>
              </div>
            ))}
          </div>

          <aside className="ghorza-cart-summary" style={styles.summary}>
            <h3 style={styles.summaryTitle}>ملخّص الطلب</h3>

            <div style={styles.summaryRow}>
              <span>عدد المنتجات</span>
              <span>{cart.reduce((sum, i) => sum + i.quantity, 0)}</span>
            </div>

            <div style={styles.summaryRow}>
              <span>المجموع الفرعي</span>
              <span>{totalPrice.toFixed(2)} ج.م</span>
            </div>

            <div style={styles.summaryRow}>
              <span>الشحن</span>
              <span style={{ color: "#007a3d" }}>مجاني</span>
            </div>

            <div style={styles.totalRow}>
              <span>المجموع الكلي</span>
              <span>{totalPrice.toFixed(2)} ج.م</span>
            </div>

            <button
              style={styles.checkoutBtn}
              onClick={handleCheckout}
              disabled={submitting}
            >
              {submitting ? "جاري الإرسال..." : "إتمام الطلب"}
            </button>

            {message && (
              <p style={{
                marginTop: 16,
                padding: 12,
                borderRadius: 8,
                textAlign: "center",
                background: message.includes("نجاح") ? "#e8f5e9" : "#fff3e0",
                color: message.includes("نجاح") ? "#2e7d32" : "#e65100",
                fontSize: 14,
              }}>
                {message}
              </p>
            )}

            <button style={styles.clearBtn} onClick={clearCart}>
              تفريغ السلة
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", padding: "20px 0" },
  container: { maxWidth: 1100, margin: "0 auto", padding: 20 },
  title: { fontSize: 28, marginBottom: 20, borderRight: "5px solid #c8102e", paddingRight: 12 },
  items: { flex: "1 1 600px", display: "flex", flexDirection: "column", gap: 14 },
  imageBox: {
    width: 90,
    height: 90,
    background: "#f0ebe3",
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  noImage: { color: "#999", fontSize: 12 },
  itemInfo: { flex: "1 1 200px" },
  itemStore: { fontSize: 11, color: "#007a3d", fontWeight: "bold" },
  itemName: { fontSize: 16, margin: "4px 0" },
  itemPrice: { fontSize: 14, color: "#666" },
  itemControls: { display: "flex", flexDirection: "column", gap: 8, alignItems: "center" },
  qtyBox: { display: "flex", alignItems: "center", gap: 8, border: "1px solid #ddd", borderRadius: 8, padding: "4px 8px" },
  qtyBtn: { width: 26, height: 26, border: "none", background: "#f0ebe3", borderRadius: 4, cursor: "pointer", fontSize: 16, fontWeight: "bold" },
  qtyValue: { minWidth: 24, textAlign: "center", fontWeight: "bold" },
  removeBtn: { background: "none", border: "none", color: "#c8102e", cursor: "pointer", fontSize: 13 },
  itemTotal: { fontSize: 18, fontWeight: "bold", color: "#c8102e", minWidth: 100, textAlign: "center" },
  summary: {
    flex: "0 0 300px",
    background: "#fff",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
  },
  summaryTitle: { fontSize: 20, marginTop: 0, marginBottom: 20, borderRight: "4px solid #007a3d", paddingRight: 10 },
  summaryRow: { display: "flex", justifyContent: "space-between", margin: "12px 0", fontSize: 14, color: "#555" },
  totalRow: { display: "flex", justifyContent: "space-between", margin: "16px 0", paddingTop: 16, borderTop: "2px solid #eee", fontSize: 18, fontWeight: "bold" },
  checkoutBtn: { width: "100%", padding: 14, background: "#1a1a1a", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontSize: 16, fontWeight: "bold", marginTop: 8 },
  clearBtn: { width: "100%", padding: 10, background: "transparent", color: "#c8102e", border: "1px solid #c8102e", borderRadius: 10, cursor: "pointer", fontSize: 13, marginTop: 8 },
  empty: { textAlign: "center", padding: "100px 20px" },
  emptyTitle: { fontSize: 28, marginBottom: 12, color: "#555" },
  emptyText: { fontSize: 16, color: "#999", marginBottom: 24 },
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

export default Cart;