import React, { useState } from 'react'

const ShowToggle = () => {
    const [visible, setVisible]=useState(true)
  return (
    <div>
      <button onClick={()=>setVisible(!visible)}>{visible? "Hide": "show"}</button>
      {visible &&<p>hello I am sindooja bolgam. I am creating a show/hide toggle </p>}
    </div>
  )
}

export default ShowToggle
