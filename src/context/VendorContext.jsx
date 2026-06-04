import { createContext, useContext, useState, useEffect } from "react";

const VendorContext = createContext();

export function VendorProvider({ children }) {
  const [vendor, setVendor] = useState(() => {
    const saved = localStorage.getItem("ghorza_vendor");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (vendor) {
      localStorage.setItem("ghorza_vendor", JSON.stringify(vendor));
    } else {
      localStorage.removeItem("ghorza_vendor");
    }
  }, [vendor]);

  const vendorLogin = (storeData) => setVendor(storeData);
  const vendorLogout = () => setVendor(null);

  return (
    <VendorContext.Provider value={{ vendor, vendorLogin, vendorLogout }}>
      {children}
    </VendorContext.Provider>
  );
}

export function useVendor() {
  return useContext(VendorContext);
}