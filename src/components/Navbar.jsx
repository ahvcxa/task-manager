import React from "react";

// Navbar componenti - sayfalar arası geçiş için
const Navbar = ({ activePage, setActivePage }) => {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✅</span>
          <h1 className="text-xl font-bold">Görev Yöneticisi</h1>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setActivePage("home")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activePage === "home"
                ? "bg-white text-blue-600"
                : "hover:bg-blue-500"
            }`}
          >
            Ana Sayfa
          </button>
          <button
            onClick={() => setActivePage("about")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activePage === "about"
                ? "bg-white text-blue-600"
                : "hover:bg-blue-500"
            }`}
          >
            Hakkında
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
