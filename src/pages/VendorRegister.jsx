import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

function VendorRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    store_name: "",
    vendor_email: "",
    password: "",
    confirmPassword: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form.store_name || !form.vendor_email || !form.password) {
      setError("الرجاء تعبئة اسم المتجر والإيميل وكلمة المرور");
      return;
    }
    if (form.password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    setError("");
    setLoading(true);

    API.post("/stores/register_store.php", {
      store_name: form.store_name,
      vendor_email: form.vendor_email,
      password: form.password,
      description: form.description,
    })
      .then((res) => {
        if (res.data.success) {
          setSuccess(res.data.message);
          setTimeout(() => navigate("/vendor/login"), 3000);
        } else {
          setError(res.data.message || "تعذّر تسجيل المتجر");
        }
      })
      .catch((err) => {
        if (err.response && err.response.status === 409) {
          setError("هذا الإيميل مستخدم بالفعل");
        } else {
          setError("خطأ في الاتصال بالخادم");
        }
      })
      .finally(() => setLoading(false));
  };

  if (success) {
    return (
      <div dir="rtl" style={styles.page}>
        <div style={styles.card}>
          <div style={styles.successBox}>
            <h2 style={styles.successTitle}>✓ تم التسجيل بنجاح</h2>
            <p style={styles.successText}>{success}</p>
            <p style={styles.redirect}>جاري تحويلك لصفحة الدخول...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>انضمّي كتاجر</div>
        <h1 style={styles.logo}>غِرزة</h1>
        <h2 style={styles.title}>تسجيل متجر جديد</h2>

        {error && <p style={styles.error}>{error}</p>}

        <label style={styles.label}>اسم المتجر *</label>
        <input
          style={styles.input}
          placeholder="مثال: تطريز فلسطين"
          value={form.store_name}
          onChange={(e) => updateField("store_name", e.target.value)}
        />

        <label style={styles.label}>البريد الإلكتروني *</label>
        <input
          style={styles.input}
          type="email"
          placeholder="store@example.com"
          value={form.vendor_email}
          onChange={(e) => updateField("vendor_email", e.target.value)}
        />

        <label style={styles.label}>كلمة المرور *</label>
        <input
          style={styles.input}
          type="password"
          placeholder="6 أحرف على الأقل"
          value={form.password}
          onChange={(e) => updateField("password", e.target.value)}
        />

        <label style={styles.label}>تأكيد كلمة المرور *</label>
        <input
          style={styles.input}
          type="password"
          placeholder="أعيدي كتابة كلمة المرور"
          value={form.confirmPassword}
          onChange={(e) => updateField("confirmPassword", e.target.value)}
        />

        <label style={styles.label}>وصف المتجر</label>
        <textarea
          style={{ ...styles.input, minHeight: 70, resize: "vertical" }}
          placeholder="نبذة عن متجرك ومنتجاتك..."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
        />

        <button style={styles.button} onClick={handleSubmit} disabled={loading}>
          {loading ? "جاري التسجيل..." : "تسجيل المتجر"}
        </button>

        <p style={styles.footer}>
          عندك متجر مسجّل؟{" "}
          <Link to="/vendor/login" style={styles.link}>سجّلي الدخول</Link>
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
    maxWidth: 440,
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
  label: { display: "block", fontSize: 14, fontWeight: "bold", margin: "12px 0 6px", textAlign: "right" },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    boxSizing: "border-box",
    textAlign: "right",
    fontFamily: "inherit",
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
  footer: { textAlign: "center", marginTop: 20, fontSize: 14, color: "#666" },
  link: { color: "#007a3d", fontWeight: "bold", textDecoration: "none" },
  successBox: { padding: "20px 0" },
  successTitle: { color: "#2e7d32", fontSize: 24, margin: "0 0 16px" },
  successText: { fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 16 },
  redirect: { fontSize: 13, color: "#999" },
};

export default VendorRegister;