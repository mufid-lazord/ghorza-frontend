import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/api";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/products/get_product.php", { params: { product_id: id } })
      .then((res) => {
        if (res.data.success) {
          setProduct(res.data.product);
        } else {
          setError("المنتج غير موجود");
        }
      })
      .catch(() => setError("خطأ في الاتصال بالخادم"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={styles.msg} dir="rtl">جاري التحميل...</p>;
  if (error) return <p style={{ ...styles.msg, color: "red" }} dir="rtl">{error}</p>;

  return (
    <div dir="rtl" style={styles.page}>
      <div style={styles.container}>
        <div style={styles.imageBox}>
          {product.image ? (
            <img src={product.image} alt={product.name} style={styles.image}
              onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
          ) : null}
          <span style={{ ...styles.noImage, display: product.image ? "none" : "flex" }}>
            صورة المنتج
          </span>
        </div>

        <div style={styles.details}>
          <Link to={`/store/${product.store_id}`} style={styles.storeLink}>
            {product.store_name}
          </Link>
          <h1 style={styles.name}>{product.name}</h1>
          <span style={styles.category}>{product.category_name}</span>

          <div style={styles.price}>{product.price} ج.م</div>

          <div style={styles.attrs}>
            {product.color && (
              <div style={styles.attr}>
                <span style={styles.attrLabel}>اللون:</span> {product.color}
              </div>
            )}
            {product.size && (
              <div style={styles.attr}>
                <span style={styles.attrLabel}>المقاس:</span> {product.size}
              </div>
            )}
            <div style={styles.attr}>
              <span style={styles.attrLabel}>المتوفر:</span>{" "}
              {product.stock > 0 ? `${product.stock} قطعة` : "غير متوفر"}
            </div>
          </div>

          <button
            style={styles.button}
            disabled={product.stock <= 0}
            onClick={() => {
              addToCart(product);
              setAdded(true);
              setTimeout(() => setAdded(false), 2000);
            }}
          >
            {product.stock <= 0
              ? "نفذت الكمية"
              : added
              ? "تمت الإضافة ✓"
              : "أضف للسلة"}
          </button>

          {product.store_description && (
            <div style={styles.storeBox}>
              <h3 style={styles.storeBoxTitle}>عن المتجر</h3>
              <p style={styles.storeDesc}>{product.store_description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", padding: 20 },
  msg: { textAlign: "center", fontSize: 18, padding: 60 },
  container: {
    maxWidth: 1000,
    margin: "0 auto",
    background: "#fff",
    borderRadius: 16,
    display: "flex",
    gap: 32,
    padding: 32,
    boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
    flexWrap: "wrap",
  },
  imageBox: {
    flex: "1 1 320px",
    minHeight: 360,
    background: "#f0ebe3",
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 },
  noImage: { color: "#999", fontSize: 16, alignItems: "center", justifyContent: "center", width: "100%", height: "100%" },
  details: { flex: "1 1 320px" },
  storeLink: {
    color: "#007a3d",
    fontWeight: "bold",
    fontSize: 14,
    textDecoration: "none",
  },
  name: { fontSize: 28, margin: "8px 0" },
  category: { fontSize: 13, color: "#999" },
  price: { fontSize: 30, fontWeight: "bold", color: "#c8102e", margin: "20px 0" },
  attrs: {
    borderTop: "1px solid #eee",
    borderBottom: "1px solid #eee",
    padding: "16px 0",
    margin: "16px 0",
  },
  attr: { fontSize: 15, margin: "8px 0" },
  attrLabel: { fontWeight: "bold", color: "#555" },
  button: {
    background: "#1a1a1a",
    color: "#fff",
    border: "none",
    padding: "14px 32px",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 16,
    width: "100%",
    marginTop: 8,
  },
  storeBox: { marginTop: 24, background: "#faf7f2", borderRadius: 10, padding: 16 },
  storeBoxTitle: {
    margin: "0 0 8px",
    fontSize: 16,
    borderRight: "4px solid #007a3d",
    paddingRight: 8,
  },
  storeDesc: { margin: 0, fontSize: 14, color: "#666", lineHeight: 1.6 },
};

export default ProductDetails;