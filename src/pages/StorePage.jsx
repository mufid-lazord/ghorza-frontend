import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/api";

function StorePage() {
  const { id } = useParams();

  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/stores/get_store.php", { params: { store_id: id } })
      .then((res) => {
        if (res.data.success) {
          setStore(res.data.store);
          setProducts(res.data.products);
        } else {
          setError("المتجر غير موجود");
        }
      })
      .catch(() => setError("خطأ في الاتصال بالخادم"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={styles.msg} dir="rtl">جاري التحميل...</p>;
  if (error) return <p style={{ ...styles.msg, color: "red" }} dir="rtl">{error}</p>;

  return (
    <div dir="rtl" style={styles.page}>
      <section style={styles.storeHeader}>
        <div style={styles.logoBox}>
          {store.logo ? (
            <img src={store.logo} alt={store.store_name} style={styles.logo} />
          ) : (
            <span style={styles.logoPlaceholder}>
              {store.store_name.charAt(0)}
            </span>
          )}
        </div>
        <h1 style={styles.storeName}>{store.store_name}</h1>
        {store.description && (
          <p style={styles.storeDescription}>{store.description}</p>
        )}
        <div style={styles.badge}>{products.length} منتج</div>
      </section>

      <main style={styles.main}>
        <h2 style={styles.sectionTitle}>منتجات المتجر</h2>

        {products.length === 0 ? (
          <p style={styles.empty}>لا توجد منتجات في هذا المتجر حالياً</p>
        ) : (
          <div className="ghorza-grid">
            {products.map((p) => (
              <Link
                key={p.product_id}
                to={`/product/${p.product_id}`}
                className="ghorza-card"
              >
                <div style={styles.imageBox}>
                  {p.image ? (
                    <img src={p.image} alt={p.name} style={styles.image}
                      onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                  ) : null}
                  <span style={{ ...styles.noImage, display: p.image ? "none" : "flex" }}>
                    صورة المنتج
                  </span>
                </div>
                <div style={styles.cardBody}>
                  <span style={styles.cat}>{p.category_name}</span>
                  <h3 style={styles.productName}>{p.name}</h3>
                  <div style={styles.cardFooter}>
                    <span style={styles.price}>{p.price} ج.م</span>
                    <button style={styles.button}>عرض</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh" },
  msg: { textAlign: "center", fontSize: 18, padding: 60 },
  storeHeader: {
    background: "linear-gradient(135deg, #007a3d, #005a2d)",
    color: "#fff",
    padding: "50px 40px",
    textAlign: "center",
  },
  logoBox: {
    width: 100,
    height: 100,
    margin: "0 auto 20px",
    background: "#fff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    overflow: "hidden",
  },
  logo: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" },
  logoPlaceholder: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#007a3d",
  },
  storeName: { fontSize: 36, margin: "0 0 10px" },
  storeDescription: { fontSize: 16, opacity: 0.95, maxWidth: 600, margin: "0 auto" },
  badge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.2)",
    padding: "6px 18px",
    borderRadius: 20,
    marginTop: 16,
    fontSize: 14,
  },
  main: { maxWidth: 1100, margin: "0 auto", padding: "40px 20px" },
  sectionTitle: {
    fontSize: 24,
    borderRight: "5px solid #c8102e",
    paddingRight: 12,
    marginBottom: 24,
  },
  empty: { textAlign: "center", color: "#999", fontSize: 16, padding: 40 },
  imageBox: {
    height: 200,
    background: "#f0ebe3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%", objectFit: "cover" },
  noImage: { color: "#999", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" },
  cardBody: { padding: 16 },
  cat: { fontSize: 11, color: "#999" },
  productName: { fontSize: 16, margin: "6px 0 12px" },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: { fontSize: 18, fontWeight: "bold", color: "#c8102e" },
  button: {
    background: "#1a1a1a",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: 8,
    cursor: "pointer",
  },
};

export default StorePage;