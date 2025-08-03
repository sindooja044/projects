import React, { useState } from 'react'

const Counter = () => {
    const [increase,setIncrease]= useState(0);
   
  return (
    <div>
      <h1>Counter</h1>
      <p>{increase}</p>
      { increase<0 ? setIncrease("0"): "go"}
      <button onClick={()=>setIncrease(increase+1)}>+</button>< br/>
       <button onClick={()=>setIncrease(increase-1)}>-</button>
      
    </div>
  )
}

export default Counter
