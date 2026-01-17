import { useState } from "react";
import { useTodo } from "../contexts";

function TodoForm() {
    const [todo,setTodo]=useState("")
    const{addTodo}=useTodo()

    const add=(e)=>{
        e.preventDefault()

        if(!todo) return

        addTodo({todo,commpleted:false}) //todo:todo i can also just write todo for it bcz key and value have same name
        setTodo("");
    }

    return (
        <form onSubmit={add} className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/20 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5 shadow-lg/10 shadow-white/10 light:shadow-black light:placeholder:text-gray-400"
                value={todo}
                onChange={(e)=>setTodo(e.target.value)}
                
            />
            <button type="submit" className="rounded-r-lg px-5 py-2 shadow-lg/20 shadow-green-400 bg-green-600 hover:bg-green-700 duration-200 active:bg-green-500 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;

