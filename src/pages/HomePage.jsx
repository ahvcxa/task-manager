import React, { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import { createTask } from "../interfaces/Task";

// Ana sayfa - tüm CRUD işlemleri burada yapılıyor
const HomePage = () => {
  // State tanımlamaları
  const [tasks, setTasks] = useState([
    // Örnek başlangıç verileri
    {
      id: 1,
      title: "React projesini tamamla",
      description: "Web geliştirme ödevi için görev yöneticisi yapılacak",
      priority: "yüksek",
      completed: false,
      createdAt: "13.05.2025",
    },
    {
      id: 2,
      title: "Tailwind CSS öğren",
      description: "Tailwind utility classlarını öğren ve pratik yap",
      priority: "orta",
      completed: true,
      createdAt: "12.05.2025",
    },
    {
      id: 3,
      title: "GitHub'a yükle",
      description: "Projeyi public repo olarak yükle",
      priority: "düşük",
      completed: false,
      createdAt: "13.05.2025",
    },
  ]);

  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("hepsi"); // hepsi, aktif, tamamlanan

  // ---- EKLE işlemi ----
  const handleAddTask = (title, description, priority) => {
    const newTask = createTask(title, description, priority);
    setTasks([...tasks, newTask]);
  };

  // ---- SİL işlemi ----
  const handleDeleteTask = (id) => {
    const onay = window.confirm("Bu görevi silmek istediğinize emin misiniz?");
    if (onay) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  // ---- GÜNCELLE işlemi ----
  const handleUpdateTask = (id, updatedFields) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, ...updatedFields } : task
      )
    );
    setEditingTask(null); // düzenleme modunu kapat
  };

  // Düzenleme moduna geç
  const handleEditTask = (task) => {
    setEditingTask(task);
    // Forma scroll et
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Düzenlemeyi iptal et
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Tamamlandı toggle
  const handleToggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // ---- LİSTELEME - filtreleme ----
  const filteredTasks = tasks.filter((task) => {
    if (filter === "aktif") return !task.completed;
    if (filter === "tamamlanan") return task.completed;
    return true; // hepsi
  });

  // İstatistikler
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const activeTasks = totalTasks - completedTasks;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* İstatistik kartları */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-blue-600">{totalTasks}</p>
          <p className="text-sm text-blue-500 mt-1">Toplam Görev</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-orange-500">{activeTasks}</p>
          <p className="text-sm text-orange-400 mt-1">Bekleyen</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-green-600">{completedTasks}</p>
          <p className="text-sm text-green-500 mt-1">Tamamlanan</p>
        </div>
      </div>

      {/* Form componenti */}
      <TaskForm
        onAdd={handleAddTask}
        editingTask={editingTask}
        onUpdate={handleUpdateTask}
        onCancelEdit={handleCancelEdit}
      />

      {/* Filtre butonları */}
      <div className="flex gap-2 mb-4">
        {["hepsi", "aktif", "tamamlanan"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span className="ml-auto text-sm text-gray-400 self-center">
          {filteredTasks.length} görev gösteriliyor
        </span>
      </div>

      {/* Görev listesi */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-3">📋</p>
          <p className="text-lg font-medium">Henüz görev yok</p>
          <p className="text-sm mt-1">Yukarıdan yeni görev ekleyebilirsiniz.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDeleteTask}
              onEdit={handleEditTask}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
