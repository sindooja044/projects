import React, { useState } from 'react'

const ControlledForm = () => {
    const [name, setName]=useState("");
    const [email, setEmail]=useState("");
    const [message, setMessage]=useState("");
      const [submittedData, setSubmittedData] = useState(null)
    const onSubmit=(e)=>{
        e.preventDefault()
        console.log(name,email,message)
        setSubmittedData({ name, email, message }) // update submitted data after form submit
    }
  return (
    <div>
     <form onSubmit={onSubmit}>
        <input type="text"  name="name" onChange={(e)=>setName(e.target.value)} value={name}/>
         <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
         <textarea value={message} onChange={(e)=>setMessage(e.target.value)}/>
            <button type="submit">Submit</button>
    </form> 
    {/* Show only after submit */}
      {submittedData && (
        <div>
          <h1>{submittedData.name}</h1>
          <p>{submittedData.email}</p>
          <p>{submittedData.message}</p>
        </div>
      )}
      </div>
  )
}

export default ControlledForm
 