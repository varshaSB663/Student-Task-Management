import React,{useState} from "react";
export default function TaskItem({task,deleteTask,toggleComplete,editTask}){
 const [edit,setEdit]=useState(false);
 const [title,setTitle]=useState(task.title);
 const [category,setCategory]=useState(task.category);
 return <div className="task-card">
 {edit ? <>
 <input value={title} onChange={e=>setTitle(e.target.value)}/>
 <select value={category} onChange={e=>setCategory(e.target.value)}>
 <option>Study</option><option>Personal</option><option>Work</option>
 </select>
 <button onClick={()=>{editTask(task.id,title,category);setEdit(false);}}>Save</button>
 </> : <>
 <h3 className={task.completed?"completed":""}>{task.title}</h3>
 <p>{task.category}</p>
 <button onClick={()=>toggleComplete(task.id)}>{task.completed?"Undo":"Complete"}</button>
 <button onClick={()=>setEdit(true)}>Edit</button>
 <button onClick={()=>deleteTask(task.id)}>Delete</button>
 </>}
 </div>
}
