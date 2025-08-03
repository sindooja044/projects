import React from 'react'

const ControlledForm = () => {
  return (
    <div>
     <form>
        <input type="text" name="name"/>
         <input type="email" name="email"/>
         <textarea name="message"/>
        </form> 
    </div>
  )
}

export default ControlledForm
