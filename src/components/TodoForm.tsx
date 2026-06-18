import { useState } from "react";
import type { Priority } from "../interfaces/Todo";

// Bu bileşenin dışarıdan alacağı props'lar:
interface TodoFormProps {
  onAdd: (text: string, priority: Priority) => void;
}

function TodoForm({ onAdd }: TodoFormProps) {
  // Formun kendi iç durumu: yazılan metin ve seçili öncelik
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("orta");

  const handleSubmit = () => {
    if (!text.trim()) return;     // boşsa ekleme
    onAdd(text, priority);        // beyne haber ver: "bunu ekle"
    setText("");                  // formu temizle
    setPriority("orta");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder="Yeni görev ekle..."
        className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
      >
        <option value="düşük">Düşük</option>
        <option value="orta">Orta</option>
        <option value="yüksek">Yüksek</option>
      </select>
      <button
        onClick={handleSubmit}
        className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition hover:bg-blue-700"
      >
        Ekle
      </button>
    </div>
  );
}

export default TodoForm;