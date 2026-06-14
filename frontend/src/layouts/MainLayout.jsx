import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import Sidebar from "../components/Sidebar"

import EditorPanel from "../components/EditorPanel"

import TerminalPanel from "../components/TerminalPanel"

import ChatPanel from "../components/ChatPanel"

import SettingsPanel from "../components/SettingsPanel"

import { yChat } from "../utils/yjs"



function MainLayout({
  users,
  roomId,
  editorRef,
  onRunCode,
  output,
  username,
  theme,
  setTheme,
}) {

  // ACTIVE TAB
  const [activeTab, setActiveTab] =
    useState("files")



  // ACTIVE FILE
  const [activeFile, setActiveFile] =
    useState("index.js")



  // UNREAD CHAT
  const [
    unreadMessages,
    setUnreadMessages,
  ] = useState(0)



  // =========================
  // REALTIME CHAT ALERT
  // =========================

  useEffect(() => {

    let previousLength =
      yChat.length



    const observeChat =
      () => {

        const currentLength =
          yChat.length



        // NEW MESSAGE
        if (

          currentLength >
          previousLength &&

          activeTab !== "chat"
        ) {

          setUnreadMessages(
            (prev) => prev + 1
          )
        }



        previousLength =
          currentLength
      }



    yChat.observe(
      observeChat
    )



    return () => {

      yChat.unobserve(
        observeChat
      )
    }

  }, [activeTab])



  // CLEAR BADGE
  useEffect(() => {

    if (
      activeTab === "chat"
    ) {

      setUnreadMessages(0)
    }

  }, [activeTab])



  return (

    <main className="h-screen flex flex-col overflow-hidden">

      {/* NAVBAR */}
      <Navbar
        users={users}
        roomId={roomId}
        onRunCode={onRunCode}
      />



      {/* CONTENT */}
      <div className="flex flex-1 overflow-hidden">

        {/* SIDEBAR */}
        <Sidebar
          users={users}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeFile={activeFile}
          setActiveFile={setActiveFile}
          unreadMessages={unreadMessages}
        />



        {/* RIGHT */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {

            activeTab === "chat" ? (

              <ChatPanel
                username={username}
              />

            ) :

            activeTab === "settings" ? (

              <SettingsPanel
                theme={theme}
                setTheme={setTheme}
              />

            ) :

            (

              <>
                {/* EDITOR */}
                <EditorPanel
                  editorRef={editorRef}
                  activeFile={activeFile}
                  theme={theme}
                />



                {/* TERMINAL */}
                <TerminalPanel
                  output={output}
                />
              </>
            )
          }

        </div>

      </div>

    </main>
  )
}

export default MainLayout