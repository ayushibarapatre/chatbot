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

    if (text.includes("result") || text.includes("marks")) {
      return {
        response: "Opening result page for you",
        action: "result"
      }
    }

    if (text.includes("hi") || text.includes("hello")) {
      return { response: "Hello! How can I help you?" }
    }

    return { response: "I did not understand" }
  }

  return (
    <userDataContext.Provider value={{ userData, getGeminiResponse }}>
      {children}
    </userDataContext.Provider>
  )
}

export default UserContext