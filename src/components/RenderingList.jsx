import React from 'react'

const RenderingList = () => {
    const names = ['Alice', 'Bob', 'Charlie'];
  return (
    <div>
      <ul>
        {names.map((item, index)=>(<li key={index}>{item}</li>))}
      </ul>
    </div>
  )
}

export default RenderingList
