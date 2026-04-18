import React, { useContext, useEffect, useRef, useState } from 'react'
import { userDataContext } from '../context/UserContext'
import aiImg from "../assets/ai.gif"
import userImg from "../assets/user.gif"

function Home() {
  const { userData, getGeminiResponse } = useContext(userDataContext)

  const [userText, setUserText] = useState("")
  const [aiText, setAiText] = useState("")

  const recognitionRef = useRef(null)

  // 🔊 SPEAK FUNCTION (with callback)
  const speak = (text, callback) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "en-IN"

    utterance.onend = () => {
      if (callback) callback()
    }

    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  // 🎯 HANDLE COMMAND
  const handleCommand = (data) => {
    setAiText(data.response)

    // ✅ RESULT PAGE (voice ke baad open)
    if (data.action === "result") {
      speak(data.response, () => {
        window.location.href = "https://ims.satiengg.in/exam/programselect.aspx"
      })
    } else {
      speak(data.response)
    }
  }

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = true
    recognition.lang = "en-US"

    recognitionRef.current = recognition

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim()
      console.log("You said:", transcript)

      setUserText(transcript)

      const data = await getGeminiResponse(transcript)

      handleCommand(data)
      setUserText("")
    }

    recognition.onerror = (e) => {
      console.log("Error:", e)
    }

    recognition.start()

    // 👋 Greeting
    speak(`Hello ${userData?.name || "Student"}, how can I help you?`)

    return () => recognition.stop()
  }, [])

  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#02023d] flex flex-col items-center justify-center gap-[15px]'>

      {/* 🤖 Assistant Image */}
      <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg'>
        <img src={userData?.assistantImage} className='h-full object-cover'/>
      </div>

      {/* 🧠 Name */}
      <h1 className='text-white text-[18px] font-semibold'>
        I'm {userData?.assistantName}
      </h1>

      {/* 👤 User / AI animation */}
      {!aiText && <img src={userImg} className='w-[200px]'/>}
      {aiText && <img src={aiImg} className='w-[200px]'/>}

      {/* 💬 Text */}
      <h1 className='text-white text-[18px] font-semibold text-center px-4'>
        {userText ? userText : aiText}
      </h1>

    </div>
  )
}

export default Home