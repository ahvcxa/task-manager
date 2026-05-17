import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";

// Ana uygulama componenti
// React Router yerine basit state ile sayfa geçişi yaptım
function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Sayfa içeriği */}
      <main>
        {activePage === "home" && <HomePage />}
        {activePage === "about" && <AboutPage />}
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-6 mt-4">
        <p>© 2025 Görev Yöneticisi — Web Geliştirme Proje Ödevi</p>
      </footer>
    </div>
  );
}

export default App;
