import React, { use, useEffect } from 'react'
import { useState } from 'react'
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import "./ThemeMode.css"

function ThemeMode() {
    const [mode, setMode] = useState("darkmode")
    function toggle(){
        if(mode === "darkmode")
        {
            setMode("lightmode")

        }else{
            setMode("darkmode")
        }
    }
    useEffect(()=>{
        //changing the class name or mode in the index.htm - body
        document.body.className=mode
    }, [mode])
  return (
    <button 
    className='theme-btn' 
    onClick={()=> {
        toggle()
    }}>
        {mode === "darkmode"?<MdDarkMode />:<MdLightMode />}
        
    </button>
  )
}

export default ThemeMode