import { useState } from "react";
import { useTodo } from "../contexts";

function TodoItem({ todo }) {
    const {updateTodo,deleteTodo,toggleComplete}=useTodo()

    const [isTodoEditable,setIsTodoEditable]=useState(false)
    const [todoMsg,setTodoMsg]=useState(todo.todo)

    const editTodo=()=>{
        updateTodo(todo.id,{...todo,todo:todoMsg})
        setIsTodoEditable(false);
    }
    const toggleCompleted=()=>{
        toggleComplete(todo.id); 
    }

    return (
        <div
            className={`flex rounded-lg px-3 py-1.5 gap-x-3 shadow-lg/30 shadow-white/10 duration-300  text-white light:text-black light:shadow-black ${
                todo.completed ? "bg-gray-600 light:bg-gray-200 " : "bg-zinc-800 light:bg-white"
            }`}
        >
            <input
                type="checkbox"
                className="cursor-pointer"
                checked={todo.completed}
                onChange={toggleCompleted}
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${
                    isTodoEditable ? "border-black/10 px-2" : "border-transparent"
                } ${todo.completed ? "line-through text-gray-300 light:text-gray-500" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />
            {/* Edit, Save Button */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-orange-200 hover:bg-yellow-100 shrink-0 disabled:opacity-50 disabled:hover:bg-orange-200"
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>
            {/* Delete Todo Button */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-red-300 hover:bg-red-400 shrink-0"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
    );
}

export default TodoItem;
