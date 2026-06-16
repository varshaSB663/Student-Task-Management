import React,{useState} from "react";
export default function TaskForm({addTask}){
 const [title,setTitle]=useState("");
 const [category,setCategory]=useState("Study");
 const submit=e=>{
  e.preventDefault();
  if(!title.trim()) return;
  addTask({id:Date.now(),title,category,completed:false});
  setTitle("");
 };
 return (
  <form onSubmit={submit}>
   <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task"/>
   <select value={category} onChange={e=>setCategory(e.target.value)}>
    <option>Study</option><option>Personal</option><option>Work</option>
   </select>
   <button>Add Task</button>
  </form>
 );
}
