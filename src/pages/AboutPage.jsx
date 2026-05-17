import React from "react";

// Hakkında sayfası
const AboutPage = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          📌 Proje Hakkında
        </h2>
        <p className="text-gray-500 text-sm mb-6 border-b pb-4">
          Web Geliştirme Eğitimi - JavaScript Proje Ödevi
        </p>

        <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
          <p>
            Bu uygulama, web geliştirme eğitimi kapsamında hazırlanmış bir{" "}
            <strong>Görev Yöneticisi</strong> (Task Manager) projesidir. Proje
            React JS kütüphanesi kullanılarak geliştirilmiş olup Tailwind CSS
            ile stillendirilmiştir.
          </p>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">
              🛠 Kullanılan Teknolojiler
            </h3>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>React JS (v18)</li>
              <li>Vite (geliştirme ortamı)</li>
              <li>Tailwind CSS (v3)</li>
              <li>JavaScript (ES6+)</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">
              ⚙️ Özellikler (CRUD)
            </h3>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>
                <strong>Ekle:</strong> Yeni görev oluşturma (başlık, açıklama,
                öncelik)
              </li>
              <li>
                <strong>Listele:</strong> Tüm görevleri filtreleyerek görüntüleme
              </li>
              <li>
                <strong>Güncelle:</strong> Mevcut görevi düzenleme
              </li>
              <li>
                <strong>Sil:</strong> Görevi kalıcı olarak silme
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-2">
              📁 Proje Yapısı
            </h3>
            <pre className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600 font-mono">
{`src/
├── components/
│   ├── Navbar.jsx
│   ├── TaskCard.jsx
│   └── TaskForm.jsx
├── pages/
│   ├── HomePage.jsx
│   └── AboutPage.jsx
├── interfaces/
│   └── Task.js
├── App.jsx
└── main.jsx`}
            </pre>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t flex gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline"
          >
            🔗 GitHub Reposu
          </a>
          <a
            href="https://netlify.app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm text-green-600 hover:underline"
          >
            🌐 Canlı Demo (Netlify)
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
