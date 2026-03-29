"use client"
import { useState } from "react";

export default function Home() {
  const [todo, setTodo] = useState("")
  const [list, setList] = useState<string[]>([])

  const addBtn =()=>{
    console.log(todo)
    setList([...list,todo])
    setTodo("")
  }
  const deleteItem=(index:number)=>{
    const newList = list.filter((_,i)=>i!=index)
    setList(newList)
  }
  return (
   <>
   <h1>Todo</h1>
  <label htmlFor="Email">

  <input value={todo} placeholder="Enter the task" onChange={(e)=>setTodo(e.target.value)} type="text" className="my-5 py-6 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm"/>
</label>
   <button onClick={addBtn} className="border-2 border-black bg-white px-5 py-3 font-semibold text-center text-black shadow-[4px_4px_0_0] hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-300 focus:outline-0" >
  Add Task
</button>

<article className="rounded-xl border border-gray-700 bg-gray-800 p-4">
 

  <ul className="mt-4 space-y-2">
   {
    list.map((item,i)=>(
      
       <li key={i} className=" flex items-center justify-between ">
     <p className="block h-full rounded-lg border border-gray-700 p-4 hover:border-pink-600 mt-1 text-xs font-medium text-gray-300">
         {item}-{i+1}
        </p>

  <button
      onClick={() => deleteItem(i)}
      className="border-2 border-black px-3 py-2 bg-red-500 text-white shadow-[3px_3px_0_0_black]"
    >
      Delete
    </button>
       
    </li>

    
    ))
   }
    
  </ul>
</article>

   </>
  );
}
