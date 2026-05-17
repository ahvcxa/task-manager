import React, { useState, useEffect } from "react";

// TaskForm componenti - görev ekleme ve güncelleme formu
const TaskForm = ({ onAdd, editingTask, onUpdate, onCancelEdit }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("orta");

  // Eğer düzenleme modundaysak formu doldur
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
    } else {
      // Düzenleme bitti, formu temizle
      setTitle("");
      setDescription("");
      setPriority("orta");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Boş bırakılmasın diye kontrol
    if (title.trim() === "") {
      alert("Lütfen görev başlığı girin!");
      return;
    }

    if (editingTask) {
      // Güncelleme işlemi
      onUpdate(editingTask.id, { title, description, priority });
    } else {
      // Ekleme işlemi
      onAdd(title, description, priority);
    }

    // Formu sıfırla
    setTitle("");
    setDescription("");
    setPriority("orta");
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        {editingTask ? "✏️ Görevi Düzenle" : "➕ Yeni Görev Ekle"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {/* Başlık */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Görev Başlığı *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Örn: Proje ödevini tamamla"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Açıklama */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Açıklama
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Görev hakkında notlar..."
            rows={2}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Öncelik */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Öncelik
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="düşük">🟢 Düşük</option>
            <option value="orta">🟡 Orta</option>
            <option value="yüksek">🔴 Yüksek</option>
          </select>
        </div>

        {/* Butonlar */}
        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {editingTask ? "Güncelle" : "Ekle"}
          </button>

          {editingTask && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              İptal
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
