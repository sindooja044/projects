import React, { useEffect, useState } from 'react'
import '../App.css'

const Todo1 = () => {
    const [task,setTask]=useState("");
    
    const [editIndex, setEditIndex]=useState(null);
    const [editValue, setEditValue]=useState("");


    const [todo, setTodo] = useState(() => {  //without useEffect 
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
     useEffect(()=>{
      localStorage.setItem("todos", JSON.stringify(todo))

     },[todo])
     
    const onAdd=()=>{
        setTodo([...todo,{ text: task, checked: false }])
        setTask(" ");

    }
   
    const onDelete=(index)=>{
        setTodo(todo.filter((_,i)=> i!==index))

    }
    const onEdit=(index)=>{
      setEditIndex(index)
      setEditValue(todo[index].text)

    }
    const onSave=()=>{
      const updatedTodos=[...todo]
      updatedTodos[editIndex]=editValue;
      setTodo(updatedTodos)
      setEditIndex(null)
      setEditValue("")
    }
    
  return (
    <div>
      <input type="search" name="sindhu" value={task} onChange={(e)=>setTask(e.target.value)}/>
      <button onClick={onAdd}>Add</button>
      <ul>
    {todo.map((item,index)=>(<li key={index}>
      {editIndex===index?(
      <>
     <input type="search" name="sindhu" value={editValue} onChange={(e)=>setEditValue(e.target.value)}/>
     <button onClick={onSave}>Save</button>
      </>):(<>
      <input type="checkbox" checked={item.checked} onChange={() => {
            const updated = [...todo];
            updated[index].checked = !updated[index].checked;
            setTodo(updated); // ✅ triggers localStorage update
          }}/><span className={item.checked ? "checked" : ""}>{item.text}</span><button onClick={()=>onDelete(index)}>delete</button><button onClick={()=>onEdit(index)}>Edit</button></>)}</li>))}
        
      </ul>
    </div>
  )
}

export default Todo1
