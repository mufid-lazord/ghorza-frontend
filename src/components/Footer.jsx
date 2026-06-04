import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={styles.footer} dir="rtl">
      <div style={styles.container}>
        <div style={styles.col}>
          <h3 style={styles.logo}>غِرزة</h3>
          <p style={styles.about}>
            منصّة تجمع المتاجر الفلسطينية في مكان واحد، لتوصيل تراثنا لكل بيت.
          </p>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>روابط سريعة</h4>
          <Link to="/" style={styles.link}>الرئيسية</Link>
          <Link to="/categories" style={styles.link}>التصنيفات</Link>
          <Link to="/login" style={styles.link}>حساب الزبون</Link>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>بوابات الدخول</h4>
          <Link to="/vendor/login" style={styles.link}>بوابة التجّار</Link>
          <Link to="/vendor/register" style={styles.link}>سجّل متجرك</Link>
          <Link to="/admin/login" style={styles.adminLink}>لوحة الإدارة</Link>
        </div>
      </div>

      <div style={styles.bottom}>
        <span>© 2026 غِرزة — جميع الحقوق محفوظة</span>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#1a1a1a",
    color: "#fff",
    marginTop: 60,
    fontFamily: "Tahoma, sans-serif",
  },
  container: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "40px 20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 30,
  },
  col: { display: "flex", flexDirection: "column", gap: 10 },
  logo: { color: "#c8102e", fontSize: 26, margin: 0 },
  about: { color: "#aaa", fontSize: 14, lineHeight: 1.7, margin: 0 },
  colTitle: {
    fontSize: 16,
    margin: "0 0 6px",
    borderRight: "3px solid #007a3d",
    paddingRight: 8,
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    fontSize: 14,
  },
  adminLink: {
    color: "#888",
    textDecoration: "none",
    fontSize: 14,
  },
  bottom: {
    borderTop: "1px solid #333",
    textAlign: "center",
    padding: "16px",
    color: "#888",
    fontSize: 13,
  },
};

export default Footer;