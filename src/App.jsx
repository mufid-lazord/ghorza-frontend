import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { CartProvider, useCart } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { VendorProvider } from "./context/VendorContext";
import { AdminProvider } from "./context/AdminContext";
import Footer from "./components/Footer";
import Logo from "./components/Logo";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import ProductDetails from "./pages/ProductDetails";
import StorePage from "./pages/StorePage";
import Cart from "./pages/Cart";
import MyOrders from "./pages/MyOrders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VendorLogin from "./pages/VendorLogin";
import VendorRegister from "./pages/VendorRegister";
import VendorDashboard from "./pages/VendorDashboard";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function NavBar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav style={navStyles.nav} dir="rtl">
      <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <Logo size={30} nameColor="#fff" />
      </Link>
      <Link to="/categories" style={navStyles.link}>التصنيفات</Link>

      <div style={{ flex: 1 }}></div>

      <div style={navStyles.right}>
        {user ? (
          <span style={navStyles.welcome}>أهلاً، {user.name}</span>
        ) : null}

        {user ? (
          <Link to="/my-orders" style={navStyles.link}>طلباتي</Link>
        ) : (
          <Link to="/login" style={navStyles.link}>تسجيل الدخول</Link>
        )}

        <Link to="/cart" style={navStyles.cartLink}>
          🛒 السلة
          {totalItems > 0 && (
            <span style={navStyles.badge}>{totalItems}</span>
          )}
        </Link>

        {user && (
          <button style={navStyles.logoutBtn} onClick={logout}>
            خروج
          </button>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <AdminProvider>
      <AuthProvider>
        <VendorProvider>
          <CartProvider>
            <BrowserRouter>
              <NavBar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/store/:id" element={<StorePage />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/vendor/login" element={<VendorLogin />} />
                <Route path="/vendor/register" element={<VendorRegister />} />
                <Route path="/vendor/dashboard" element={<VendorDashboard />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Routes>
              <Footer />
            </BrowserRouter>
          </CartProvider>
        </VendorProvider>
      </AuthProvider>
    </AdminProvider>
  );
}

const navStyles = {
  nav: {
    background: "#007a3d",
    padding: "12px 40px",
    display: "flex",
    gap: 24,
    alignItems: "center",
    fontFamily: "Tahoma, sans-serif",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: 15,
    fontWeight: "bold",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 20,
  },
  welcome: { color: "#fff", fontSize: 14 },
  logoutBtn: {
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    border: "none",
    padding: "6px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 13,
  },
  cartLink: {
    color: "#fff",
    textDecoration: "none",
    fontSize: 15,
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  badge: {
    background: "#c8102e",
    color: "#fff",
    borderRadius: "50%",
    width: 22,
    height: 22,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
  },
};

export default App;