import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useVendor } from "../context/VendorContext";
import API from "../api/api";

function VendorDashboard() {
  const { vendor, vendorLogout } = useVendor();
  const navigate = useNavigate();

  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "", category_id: "", price: "", size: "", color: "", image: "", stock: "",
  });

  useEffect(() => {
    if (!vendor) {
      navigate("/vendor/login");
    }
  }, [vendor, navigate]);

  useEffect(() => {
    API.get("/products/get_categories.php").then((res) => {
      if (res.data.success) setCategories(res.data.categories);
    });
  }, []);

  const loadProducts = () => {
    if (!vendor) return;
    setLoading(true);
    API.get("/stores/get_store_products.php", { params: { store_id: vendor.store_id } })
      .then((res) => {
        if (res.data.success) setProducts(res.data.products);
      })
      .finally(() => setLoading(false));
  };

  const loadOrders = () => {
    if (!vendor) return;
    setLoading(true);
    API.get("/stores/get_store_orders.php", { params: { store_id: vendor.store_id } })
      .then((res) => {
        if (res.data.success) setOrders(res.data.orders);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (tab === "products") loadProducts();
    if (tab === "orders") loadOrders();
  }, [tab, vendor]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setForm({ name: "", category_id: "", price: "", size: "", color: "", image: "", stock: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (p) => {
    setForm({
      name: p.name,
      category_id: p.category_id,
      price: p.price,
      size: p.size || "",
      color: p.color || "",
      image: p.image || "",
      stock: p.stock,
    });
    setEditingId(p.product_id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name || !form.category_id || form.price === "") {
      alert("الرجاء تعبئة الاسم والتصنيف والسعر");
      return;
    }

    if (editingId) {
      API.post("/products/update_product.php", {
        product_id: editingId,
        category_id: form.category_id,
        name: form.name,
        price: form.price,
        size: form.size,
        color: form.color,
        image: form.image,
        stock: form.stock || 0,
      }).then((res) => {
        if (res.data.success) {
          resetForm();
          loadProducts();
        }
      });
    } else {
      API.post("/products/add_product.php", {
        store_id: vendor.store_id,
        category_id: form.category_id,
        name: form.name,
        price: form.price,
        size: form.size,
        color: form.color,
        image: form.image,
        stock: form.stock || 0,
      }).then((res) => {
        if (res.data.success) {
          resetForm();
          loadProducts();
        }
      });
    }
  };

  const handleDelete = (productId) => {
    if (!window.confirm("هل أنت متأكدة من حذف هذا المنتج؟")) return;
    API.post("/products/delete_product.php", { product_id: productId })
      .then((res) => {
        if (res.data.success) {
          loadProducts();
        } else {
          alert(res.data.message);
        }
      })
      .catch(() => alert("تعذّر الحذف، قد يكون المنتج مرتبطاً بطلبات سابقة"));
  };

  const handleStatusChange = (orderId, newStatus) => {
    API.post("/orders/update_order_status.php", {
      order_id: orderId,
      status: newStatus,
    }).then((res) => {
      if (res.data.success) {
        loadOrders();
      } else {
        alert(res.data.message);
      }
    });
  };

  if (!vendor) return null;

  return (
    <div dir="rtl" style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.storeName}>{vendor.store_name}</h1>
          <span style={styles.subtitle}>لوحة تحكم المتجر</span>
        </div>
        <button style={styles.logoutBtn} onClick={() => { vendorLogout(); navigate("/"); }}>
          تسجيل الخروج
        </button>
      </header>

      <div style={styles.tabs}>
        <button
          style={{ ...styles.tab, ...(tab === "products" ? styles.activeTab : {}) }}
          onClick={() => setTab("products")}
        >
          المنتجات
        </button>
        <button
          style={{ ...styles.tab, ...(tab === "orders" ? styles.activeTab : {}) }}
          onClick={() => setTab("orders")}
        >
          الطلبات
        </button>
      </div>

      <main style={styles.main}>
        {tab === "products" && (
          <>
            <div style={styles.toolbar}>
              <h2 style={styles.sectionTitle}>منتجاتي ({products.length})</h2>
              <button style={styles.addBtn} onClick={openAddForm}>+ إضافة منتج</button>
            </div>

            {showForm && (
              <div style={styles.formCard}>
                <h3 style={styles.formTitle}>
                  {editingId ? "تعديل المنتج" : "منتج جديد"}
                </h3>
                <div style={styles.formGrid}>
                  <div>
                    <label style={styles.label}>اسم المنتج *</label>
                    <input style={styles.input} value={form.name}
                      onChange={(e) => updateField("name", e.target.value)} />
                  </div>
                  <div>
                    <label style={styles.label}>التصنيف *</label>
                    <select style={styles.input} value={form.category_id}
                      onChange={(e) => updateField("category_id", e.target.value)}>
                      <option value="">اختاري</option>
                      {categories.map((c) => (
                        <option key={c.category_id} value={c.category_id}>{c.category_name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={styles.label}>السعر *</label>
                    <input style={styles.input} type="number" value={form.price}
                      onChange={(e) => updateField("price", e.target.value)} />
                  </div>
                  <div>
                    <label style={styles.label}>المخزون</label>
                    <input style={styles.input} type="number" value={form.stock}
                      onChange={(e) => updateField("stock", e.target.value)} />
                  </div>
                  <div>
                    <label style={styles.label}>المقاس</label>
                    <input style={styles.input} value={form.size}
                      onChange={(e) => updateField("size", e.target.value)} />
                  </div>
                  <div>
                    <label style={styles.label}>اللون</label>
                    <input style={styles.input} value={form.color}
                      onChange={(e) => updateField("color", e.target.value)} />
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={styles.label}>رابط الصورة</label>
                    <input style={styles.input} placeholder="https://i.ibb.co/..."
                      value={form.image}
                      onChange={(e) => updateField("image", e.target.value)} />
                    <span style={styles.hint}>
                      ارفعي صورتك على imgbb.com وانسخي الرابط المباشر هنا
                    </span>
                  </div>
                </div>
                {form.image && (
                  <div style={styles.previewWrap}>
                    <span style={styles.previewLabel}>معاينة:</span>
                    <img src={form.image} alt="معاينة" style={styles.preview}
                      onError={(e) => { e.target.style.display = "none"; }} />
                  </div>
                )}
                <div style={styles.formActions}>
                  <button style={styles.saveBtn} onClick={handleSave}>
                    {editingId ? "حفظ التعديل" : "إضافة"}
                  </button>
                  <button style={styles.cancelBtn} onClick={resetForm}>إلغاء</button>
                </div>
              </div>
            )}

            {loading ? (
              <p style={styles.msg}>جاري التحميل...</p>
            ) : (
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>الصورة</th>
                      <th style={styles.th}>المنتج</th>
                      <th style={styles.th}>التصنيف</th>
                      <th style={styles.th}>السعر</th>
                      <th style={styles.th}>المخزون</th>
                      <th style={styles.th}>إجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.product_id}>
                        <td style={styles.td}>
                          {p.image ? (
                            <img src={p.image} alt={p.name} style={styles.thumb}
                              onError={(e) => { e.target.style.display = "none"; }} />
                          ) : (
                            <div style={styles.noThumb}>—</div>
                          )}
                        </td>
                        <td style={styles.td}>{p.name}</td>
                        <td style={styles.td}>{p.category_name}</td>
                        <td style={styles.td}>{p.price} ج.م</td>
                        <td style={styles.td}>{p.stock}</td>
                        <td style={styles.td}>
                          <button style={styles.editBtn} onClick={() => openEditForm(p)}>تعديل</button>
                          <button style={styles.delBtn} onClick={() => handleDelete(p.product_id)}>حذف</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {products.length === 0 && (
                  <p style={styles.msg}>لا توجد منتجات بعد. أضيفي أول منتج!</p>
                )}
              </div>
            )}
          </>
        )}

        {tab === "orders" && (
          <>
            <h2 style={styles.sectionTitle}>الطلبات الواردة ({orders.length})</h2>
            {loading ? (
              <p style={styles.msg}>جاري التحميل...</p>
            ) : orders.length === 0 ? (
              <p style={styles.msg}>لا توجد طلبات بعد.</p>
            ) : (
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>رقم الطلب</th>
                      <th style={styles.th}>المنتج</th>
                      <th style={styles.th}>الكمية</th>
                      <th style={styles.th}>السعر</th>
                      <th style={styles.th}>الزبون</th>
                      <th style={styles.th}>الجوال</th>
                      <th style={styles.th}>العنوان</th>
                      <th style={styles.th}>الحالة</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.detail_id}>
                        <td style={styles.td}>#{o.order_id}</td>
                        <td style={styles.td}>{o.product_name}</td>
                        <td style={styles.td}>{o.quantity}</td>
                        <td style={styles.td}>{o.price} ج.م</td>
                        <td style={styles.td}>{o.customer_name}</td>
                        <td style={styles.td}>{o.customer_phone}</td>
                        <td style={styles.td}>{o.customer_address}</td>
                        <td style={styles.td}>
                          <select
                            style={styles.statusSelect}
                            value={o.status}
                            onChange={(e) => handleStatusChange(o.order_id, e.target.value)}
                          >
                            <option value="pending">قيد المعالجة</option>
                            <option value="paid">تم الدفع</option>
                            <option value="shipped">تم الشحن</option>
                            <option value="delivered">تم التوصيل</option>
                            <option value="cancelled">ملغي</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#faf7f2" },
  header: {
    background: "#1a1a1a", color: "#fff", padding: "20px 40px",
    display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
  },
  storeName: { margin: 0, fontSize: 24, color: "#fff" },
  subtitle: { fontSize: 13, color: "#aaa" },
  logoutBtn: {
    background: "rgba(255,255,255,0.15)", color: "#fff", border: "none",
    padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13,
  },
  tabs: { display: "flex", gap: 4, padding: "0 40px", background: "#1a1a1a" },
  tab: {
    background: "transparent", color: "#aaa", border: "none",
    padding: "14px 28px", cursor: "pointer", fontSize: 15, fontWeight: "bold",
    borderBottom: "3px solid transparent",
  },
  activeTab: { color: "#fff", borderBottom: "3px solid #c8102e" },
  main: { maxWidth: 1100, margin: "0 auto", padding: "30px 20px" },
  toolbar: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 },
  sectionTitle: { fontSize: 22, margin: 0, borderRight: "5px solid #007a3d", paddingRight: 12 },
  addBtn: {
    background: "#007a3d", color: "#fff", border: "none",
    padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: "bold",
  },
  formCard: { background: "#fff", borderRadius: 12, padding: 24, marginBottom: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.08)" },
  formTitle: { marginTop: 0, fontSize: 18 },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 },
  label: { display: "block", fontSize: 13, fontWeight: "bold", margin: "0 0 6px" },
  input: { width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #ddd", fontSize: 14, boxSizing: "border-box" },
  hint: { fontSize: 11, color: "#999", marginTop: 4, display: "block" },
  previewWrap: { marginTop: 14, display: "flex", alignItems: "center", gap: 12 },
  previewLabel: { fontSize: 13, fontWeight: "bold", color: "#555" },
  preview: { width: 80, height: 80, objectFit: "cover", borderRadius: 8, border: "1px solid #eee" },
  formActions: { display: "flex", gap: 10, marginTop: 18 },
  saveBtn: { background: "#1a1a1a", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: "bold" },
  cancelBtn: { background: "transparent", color: "#666", border: "1px solid #ddd", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 14 },
  tableWrap: { background: "#fff", borderRadius: 12, overflow: "auto", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
  table: { width: "100%", borderCollapse: "collapse", minWidth: 600 },
  th: { background: "#f0ebe3", padding: "14px 12px", textAlign: "right", fontSize: 13, fontWeight: "bold", color: "#555" },
  td: { padding: "12px", borderTop: "1px solid #f0f0f0", fontSize: 14 },
  thumb: { width: 44, height: 44, objectFit: "cover", borderRadius: 6 },
  noThumb: { width: 44, height: 44, background: "#f0ebe3", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#bbb" },
  editBtn: { background: "#007a3d", color: "#fff", border: "none", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 12, marginLeft: 6 },
  delBtn: { background: "#c8102e", color: "#fff", border: "none", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 12 },
  statusSelect: { padding: "6px 10px", borderRadius: 8, border: "1px solid #ddd", fontSize: 13, cursor: "pointer", fontFamily: "inherit", background: "#fff" },
  msg: { textAlign: "center", color: "#999", fontSize: 15, padding: 30 },
};

export default VendorDashboard;