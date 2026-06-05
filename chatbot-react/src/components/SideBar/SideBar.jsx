import React from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { GrFormAdd } from "react-icons/gr";
import { VscChatSparkle } from "react-icons/vsc";
import "./SideBar.css"

function SideBar() {
  return (
    <div className='sidebar-container'>
        <RxHamburgerMenu />
        <div className="newChat">
            <GrFormAdd />
            <p>New Chat</p>
        </div>
        <div className="chatHistory">
            <VscChatSparkle />
            <p>Chat Why am i soo cool?</p>
        </div>
    </div>
  )
}

export default SideBar