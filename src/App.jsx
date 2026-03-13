import React, { useContext, useEffect } from 'react' // 1. Added useEffect
import va from  './assets/aiimg.jpg'
import "./app.css"
import { FaMicrophone } from "react-icons/fa";
import { Datacontext } from './context/userContext';
import sp from './assets/speak.gif'
import aiimg from './assets/aiVoice.gif'

const App = () => {
  let { recognition, speak ,speaking, setSpeaking,prompt,response , setPrompt , setResponse} = useContext(Datacontext)

  // 2. Wrap the initial greeting in useEffect so it only runs ONCE
  // useEffect(() => {
  //   speak("Hello, I am  2.0, your virtual assistant. How can I help you?");
  // }, [speak]); // Dependency array ensures it runs correctly

  return (
    <div className='bg-black flex items-center gap-10 justify-center  flex-col  h-screen w-full '>
      <img src={va} alt="" className='h-92 w-90 ' />
      <span className='text-xl font-bold bg-gradient-to-r from-[rgba(34,221,231)] to-[rgba(237,4,125)] bg-clip-text text-transparent'>
        hii. i am a pritam 2.0 virtual assestent
      </span>
      
      {!speaking ?  <button
        onClick={() => {
          setPrompt("listening…")
          setSpeaking(true)
          recognition.start()         
        }}
        className='flex flex-row gap-2 rounded-xl w-40 h-10 items-center text-xl font-bold justify-center cursor-pointer bg-[rgba(34,221,231)] shadow-lg shadow-[rgba(34,221,231)] text-black'
      >
        <h3>Click Here</h3> 
        <FaMicrophone />
      </button> : 
        <div className="flex flex-col items-center gap-6 overflow-hidden">
      <div className=' h-20 w-20 '>
        {!response ?  <img src={sp} alt="" className='m-10' /> :  <img src={aiimg} alt="" className='m-20' />  }
       
      </div>
      <div className="max-w-xl bg-gray-900 text-white p-4 rounded-lg shadow-lg text-center">
            <p className="text-lg leading-relaxed break-words">
              {prompt}
            </p>
          </div>
       </div>
      }

     
    </div>
  )
}

export default App