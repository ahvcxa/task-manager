# ✅ Görev Yöneticisi (Task Manager)

Web Geliştirme Eğitimi kapsamında hazırlanmış React JS proje ödevi.

## 📸 Ekran Görüntüsü

> Projeyi çalıştırdıktan sonra ekran görüntüsü buraya eklenecektir.

---

## 🛠 Kullanılan Teknolojiler

- **React JS** — Kullanıcı arayüzü geliştirme
- **Vite** — Hızlı geliştirme ortamı
- **Tailwind CSS** — Stil ve tasarım
- **JavaScript ES6+** — Uygulama mantığı

---

## ⚙️ Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v16 veya üstü)
- npm

### Adımlar

```bash
# 1. Repoyu klonla
git clone https://github.com/KULLANICI_ADI/task-manager.git

# 2. Proje klasörüne gir
cd task-manager

# 3. Bağımlılıkları yükle
npm install

# 4. Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda `http://localhost:5173` adresine git.

---

## 📁 Proje Dosya Yapısı

```
task-manager/
├── public/
├── src/
│   ├── components/       ← Tekrar kullanılabilir componentler
│   │   ├── Navbar.jsx
│   │   ├── TaskCard.jsx
│   │   └── TaskForm.jsx
│   ├── pages/            ← Sayfa componentleri
│   │   ├── HomePage.jsx
│   │   └── AboutPage.jsx
│   ├── interfaces/       ← Veri modelleri ve yardımcı fonksiyonlar
│   │   └── Task.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🔄 CRUD İşlemleri

| İşlem | Açıklama |
|-------|----------|
| ➕ **Ekle** | Yeni görev oluşturma (başlık, açıklama, öncelik) |
| 📋 **Listele** | Görevleri filtreli görüntüleme (hepsi/aktif/tamamlanan) |
| ✏️ **Güncelle** | Mevcut görevi düzenleme |
| 🗑️ **Sil** | Görevi silme (onay ile) |

---

## 🌐 Canlı Demo

🔗 [Netlify Linki](https://YOUR-NETLIFY-URL.netlify.app)

---

## 🚀 Netlify'a Deploy Etme

```bash
# Projeyi build al
npm run build

# dist klasörünü Netlify'a yükle
# ya da GitHub reposu bağlanarak otomatik deploy yapılabilir
```

**Build klasörü:** `dist/`

---

## 👤 Geliştirici

- **İsim:** [Adınız Soyadınız]
- **GitHub:** [@kullanici_adi](https://github.com/kullanici_adi)
- **Eğitim:** Web Geliştirme Bootcamp — 2025
