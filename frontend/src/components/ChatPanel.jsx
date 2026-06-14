import { useEffect, useRef, useState } from "react"

import {
  Trash2,
  SendHorizonal,
} from "lucide-react"

import { motion } from "framer-motion"

import { yChat } from "../utils/yjs"



function ChatPanel({ username }) {

  const [text, setText] =
    useState("")



  const [messages, setMessages] =
    useState([])



  const bottomRef =
    useRef(null)



  // =========================
  // LOAD REALTIME CHAT
  // =========================

  useEffect(() => {

    const updateChat = () => {

      setMessages([
        ...yChat.toArray()
      ])
    }



    updateChat()



    yChat.observe(
      updateChat
    )



    return () => {

      yChat.unobserve(
        updateChat
      )
    }

  }, [])



  // =========================
  // AUTO SCROLL
  // =========================

  useEffect(() => {

    bottomRef.current
      ?.scrollIntoView({

        behavior: "smooth",
      })

  }, [messages])



  // =========================
  // SEND MESSAGE
  // =========================

  const handleSend = (e) => {

    e.preventDefault()



    if (!text.trim())
      return



    yChat.push([

      {

        id: Date.now(),

        username,

        text,

        time:
          new Date()
            .toLocaleTimeString(),
      }

    ])



    // CLEAR INPUT
    setText("")
  }



  // =========================
  // DELETE MESSAGE
  // =========================

  const handleDelete = (
    id
  ) => {

    const allMessages =
      yChat.toArray()



    const index =
      allMessages.findIndex(

        (msg) =>
          msg.id === id
      )



    if (index !== -1) {

      yChat.delete(index, 1)
    }
  }



  return (

    <div className="h-full flex flex-col bg-transparent">

      {/* HEADER */}
      <div className="glass border-b border-white/5 p-5 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-primary">

            Team Chat

          </h2>

          <p className="text-secondary text-sm mt-1">

            Realtime workspace communication

          </p>

        </div>



        {/* CLEAR */}
        {

          messages.length > 0 && (

            <button

              onClick={() => {

                if (

                  confirm(
                    "Clear all messages?"
                  )
                ) {

                  yChat.delete(
                    0,
                    yChat.length
                  )
                }
              }}

              className="text-red-400 hover:text-red-300 text-sm font-medium"
            >
              Clear Chat
            </button>
          )
        }

      </div>



      {/* MESSAGES */}
      <div className="flex-1 overflow-auto p-5 flex flex-col gap-4">

        {

          messages.length === 0 && (

            <div className="h-full flex items-center justify-center">

              <p className="text-secondary text-sm">

                No messages yet...

              </p>

            </div>
          )
        }



        {

          messages.map((msg) => {

            const isOwnMessage =
              msg.username === username



            return (

              <motion.div

                key={msg.id}

                initial={{
                  opacity: 0,
                  y: 10,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  duration: 0.2,
                }}

                className={

                  isOwnMessage

                    ?

                    "ml-auto max-w-[75%]"

                    :

                    "mr-auto max-w-[75%]"
                }
              >

                <div

                  className={

                    isOwnMessage

                      ?

                      "bg-gradient-to-br from-yellow-400 to-amber-500 text-black rounded-2xl rounded-br-sm p-4 shadow-xl"

                      :

                      "glass rounded-2xl rounded-bl-sm p-4"
                  }
                >

                  {/* TOP */}
                  <div className="flex items-center justify-between gap-5 mb-2">

                    <div>

                      <p

                        className={

                          isOwnMessage

                            ?

                            "font-bold"

                            :

                            "text-yellow-400 font-semibold"
                        }
                      >
                        {msg.username}
                      </p>



                      <span

                        className={

                          isOwnMessage

                            ?

                            "text-black/70 text-xs"

                            :

                            "text-zinc-500 text-xs"
                        }
                      >
                        {msg.time}
                      </span>

                    </div>



                    {/* DELETE */}
                    <button

                      onClick={() =>
                        handleDelete(
                          msg.id
                        )
                      }

                      className={

                        isOwnMessage

                          ?

                          "text-black/60 hover:text-black"

                          :

                          "text-zinc-500 hover:text-red-400"
                      }
                    >
                      <Trash2
                        size={15}
                      />
                    </button>

                  </div>



                  {/* MESSAGE */}
                  <p

                    className={

                      isOwnMessage

                        ?

                        "text-sm leading-relaxed"

                        :

                        "text-zinc-200 text-sm leading-relaxed"
                    }
                  >
                    {msg.text}
                  </p>

                </div>

              </motion.div>
            )
          })
        }



        <div ref={bottomRef} />

      </div>



      {/* INPUT */}
      <form

        onSubmit={handleSend}

        className="glass border-t border-white/5 p-5 flex items-center gap-4"
      >

        <input

          type="text"

          value={text}

          onChange={(e) =>
            setText(
              e.target.value
            )
          }

          placeholder="Type your message..."

          className="flex-1 glass rounded-2xl px-5 py-3 text-primary placeholder:text-zinc-500 outline-none focus:border-yellow-400"
        />



        <motion.button

          whileHover={{
            scale: 1.05,
          }}

          whileTap={{
            scale: 0.95,
          }}

          className="bg-gradient-to-br from-yellow-400 to-amber-500 text-black p-3 rounded-2xl shadow-xl"
        >

          <SendHorizonal
            size={20}
          />

        </motion.button>

      </form>

    </div>
  )
}

export default ChatPanel