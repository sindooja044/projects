import React, { useState } from 'react'

const TabsChanging = () => {
    const [message, setMessage]=useState("")
    const onAdd=()=>{
        setMessage("hello I am Add");
    }
    const onDelete=()=>{
        setMessage("hello I am Delete")
    }
    const onEdit=()=>{
        setMessage("hello I am Edit")
    }
  return (
    <div>
      <button onClick={onAdd}>Add</button>
      <button  onClick={onDelete}>Delete</button>
      <button  onClick={onEdit}>Edit</button>
      <p>{message}</p>
    </div>
  )
}

export default TabsChanging
