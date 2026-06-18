import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";
import FilterBar from "../components/FilterBar";
import type { FilterType } from "../components/FilterBar";

function HomePage() {
  
  const { todos, addTodo, updateTodo, toggleTodo, deleteTodo } = useTodos();
  const [filter, setFilter] = useState<FilterType>("tümü");

  // Seçili filtreye göre gösterilecek görevleri süz
  const visibleTodos = todos.filter((todo) => {
    if (filter === "aktif") return !todo.completed;
    if (filter === "tamamlanan") return todo.completed;
    return true; // "tümü"
  });

  // Tamamlanmamış görev sayısı
  const remainingCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="mx-auto max-w-2xl px-4">
        <h1 className="mb-1 text-3xl font-bold text-gray-800">📝 Görev Listem</h1>
        <p className="mb-6 text-gray-500">Yapılacakları ekle, düzenle ve tamamla.</p>

        {/* EKLEME formu */}
        <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
          <TodoForm onAdd={addTodo} />
        </div>

        {/* FİLTRE çubuğu */}
        <div className="mb-4">
          <FilterBar filter={filter} onChange={setFilter} remainingCount={remainingCount} />
        </div>

        {/* LİSTELEME */}
        <div className="flex flex-col gap-2">
          {visibleTodos.length === 0 ? (
            <p className="py-10 text-center text-gray-400">
          
            </p>
          ) : (
            visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;