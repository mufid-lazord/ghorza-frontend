import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useVendor } from "../context/VendorContext";
import API from "../api/api";

function VendorLogin() {
  const { vendorLogin } = useVendor();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!email || !password) {
      setError("الرجاء إدخال الإيميل وكلمة المرور");
      return;
    }

    setError("");
    setLoading(true);

    API.post("/stores/login_store.php", { email, password })
      .then((res) => {
        if (res.data.success) {
          vendorLogin(res.data.store);
          navigate("/vendor/dashboard");
        } else {
          setError(res.data.message || "بيانات الدخول غير صحيحة");
        }
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          setError("الإيميل أو كلمة المرور غير صحيحة");
        } else if (err.response && err.response.status === 403) {
          setError("متجرك قيد المراجعة من الإدارة");
        } else {
          setError("خطأ في الاتصال بالخادم");
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <div dir="rtl" style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>بوابة التجّار</div>
        <h1 style={styles.logo}>غِرزة</h1>
        <h2 style={styles.title}>دخول المتجر</h2>

        {error && <p style={styles.error}>{error}</p>}

        <label style={styles.label}>البريد الإلكتروني للمتجر</label>
        <input
          style={styles.input}
          type="email"
          placeholder="store@ghorza.ps"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label style={styles.label}>كلمة المرور</label>
        <input
          style={styles.input}
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />

        <button style={styles.button} onClick={handleSubmit} disabled={loading}>
          {loading ? "جاري الدخول..." : "دخول"}
        </button>

        <p style={{ marginTop: 20, fontSize: 14, color: "#666" }}>
          ما عندك متجر؟{" "}
          <Link to="/vendor/register" style={{ color: "#007a3d", fontWeight: "bold", textDecoration: "none" }}>
            سجّلي متجرك
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 50px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    background: "linear-gradient(135deg, #faf7f2, #f0ebe3)",
  },
  card: {
    background: "#fff",
    borderRadius: 16,
    padding: 40,
    width: "100%",
    maxWidth: 400,
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  badge: {
    display: "inline-block",
    background: "#007a3d",
    color: "#fff",
    padding: "4px 16px",
    borderRadius: 20,
    fontSize: 13,
    marginBottom: 16,
  },
  logo: { color: "#c8102e", fontSize: 34, margin: "0 0 8px" },
  title: { fontSize: 20, margin: "0 0 24px", color: "#1a1a1a" },
  error: {
    background: "#ffebee",
    color: "#c62828",
    padding: 12,
    borderRadius: 8,
    fontSize: 14,
    marginBottom: 16,
  },
  label: { display: "block", fontSize: 14, fontWeight: "bold", margin: "14px 0 6px", textAlign: "right" },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    boxSizing: "border-box",
    textAlign: "right",
  },
  button: {
    width: "100%",
    padding: 14,
    background: "#007a3d",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 24,
  },
};

export default VendorLogin;