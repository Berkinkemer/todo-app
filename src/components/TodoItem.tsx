import { useState } from "react";
import type { Todo, Priority } from "../interfaces/Todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string, priority: Priority) => void;
}

// Önceliğe göre renkli rozet stili
const priorityStyles: Record<Priority, string> = {
  "düşük": "bg-green-100 text-green-700",
  "orta": "bg-yellow-100 text-yellow-700",
  "yüksek": "bg-red-100 text-red-700",
};

function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  // Bu satır düzenleme modunda mı?
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);

  const handleSave = () => {
    if (!editText.trim()) return;
    onUpdate(todo.id, editText, editPriority);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);          // değişiklikleri geri al
    setEditPriority(todo.priority);
    setIsEditing(false);
  };

  // --- DÜZENLEME MODU ---
  if (isEditing) {
    return (
      <div className="flex flex-col gap-2 rounded-lg border border-blue-300 bg-blue-50 p-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 focus:border-blue-500 focus:outline-none"
        />
        <select
          value={editPriority}
          onChange={(e) => setEditPriority(e.target.value as Priority)}
          className="rounded-md border border-gray-300 px-2 py-1.5"
        >
          <option value="düşük">Düşük</option>
          <option value="orta">Orta</option>
          <option value="yüksek">Yüksek</option>
        </select>
        <div className="flex gap-2">
          <button onClick={handleSave} className="rounded-md bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700">
            Kaydet
          </button>
          <button onClick={handleCancel} className="rounded-md bg-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-400">
            İptal
          </button>
        </div>
      </div>
    );
  }

  // --- NORMAL GÖRÜNÜM ---
  return (
    <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-5 w-5 cursor-pointer accent-blue-600"
      />
      <span className={`flex-1 ${todo.completed ? "text-gray-400 line-through" : "text-gray-800"}`}>
        {todo.text}
      </span>
      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityStyles[todo.priority]}`}>
        {todo.priority}
      </span>
      <button onClick={() => setIsEditing(true)} className="rounded-md px-2 py-1 text-sm text-blue-600 hover:bg-blue-50">
        Düzenle
      </button>
      <button onClick={() => onDelete(todo.id)} className="rounded-md px-2 py-1 text-sm text-red-600 hover:bg-red-50">
        Sil
      </button>
    </div>
  );
}

export default TodoItem;