import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import API from "../api/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/products/get_products.php")
      .then((res) => {
        if (res.data.success) {
          setProducts(res.data.products);
        } else {
          setError("تعذّر جلب المنتجات");
        }
      })
      .catch(() => setError("خطأ في الاتصال بالخادم"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div dir="rtl" style={styles.page}>
      <header style={styles.header}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
          <Logo size={48} nameColor="#c8102e" />
        </div>
        <p style={styles.tagline}>متاجر فلسطينية في مكان واحد</p>
      </header>

      <section style={styles.banner}>
        <h2 style={styles.bannerTitle}>تراثنا بين يديك</h2>
        <p style={styles.bannerText}>
          اكتشفي منتجات من أجمل المتاجر الفلسطينية
        </p>
      </section>

      <main style={styles.main}>
        <h2 style={styles.sectionTitle}>أحدث المنتجات</h2>

        {loading && <p style={styles.msg}>جاري التحميل...</p>}
        {error && <p style={{ ...styles.msg, color: "red" }}>{error}</p>}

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
                <span style={styles.storeName}>{p.store_name}</span>
                <h3 style={styles.productName}>{p.name}</h3>
                <div style={styles.cardFooter}>
                  <span style={styles.price}>{p.price} ج.م</span>
                  <button style={styles.button}>أضف للسلة</button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh" },
  header: {
    background: "#1a1a1a",
    color: "#fff",
    padding: "20px 40px",
    textAlign: "center",
  },
  tagline: { margin: "6px 0 0", color: "#ccc" },
  banner: {
    background: "linear-gradient(135deg, #c8102e, #7a0c1e)",
    color: "#fff",
    padding: "60px 40px",
    textAlign: "center",
  },
  bannerTitle: { fontSize: 36, margin: 0 },
  bannerText: { fontSize: 18, marginTop: 12 },
  main: { maxWidth: 1100, margin: "0 auto", padding: "40px 20px" },
  sectionTitle: {
    fontSize: 26,
    borderRight: "5px solid #007a3d",
    paddingRight: 12,
    marginBottom: 24,
  },
  msg: { textAlign: "center", fontSize: 16 },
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
  storeName: { fontSize: 12, color: "#007a3d", fontWeight: "bold" },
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

export default Home;