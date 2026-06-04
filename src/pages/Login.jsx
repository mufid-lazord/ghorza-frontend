import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

function Login() {
  const { login } = useAuth();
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

    API.post("/auth/login.php", { email, password })
      .then((res) => {
        if (res.data.success) {
          login(res.data.user);
          navigate("/");
        } else {
          setError(res.data.message || "بيانات الدخول غير صحيحة");
        }
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          setError("الإيميل أو كلمة المرور غير صحيحة");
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
        <h2 style={styles.title}>تسجيل الدخول</h2>

        {error && <p style={styles.error}>{error}</p>}

        <label style={styles.label}>البريد الإلكتروني</label>
        <input
          style={styles.input}
          type="email"
          placeholder="example@mail.com"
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
          {loading ? "جاري الدخول..." : "تسجيل الدخول"}
        </button>

        <p style={styles.footer}>
          ما عندك حساب؟{" "}
          <Link to="/register" style={styles.link}>أنشئي حساب</Link>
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
    maxWidth: 400,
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
  label: { display: "block", fontSize: 14, fontWeight: "bold", margin: "14px 0 6px" },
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

export default Login;