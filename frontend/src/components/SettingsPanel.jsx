import {
  Moon,
  Sun,
  Type,
  Trash2,
} from "lucide-react"

import { useEffect, useState } from "react"

import { yChat } from "../utils/yjs"



function SettingsPanel({
  theme,
  setTheme,
}) {

  // FONT SIZE
  const [fontSize, setFontSize] =
    useState(

      Number(
        localStorage.getItem(
          "editor-font-size"
        )
      ) || 15
    )



  // APPLY FONT SIZE
  useEffect(() => {

    localStorage.setItem(
      "editor-font-size",
      fontSize
    )



    const editor =
      document.querySelector(
        ".monaco-editor"
      )



    if (editor) {

      editor.style.fontSize =
        fontSize + "px"
    }

  }, [fontSize])



  // CHANGE THEME
  const handleTheme = (
    selectedTheme
  ) => {

    // MONACO THEME
    const monacoTheme =

      selectedTheme === "light"

        ? "light"

        : "vs-dark"



    // UPDATE STATE
    setTheme(monacoTheme)



    // SAVE
    localStorage.setItem(
      "editor-theme",
      monacoTheme
    )



    // APPLY GLOBAL THEME
    document.documentElement
      .setAttribute(

        "data-theme",

        selectedTheme
      )
  }



  // CLEAR CHAT
  const handleClearChat = () => {

    const confirmClear =
      confirm(
        "Clear all chat messages?"
      )



    if (!confirmClear) return



    yChat.delete(
      0,
      yChat.length
    )
  }



  return (

    <div className="h-full overflow-auto p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-primary mb-8">

        Settings

      </h1>



      {/* THEME */}
      <div className="card rounded-2xl p-6 mb-5">

        <div className="flex items-center gap-2 mb-5">

          <Moon
            size={18}
            className="text-yellow-400"
          />

          <h2 className="text-primary font-semibold text-lg">

            Theme

          </h2>

        </div>



        <div className="flex gap-3">

          {/* DARK */}
          <button

            onClick={() =>
              handleTheme("dark")
            }

            className={
              theme === "vs-dark"

                ? "bg-yellow-400 text-black px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-lg"

                : "glass text-primary px-5 py-2.5 rounded-xl flex items-center gap-2 hover:scale-105"
            }
          >
            <Moon size={16} />

            Dark

          </button>



          {/* LIGHT */}
          <button

            onClick={() =>
              handleTheme("light")
            }

            className={
              theme === "light"

                ? "bg-yellow-400 text-black px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-lg"

                : "glass text-primary px-5 py-2.5 rounded-xl flex items-center gap-2 hover:scale-105"
            }
          >
            <Sun size={16} />

            Light

          </button>

        </div>

      </div>



      {/* FONT SIZE */}
      <div className="card rounded-2xl p-6 mb-5">

        <div className="flex items-center gap-2 mb-5">

          <Type
            size={18}
            className="text-yellow-400"
          />

          <h2 className="text-primary font-semibold text-lg">

            Editor Font Size

          </h2>

        </div>



        <div className="flex gap-3 flex-wrap">

          {

            [14, 15, 16, 18, 20]
              .map((size) => (

                <button

                  key={size}

                  onClick={() =>
                    setFontSize(size)
                  }

                  className={

                    fontSize === size

                      ? "bg-yellow-400 text-black px-4 py-2 rounded-xl font-medium shadow-lg"

                      : "glass text-primary px-4 py-2 rounded-xl hover:scale-105"
                  }
                >
                  {size}
                </button>
              ))
          }

        </div>

      </div>



      {/* DANGER ZONE */}
      <div className="card border border-red-500/20 rounded-2xl p-6">

        <div className="flex items-center gap-2 mb-5">

          <Trash2
            size={18}
            className="text-red-400"
          />

          <h2 className="text-red-400 font-semibold text-lg">

            Danger Zone

          </h2>

        </div>



        <button

          onClick={handleClearChat}

          className="bg-red-500 hover:bg-red-400 text-white px-5 py-3 rounded-xl font-medium transition-all hover:scale-105"
        >
          Clear Team Chat
        </button>

      </div>

    </div>
  )
}

export default SettingsPanel