import React from 'react'
import '../App.css';

const ChangeTheme = ({theme, setTheme}) => {   // passing props for entire app theme
    
  return (
    <div className={theme ? 'light-theme' : 'dark-theme'}>
      <button onClick={()=>setTheme(!theme)}>Change Theme</button>
      
    </div>
  )
}

export default ChangeTheme
