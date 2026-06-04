import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";
import API from "../api/api";

function AdminDashboard() {
  const { admin, adminLogout } = useAdmin();
  const navigate = useNavigate();

  const [tab, setTab] = useState("stores");
  const [stores, setStores] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    if (!admin) {
      navigate("/admin/login");
    }
  }, [admin, navigate]);

  const loadStores = () => {
    setLoading(true);
    API.get("/admin/get_all_stores.php")
      .then((res) => {
        if (res.data.success) setStores(res.data.stores);
      })
      .finally(() => setLoading(false));
  };

  const loadCategories = () => {
    setLoading(true);
    API.get("/products/get_categories.php")
      .then((res) => {
        if (res.data.success) setCategories(res.data.categories);
      })
      .finally(() => setLoading(false));
  };

  const loadStats = () => {
    setLoading(true);
    API.get("/admin/get_stats.php")
      .then((res) => {
        if (res.data.success) setStats(res.data.stats);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!admin) return;
    if (tab === "stores") loadStores();
    if (tab === "categories") loadCategories();
    if (tab === "stats") loadStats();
  }, [tab, admin]);

  const changeStatus = (storeId, status) => {
    API.post("/admin/update_store_status.php", { store_id: storeId, status })
      .then((res) => {
        if (res.data.success) loadStores();
      });
  };

  const addCategory = () => {
    if (!newCategory.trim()) return;
    API.post("/admin/add_category.php", { category_name: newCategory })
      .then((res) => {
        if (res.data.success) {
          setNewCategory("");
          loadCategories();
        } else {
          alert(res.data.message);
        }
      })
      .catch(() => alert("هذا التصنيف موجود بالفعل"));
  };

  const deleteCategory = (id) => {
    if (!window.confirm("هل أنت متأكدة من حذف هذا التصنيف؟")) return;
    API.post("/admin/delete_category.php", { category_id: id })
      .then((res) => {
        if (res.data.success) loadCategories();
        else alert(res.data.message);
      })
      .catch(() => alert("تعذّر الحذف، قد يكون فيه منتجات مرتبطة بهذا التصنيف"));
  };

  if (!admin) return null;

  const statusLabel = (s) =>
    s === "approved" ? "معتمد" : s === "pending" ? "قيد المراجعة" : "مرفوض";
  const statusColor = (s) =>
    s === "approved" ? "#e8f5e9" : s === "pending" ? "#fff3e0" : "#ffebee";
  const statusText = (s) =>
    s === "approved" ? "#2e7d32" : s === "pending" ? "#e65100" : "#c62828";

  return (
    <div dir="rtl" style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>لوحة الإدارة</h1>
          <span style={styles.subtitle}>أهلاً، {admin.name}</span>
        </div>
        <button style={styles.logoutBtn} onClick={() => { adminLogout(); navigate("/"); }}>
          تسجيل الخروج
        </button>
      </header>

      <div style={styles.tabs}>
        <button style={{ ...styles.tab, ...(tab === "stores" ? styles.activeTab : {}) }}
          onClick={() => setTab("stores")}>المتاجر</button>
        <button style={{ ...styles.tab, ...(tab === "categories" ? styles.activeTab : {}) }}
          onClick={() => setTab("categories")}>التصنيفات</button>
        <button style={{ ...styles.tab, ...(tab === "stats" ? styles.activeTab : {}) }}
          onClick={() => setTab("stats")}>الإحصائيات</button>
      </div>

      <main style={styles.main}>
        {/* تبويب المتاجر */}
        {tab === "stores" && (
          <>
            <h2 style={styles.sectionTitle}>كل المتاجر ({stores.length})</h2>
            {loading ? <p style={styles.msg}>جاري التحميل...</p> : (
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>المتجر</th>
                      <th style={styles.th}>الإيميل</th>
                      <th style={styles.th}>المنتجات</th>
                      <th style={styles.th}>الحالة</th>
                      <th style={styles.th}>إجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stores.map((s) => (
                      <tr key={s.store_id}>
                        <td style={styles.td}>{s.store_name}</td>
                        <td style={styles.td}>{s.vendor_email}</td>
                        <td style={styles.td}>{s.product_count}</td>
                        <td style={styles.td}>
                          <span style={{ ...styles.badge, background: statusColor(s.status), color: statusText(s.status) }}>
                            {statusLabel(s.status)}
                          </span>
                        </td>
                        <td style={styles.td}>
                          {s.status !== "approved" && (
                            <button style={styles.approveBtn} onClick={() => changeStatus(s.store_id, "approved")}>
                              موافقة
                            </button>
                          )}
                          {s.status !== "rejected" && (
                            <button style={styles.rejectBtn} onClick={() => changeStatus(s.store_id, "rejected")}>
                              رفض
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* تبويب التصنيفات */}
        {tab === "categories" && (
          <>
            <h2 style={styles.sectionTitle}>التصنيفات ({categories.length})</h2>
            <div style={styles.addRow}>
              <input
                style={styles.addInput}
                placeholder="اسم التصنيف الجديد"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCategory()}
              />
              <button style={styles.addBtn} onClick={addCategory}>+ إضافة</button>
            </div>
            {loading ? <p style={styles.msg}>جاري التحميل...</p> : (
              <div style={styles.catGrid}>
                {categories.map((c) => (
                  <div key={c.category_id} style={styles.catCard}>
                    <span>{c.category_name}</span>
                    <button style={styles.catDelBtn} onClick={() => deleteCategory(c.category_id)}>
                      حذف
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* تبويب الإحصائيات */}
        {tab === "stats" && (
          <>
            <h2 style={styles.sectionTitle}>إحصائيات المنصّة</h2>
            {loading || !stats ? <p style={styles.msg}>جاري التحميل...</p> : (
              <div style={styles.statsGrid}>
                <div style={{ ...styles.statCard, borderColor: "#007a3d" }}>
                  <span style={styles.statNum}>{stats.stores_total}</span>
                  <span style={styles.statLabel}>إجمالي المتاجر</span>
                </div>
                <div style={{ ...styles.statCard, borderColor: "#e65100" }}>
                  <span style={styles.statNum}>{stats.stores_pending}</span>
                  <span style={styles.statLabel}>متاجر قيد المراجعة</span>
                </div>
                <div style={{ ...styles.statCard, borderColor: "#007a3d" }}>
                  <span style={styles.statNum}>{stats.stores_approved}</span>
                  <span style={styles.statLabel}>متاجر معتمدة</span>
                </div>
                <div style={{ ...styles.statCard, borderColor: "#c8102e" }}>
                  <span style={styles.statNum}>{stats.products}</span>
                  <span style={styles.statLabel}>المنتجات</span>
                </div>
                <div style={{ ...styles.statCard, borderColor: "#1a1a1a" }}>
                  <span style={styles.statNum}>{stats.users}</span>
                  <span style={styles.statLabel}>المستخدمون</span>
                </div>
                <div style={{ ...styles.statCard, borderColor: "#007a3d" }}>
                  <span style={styles.statNum}>{stats.orders}</span>
                  <span style={styles.statLabel}>الطلبات</span>
                </div>
                <div style={{ ...styles.statCard, borderColor: "#c8102e", gridColumn: "1 / -1" }}>
                  <span style={styles.statNum}>{Number(stats.revenue).toFixed(2)} ج.م</span>
                  <span style={styles.statLabel}>إجمالي المبيعات</span>
                </div>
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
  header: { background: "#1a1a1a", color: "#fff", padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 },
  title: { margin: 0, fontSize: 24, color: "#fff" },
  subtitle: { fontSize: 13, color: "#aaa" },
  logoutBtn: { background: "rgba(255,255,255,0.15)", color: "#fff", border: "none", padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13 },
  tabs: { display: "flex", gap: 4, padding: "0 40px", background: "#1a1a1a", flexWrap: "wrap" },
  tab: { background: "transparent", color: "#aaa", border: "none", padding: "14px 28px", cursor: "pointer", fontSize: 15, fontWeight: "bold", borderBottom: "3px solid transparent" },
  activeTab: { color: "#fff", borderBottom: "3px solid #c8102e" },
  main: { maxWidth: 1100, margin: "0 auto", padding: "30px 20px" },
  sectionTitle: { fontSize: 22, marginTop: 0, marginBottom: 20, borderRight: "5px solid #007a3d", paddingRight: 12 },
  msg: { textAlign: "center", color: "#999", fontSize: 15, padding: 30 },
  tableWrap: { background: "#fff", borderRadius: 12, overflow: "auto", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
  table: { width: "100%", borderCollapse: "collapse", minWidth: 600 },
  th: { background: "#f0ebe3", padding: "14px 12px", textAlign: "right", fontSize: 13, fontWeight: "bold", color: "#555" },
  td: { padding: "12px", borderTop: "1px solid #f0f0f0", fontSize: 14 },
  badge: { padding: "4px 12px", borderRadius: 12, fontSize: 12, fontWeight: "bold" },
  approveBtn: { background: "#007a3d", color: "#fff", border: "none", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 12, marginLeft: 6 },
  rejectBtn: { background: "#c8102e", color: "#fff", border: "none", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 12 },
  addRow: { display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" },
  addInput: { flex: 1, minWidth: 200, padding: "10px 14px", borderRadius: 8, border: "1px solid #ddd", fontSize: 14 },
  addBtn: { background: "#007a3d", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: "bold" },
  catGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 },
  catCard: { background: "#fff", borderRadius: 10, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", fontSize: 15, fontWeight: "bold" },
  catDelBtn: { background: "transparent", color: "#c8102e", border: "1px solid #c8102e", padding: "4px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12 },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 },
  statCard: { background: "#fff", borderRadius: 12, padding: 24, textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", borderTop: "4px solid #007a3d", display: "flex", flexDirection: "column", gap: 8 },
  statNum: { fontSize: 32, fontWeight: "bold", color: "#1a1a1a" },
  statLabel: { fontSize: 13, color: "#777" },
};

export default AdminDashboard;