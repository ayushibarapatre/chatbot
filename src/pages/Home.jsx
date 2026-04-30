import React, { useContext, useEffect, useRef, useState } from 'react'
import { userDataContext } from '../context/UserContext'
import aiImg from "../assets/ai.gif"
import userImg from "../assets/user.gif"

function Home() {
  const { userData, getGeminiResponse } = useContext(userDataContext)

  const [userText, setUserText] = useState("")
  const [aiText, setAiText] = useState("")

  const recognitionRef = useRef(null)
  const lastCommandRef = useRef("")

  // ✅ All URLs
  const URLS = {
    studentLogin: "https://ims.satiengg.in/studentlife/studentlogin.aspx",
    instituteLogin: "https://ims.satiengg.in/institutions/institutionslogin.aspx",
    courses: "https://www.satiengg.in/academics/courses",
    calendar: "https://www.satiengg.in/academics/academic-calendar",

    ai: "https://www.satiengg.in/departments/artificial-intelligence",
    civil: "https://www.satiengg.in/departments/civil-engineering",
    cse: "https://www.satiengg.in/departments/computer-science-engineering",
    electrical: "https://www.satiengg.in/departments/electrical-engineering",
    electronics: "https://www.satiengg.in/departments/electronics-engineering",
    humanities: "https://www.satiengg.in/departments/humanities",
    it: "https://www.satiengg.in/departments/information-technology",
    management: "https://www.satiengg.in/departments/management-studies",
    mechanical: "https://www.satiengg.in/departments/mechanical-engineering",
    cyber: "https://www.satiengg.in/departments/cyber-security-iot"
  }

  // 🔊 Speak
  const speak = (text, callback) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "en-IN"

    utterance.onstart = () => {
      recognitionRef.current?.stop()
    }

    utterance.onend = () => {
      if (callback) callback()
      recognitionRef.current?.start()
    }

    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  // 🔥 Open tab
  const openInNewTab = (url) => {
    const newWindow = window.open("", "_blank")
    if (newWindow) newWindow.location.href = url
    else window.location.href = url
  }

  // 🎯 Handle commands (UPDATED)
  const handleCommand = (data) => {
    setAiText(data.response)

    const speakAndOpen = (url) => {
      speak(data.response, () => openInNewTab(url))
    }

    switch (data.action) {
      case "student_login":
        speakAndOpen(URLS.studentLogin)
        break

      case "institute_login":
        speakAndOpen(URLS.instituteLogin)
        break

      case "courses":
        speakAndOpen(URLS.courses)
        break

      case "calendar":
        speakAndOpen(URLS.calendar)
        break

      case "ai":
        speakAndOpen(URLS.ai)
        break

      case "civil":
        speakAndOpen(URLS.civil)
        break

      case "cse":
        speakAndOpen(URLS.cse)
        break

      case "electrical":
        speakAndOpen(URLS.electrical)
        break

      case "electronics":
        speakAndOpen(URLS.electronics)
        break

      case "humanities":
        speakAndOpen(URLS.humanities)
        break

      case "it":
        speakAndOpen(URLS.it)
        break

      case "management":
        speakAndOpen(URLS.management)
        break

      case "mechanical":
        speakAndOpen(URLS.mechanical)
        break

      case "cyber":
        speakAndOpen(URLS.cyber)
        break

      default:
        speak(data.response)
    }
  }

  // ✅ Local command detection (NEW 🔥)
  const getLocalCommand = (text) => {
    if (text.includes("student login"))
      return { action: "student_login", response: "Opening student login page" }

    if (text.includes("institute login"))
      return { action: "institute_login", response: "Opening institute login page" }

    if (text.includes("course"))
      return { action: "courses", response: "Opening courses page" }

    if (text.includes("calendar"))
      return { action: "calendar", response: "Opening academic calendar" }

    if (text.includes("artificial intelligence") || text.includes("ai"))
      return { action: "ai", response: "Opening AI department" }

    if (text.includes("civil"))
      return { action: "civil", response: "Opening civil engineering department" }

    if (text.includes("computer") || text.includes("cse"))
      return { action: "cse", response: "Opening computer science department" }

    if (text.includes("electrical"))
      return { action: "electrical", response: "Opening electrical engineering department" }

    if (text.includes("electronics"))
      return { action: "electronics", response: "Opening electronics engineering department" }

    if (text.includes("humanities"))
      return { action: "humanities", response: "Opening humanities department" }

    if (text.includes("information technology") || text.includes("it"))
      return { action: "it", response: "Opening IT department" }

    if (text.includes("management"))
      return { action: "management", response: "Opening management department" }

    if (text.includes("mechanical"))
      return { action: "mechanical", response: "Opening mechanical engineering department" }

    if (text.includes("cyber"))
      return { action: "cyber", response: "Opening cyber security department" }

    return null
  }

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = true
    recognition.lang = "en-US"
    recognition.interimResults = false

    recognitionRef.current = recognition

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim().toLowerCase()

      if (!transcript || transcript.length < 3) return
      if (transcript === lastCommandRef.current) return

      lastCommandRef.current = transcript
      setUserText(transcript)

      // 🔥 First check local commands
      const local = getLocalCommand(transcript)

      if (local) {
        handleCommand(local)
      } else {
        const data = await getGeminiResponse(transcript)
        handleCommand(data)
      }

      setUserText("")
    }

    recognition.onerror = (e) => {
      console.log("Error:", e)
    }

    recognition.start()

    speak(`Hello ${userData?.name || "Student"}, how can I help you?`)

    return () => recognition.stop()
  }, [])

  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#02023d] flex flex-col items-center justify-center gap-[15px]'>

      <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg'>
        <img src={userData?.assistantImage} className='h-full object-cover'/>
      </div>

      <h1 className='text-white text-[18px] font-semibold'>
        I'm {userData?.assistantName}
      </h1>

      {!aiText && <img src={userImg} className='w-[200px]'/>}
      {aiText && <img src={aiImg} className='w-[200px]'/>}

      <h1 className='text-white text-[18px] font-semibold text-center px-4'>
        {userText ? userText : aiText}
      </h1>

    </div>
  )
}

export default Home