import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password) {
      setError("الرجاء تعبئة الاسم والإيميل وكلمة المرور");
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

    API.post("/auth/register.php", {
      name: form.name,
      email: form.email,
      password: form.password,
      phone: form.phone,
      address: form.address,
    })
      .then((res) => {
        if (res.data.success) {
          login({
            user_id: res.data.user_id,
            name: form.name,
            email: form.email,
          });
          navigate("/");
        } else {
          setError(res.data.message || "تعذّر إنشاء الحساب");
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

  return (
    <div dir="rtl" style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.logo}>غِرزة</h1>
        <h2 style={styles.title}>إنشاء حساب جديد</h2>

        {error && <p style={styles.error}>{error}</p>}

        <label style={styles.label}>الاسم الكامل *</label>
        <input
          style={styles.input}
          placeholder="مثال: سارة أحمد"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
        />

        <label style={styles.label}>البريد الإلكتروني *</label>
        <input
          style={styles.input}
          type="email"
          placeholder="example@mail.com"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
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

        <label style={styles.label}>رقم الجوال</label>
        <input
          style={styles.input}
          placeholder="01012345678"
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
        />

        <label style={styles.label}>العنوان</label>
        <input
          style={styles.input}
          placeholder="المدينة، الدولة"
          value={form.address}
          onChange={(e) => updateField("address", e.target.value)}
        />

        <button style={styles.button} onClick={handleSubmit} disabled={loading}>
          {loading ? "جاري الإنشاء..." : "إنشاء الحساب"}
        </button>

        <p style={styles.footer}>
          عندك حساب؟{" "}
          <Link to="/login" style={styles.link}>سجّلي الدخول</Link>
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
  },
  card: {
    background: "#fff",
    borderRadius: 16,
    padding: 40,
    width: "100%",
    maxWidth: 440,
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },
  logo: { textAlign: "center", color: "#c8102e", fontSize: 34, margin: "0 0 8px" },
  title: { textAlign: "center", fontSize: 22, margin: "0 0 24px", color: "#1a1a1a" },
  error: {
    background: "#ffebee",
    color: "#c62828",
    padding: 12,
    borderRadius: 8,
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
  },
  label: { display: "block", fontSize: 14, fontWeight: "bold", margin: "12px 0 6px" },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: 14,
    background: "#1a1a1a",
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
};

export default Register;