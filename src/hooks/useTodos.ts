import { useState, useEffect } from "react";
import type { Todo, Priority } from "../interfaces/Todo";

// LocalStorage'da verimizi sakladığımız anahtarın adı
const STORAGE_KEY = "todo-app-data";

export function useTodos() {
  // 1) BAŞLANGIÇ: Uygulama açılırken LocalStorage'dan kayıtlı görevleri oku.
  //    try/catch ile koruyoruz: veri bozuksa uygulama çökmesin, boş liste dönsün.
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Todo[]) : [];
    } catch (error) {
      console.error("Kayıtlı görevler okunamadı:", error);
      return [];
    }
  });

  // 2) KAYDET: todos her değiştiğinde otomatik olarak LocalStorage'a yaz.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error("Görevler kaydedilemedi:", error);
    }
  }, [todos]);

  // --- CRUD İŞLEMLERİ ---

  // EKLE: yeni bir görev oluştur ve listenin başına koy
  const addTodo = (text: string, priority: Priority) => {
    const trimmed = text.trim();
    if (!trimmed) return; // boş görev eklemeyi engelle

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  // GÜNCELLE: bir görevin metnini ve önceliğini değiştir
  const updateTodo = (id: string, text: string, priority: Priority) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: trimmed, priority } : todo
      )
    );
  };

  // TAMAMLANDI durumunu değiştir (güncellemenin özel bir hali)
  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // SİL: id'si eşleşen görevi listeden çıkar
  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Bileşenlerin kullanacağı her şeyi dışa ver
  return { todos, addTodo, updateTodo, toggleTodo, deleteTodo };
}