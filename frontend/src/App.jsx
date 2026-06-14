import { useEffect, useRef, useState } from "react"

import JoinScreen from "./components/JoinScreen"

import MainLayout from "./layouts/MainLayout"

import {
  provider,
  roomId,
} from "./utils/yjs"



function App() {

  // =========================
  // REFS
  // =========================

  const editorRef =
    useRef(null)



  // =========================
  // STATES
  // =========================

  // TERMINAL OUTPUT
  const [output, setOutput] =
    useState("")



  // THEME
  const [theme, setTheme] =
    useState(

      localStorage.getItem(
        "editor-theme"
      ) || "vs-dark"
    )



  // USERNAME
  const [username, setUsername] =
    useState(() => {

      return (

        new URLSearchParams(
          window.location.search
        ).get("username")

        ||

        ""
      )
    })



  // ONLINE USERS
  const [users, setUsers] =
    useState([])



  // =========================
  // APPLY SAVED THEME
  // =========================

  useEffect(() => {

    const savedTheme =
      localStorage.getItem(
        "editor-theme"
      )



    if (
      savedTheme === "light"
    ) {

      document.documentElement
        .setAttribute(
          "data-theme",
          "light"
        )

    } else {

      document.documentElement
        .setAttribute(
          "data-theme",
          "dark"
        )
    }

  }, [])



  // =========================
  // REALTIME USERS
  // =========================

  useEffect(() => {

    if (!username) return



    // CONNECT PROVIDER
    provider.connect()



    // USER INFO
    provider.awareness
      .setLocalStateField(

        "user",

        {

          username,

          color:
            "#" +
            Math.floor(
              Math.random() *
              16777215
            ).toString(16),
        }
      )



    // UPDATE USERS
    const updateUsers = () => {

      const states =
        Array.from(

          provider.awareness
            .getStates()
            .values()
        )



      const activeUsers =
        states

          .filter(
            (state) =>
              state.user
          )

          .map(
            (state) =>
              state.user
          )



      setUsers(activeUsers)
    }



    updateUsers()



    provider.awareness.on(
      "change",
      updateUsers
    )



    // =========================
    // TAB CLOSE / REFRESH
    // =========================

    const handleBeforeUnload =
      () => {

        provider.awareness
          .setLocalStateField(
            "user",
            null
          )
      }



    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    )



    // =========================
    // CLEANUP
    // =========================

    return () => {

      // REMOVE USER
      provider.awareness
        .setLocalStateField(
          "user",
          null
        )



      // REMOVE LISTENER
      provider.awareness.off(
        "change",
        updateUsers
      )



      // REMOVE WINDOW EVENT
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      )



      // DISCONNECT SOCKET
      provider.disconnect()
    }

  }, [username])



  // =========================
  // RUN CODE
  // =========================

  const handleRunCode = () => {

    if (!editorRef.current)
      return



    const code =
      editorRef.current.getValue()



    try {

      // SAVE ORIGINAL
      const originalLog =
        console.log

      let logs = ""



      // CAPTURE LOGS
      console.log = (
        ...args
      ) => {

        logs +=

          args.join(" ")

          +

          "\n"
      }



      // EXECUTE
      eval(code)



      // RESTORE
      console.log =
        originalLog



      // OUTPUT
      setOutput(

        logs ||

        "Code executed successfully ✅"
      )

    } catch (error) {

      setOutput(

        "❌ Error: " +

        error.message
      )
    }
  }



  // =========================
  // LOGIN SCREEN
  // =========================

  if (!username) {

    return (

      <JoinScreen
        setUsername={
          setUsername
        }
      />
    )
  }



  // =========================
  // MAIN APP
  // =========================

  return (

    <MainLayout

      users={users}

      roomId={roomId}

      editorRef={editorRef}

      onRunCode={
        handleRunCode
      }

      output={output}

      username={username}

      theme={theme}

      setTheme={setTheme}
    />
  )
}

export default App