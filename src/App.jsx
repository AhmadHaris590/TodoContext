import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './contexts'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import { ThemeProvider } from './contexts'
import ThemeBtn from './components/ThemeBtn'

function App() {
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  })
  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev])
  }

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])


  // theme
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  const darkTheme = () => setThemeMode("dark");
  const lightTheme = () => setThemeMode("light");

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("dark", "light");
    html.classList.add(themeMode);

    localStorage.setItem("theme", themeMode);
  }, [themeMode]);

  return (
    <TodoProvider value={{ todos, addTodo, deleteTodo, updateTodo, toggleComplete }}>
      <ThemeProvider value={{ themeMode, darkTheme, lightTheme }}>
        <div className="bg-zinc-800 min-h-screen py-8 light:bg-gray-300">
          <div className='flex justify-end mb-4 mx-6'>
            <ThemeBtn />
          </div>
          <div className="w-full max-w-2xl mx-auto shadow-xl/20 rounded-lg px-4 py-3 max-h-[80vh] flex flex-col text-white light:bg-white light:text-black">
            <h1 className="text-2xl font-bold text-center mb-8 mt-2 ">Manage Your Todos</h1>
            <div className="mb-4">
              <TodoForm />
            </div>
            <div className=' overflow-y-auto'> 
              <div className="flex flex-wrap gap-y-3 mb-4 mx-2">
                {/* Loop and Add TodoItem here */}
                {todos.map((todo) => (
                  <div key={todo.id} className='w-full'>
                    <TodoItem todo={todo} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ThemeProvider>
    </TodoProvider>
  )
}

export default App
