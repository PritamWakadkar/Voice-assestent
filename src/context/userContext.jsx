import React, { createContext, useState, useRef } from "react";
import run from "../Geminiapi";

export const Datacontext = createContext();

const UserContext = ({ children }) => {

  const [speaking, setSpeaking] = useState(false);
  const [prompt, setPrompt] = useState("Listening...");
  const [response, setResponse] = useState(false);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognitionRef = useRef(new SpeechRecognition());
  const recognition = recognitionRef.current;

  recognition.continuous = true;
  recognition.interimResults = false;

  function speak(text) {

    recognition.stop();

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.volume = 1;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.lang = "en-GB";


     utterance.onend = () => {
    setSpeaking(false);

    
  };

     

    window.speechSynthesis.speak(utterance);
  }

  function cleanText(text) {

    let cleaned = text
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/`/g, "")
      .replace(/#/g, "")
      .replace(/Google/gi, "Pritam Wakadkar");

    return cleaned;
  }

  async function aiResponse(userPrompt) {

    try {

      let text = await run(userPrompt);

      let cleanedText = cleanText(text);

      setPrompt(cleanedText);
      setResponse(true);

      speak(cleanedText);
      
    } catch (error) {
      console.log(error);
      speak("Sorry, something went wrong.");
      setSpeaking(false)
    }
  }
  recognition.onresult = (e) => {
         
    if (window.speechSynthesis.speaking) return;

    let transcript = e.results[e.resultIndex][0].transcript;

    
    setPrompt(transcript)
     takeCommand(transcript.toLowerCase())    
  };

   
  recognition.onend = () => {
  if (!speaking) {
    recognition.start();
  }
};
   
  function takeCommand(command){
    if(command.includes("open")&&command.includes("youtube")){
      window.open("https://www.youtube.com/","_blank")
      speak("opening youtube")
            setResponse(true);
      setPrompt("opening youtube...")
       setTimeout(()=>{
      setSpeaking(false)
    },5000)
    }else if(command.includes("open")&&command.includes("google")){
      window.open("https://www.google.com/","_blank")
      speak("opening google")
            setResponse(true);
      setPrompt("opening youtube...")
    }else if(command.includes("open")&&command.includes("whatsapp")){
      window.open("https://web.whatsapp.com/","_blank")
      speak("opening whatsApp")
            setResponse(true);
      setPrompt("opening WhatsApp...")
       setTimeout(()=>{
      setSpeaking(false)
    },5000)
    }else if(command.includes("time")){
     let time = new Date().toLocaleString(undefined,
      {hour:"numeric", minute:"numeric"}
     )
     speak(time)
           setResponse(true);
     setPrompt(time)
      setTimeout(()=>{
      setSpeaking(false)
    },5000)
    }else if(command.includes("date")){
      let date = new Date().toLocaleString(undefined,
        {day:"numeric",month:"short",year:"numeric"}
      )
      speak(date)
            setResponse(true);
      setPrompt(date)
      setTimeout(()=>{
        setSpeaking(false)
      },5000)
    }
    else{
      aiResponse(command)
    }

  }


  const value = {
    speak,
    recognition,
    speaking,
    setSpeaking,
    prompt,
    setPrompt,
    response
  };

  return (
    <Datacontext.Provider value={value}>
      {children}
    </Datacontext.Provider>
  );
};

export default UserContext;