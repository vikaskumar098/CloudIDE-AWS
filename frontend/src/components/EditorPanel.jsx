import { useEffect, useState } from "react"

import Editor from "@monaco-editor/react"

import { yFiles } from "../utils/yjs"



function EditorPanel({
  editorRef,
  activeFile,
  theme,
}) {

  const [code, setCode] =
    useState("")



  // LANGUAGE DETECTION
  const getLanguage = () => {

    if (
      activeFile.endsWith(".js")
    ) {
      return "javascript"
    }



    if (
      activeFile.endsWith(".ts")
    ) {
      return "typescript"
    }



    if (
      activeFile.endsWith(".py")
    ) {
      return "python"
    }



    if (
      activeFile.endsWith(".cpp")
    ) {
      return "cpp"
    }



    if (
      activeFile.endsWith(".java")
    ) {
      return "java"
    }



    if (
      activeFile.endsWith(".css")
    ) {
      return "css"
    }



    if (
      activeFile.endsWith(".html")
    ) {
      return "html"
    }



    if (
      activeFile.endsWith(".json")
    ) {
      return "json"
    }



    return "javascript"
  }



  // LOAD FILE CONTENT
  useEffect(() => {

    const updateFile = () => {

      const fileContent =
        yFiles.get(activeFile)

      setCode(
        fileContent || ""
      )
    }



    updateFile()



    yFiles.observe(
      updateFile
    )



    return () => {

      yFiles.unobserve(
        updateFile
      )
    }

  }, [activeFile])



  // CODE CHANGE
  const handleEditorChange = (
    value
  ) => {

    yFiles.set(
      activeFile,
      value || ""
    )
  }



  // MONACO READY
  const handleMount = (
    editor
  ) => {

    editorRef.current =
      editor
  }



  return (

    <section className="flex-1 flex flex-col bg-[#0D0D0F]">

      {/* FILE TAB */}
      <div className="h-12 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-4 text-zinc-300">

        <div className="flex items-center gap-3">

          <div className="w-2 h-2 rounded-full bg-green-400" />

          {activeFile}

        </div>



        <div className="text-xs text-zinc-500 uppercase">

          {getLanguage()}

        </div>

      </div>



      {/* MONACO */}
      <div className="flex-1 overflow-hidden">

        <Editor

          key={activeFile}

          height="100%"

          language={
            getLanguage()
          }

          value={code}

          theme={theme}

          onMount={
            handleMount
          }

          onChange={
            handleEditorChange
          }

          options={{

            fontSize:

              Number(
                localStorage.getItem(
                  "editor-font-size"
                )
              ) || 15,



            minimap: {
              enabled: false,
            },



            smoothScrolling: true,



            cursorSmoothCaretAnimation:
              "on",



            automaticLayout: true,



            padding: {
              top: 20,
            },



            fontLigatures: true,



            cursorBlinking:
              "smooth",



            renderLineHighlight:
              "all",



            roundedSelection:
              true,



            scrollbar: {

              verticalScrollbarSize: 8,

              horizontalScrollbarSize: 8,
            },

          }}
        />

      </div>

    </section>
  )
}

export default EditorPanel