import React, { createContext, useState } from 'react'

export const userDataContext = createContext()

function UserContext({ children }) {

  const [userData] = useState({
    name: "Student",
    assistantName: "Student Assistant",
    assistantImage: "https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
  })

  const getGeminiResponse = async (command) => {
    const text = command.toLowerCase()

    // 🎯 RESULT
    if (
      text.includes("result") ||
      text.includes("marks") ||
      text.includes("score")
    ) {
      return {
        response: "Opening result page for you",
        action: "result"
      }
    }

    // 🎯 PLACEMENT
    if (
      text.includes("placement") ||
      text.includes("placement cell") ||
      text.includes("jobs") ||
      text.includes("campus placement")
    ) {
      return {
        response: "Opening placement page for you",
        action: "placement"
      }
    }

    // 🎯 HOME / BACK
    if (
      text.includes("back") ||
      text.includes("go back") ||
      text.includes("home") ||
      text.includes("home page")
    ) {
      return {
        response: "Going back to home page",
        action: "home"
      }
    }

    // 🎯 GREETING
    if (
      text.includes("hi") ||
      text.includes("hello") ||
      text.includes("hey")
    ) {
      return {
        response: "Hello! How can I help you?"
      }
    }

    return {
      response: "Sorry, I did not understand. Please try again."
    }
  }

  return (
    <userDataContext.Provider value={{ userData, getGeminiResponse }}>
      {children}
    </userDataContext.Provider>
  )
}

export default UserContext