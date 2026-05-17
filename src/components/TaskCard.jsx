import React from "react";
import { getPriorityColor } from "../interfaces/Task";

// TaskCard componenti - tek bir görevi göstermek için
const TaskCard = ({ task, onDelete, onEdit, onToggleComplete }) => {
  const priorityStyle = getPriorityColor(task.priority);

  return (
    <div
      className={`bg-white border rounded-xl p-4 shadow-sm transition-all hover:shadow-md ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        {/* Sol taraf - checkbox ve içerik */}
        <div className="flex items-start gap-3 flex-1">
          {/* Tamamlandı checkbox */}
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
          />

          <div className="flex-1">
            {/* Başlık */}
            <h3
              className={`font-semibold text-gray-800 ${
                task.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </h3>

            {/* Açıklama */}
            {task.description && (
              <p className="text-sm text-gray-500 mt-1">{task.description}</p>
            )}

            {/* Alt bilgi */}
            <div className="flex items-center gap-2 mt-2">
              <span
                className={`text-xs px-2 py-0.5 rounded-full border font-medium ${priorityStyle}`}
              >
                {task.priority}
              </span>
              <span className="text-xs text-gray-400">📅 {task.createdAt}</span>
            </div>
          </div>
        </div>

        {/* Sağ taraf - action butonları */}
        <div className="flex gap-1 shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
            title="Düzenle"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Sil"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
