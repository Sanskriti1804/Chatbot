import React from 'react'
import ThemeMode from '../ThemeMode/ThemeMode'
import './ChatSection.css'
import Bgimg from '../../assets/images/app-bg.jpg'

function ChatSection() {
  return (
    <div className='chat-container'>
      {/* <ThemeMode/> */}
      <div className='app-name'>BUBBLE</div>
      <div className='intro-container' >
        <img id='bgimg' src={Bgimg}         />
        <div className='intro'>let's get the conversation</div>
        <div className='intro-title'>BUBBLING</div>
      </div>
      <div className='chat-bar'></div>
    </div>
  )
}

export default ChatSection