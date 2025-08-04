import React, { useState } from 'react'
import '../App.css';

const ChangeTheme = () => {
    const [theme, setTheme]=useState(true)
  return (
    <div className={theme ? 'light-theme' : 'dark-theme'}>
      <button onClick={()=>setTheme(!theme)}>Change Theme</button>
      
    </div>
  )
}

export default ChangeTheme
