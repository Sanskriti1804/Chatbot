import React from 'react'
import { useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { GrFormAdd } from "react-icons/gr";
import { VscChatSparkle } from "react-icons/vsc";
import "./SideBar.css"

function SideBar() {
  const [extend, setExtend] = useState(false)
  return (
    <div className='sidebar-container'>
        <RxHamburgerMenu 
        id="ic-ham"
        onClick={() =>{
          setExtend(prev=> !prev)
        }}
        />
        <div className="new-chat">
            <GrFormAdd />
            {extend?<p>New Chat</p>:null}
        </div>
        <div className="chat-history">
            <VscChatSparkle />
            {extend?<p>Why am i so cool??</p>:null}
        </div>
        <div className='user-container'>
          <span className='user-logo'>S</span>
          <span className='user-name'>Sanskriti</span>
        </div>
    </div>
  )
}

export default SideBar