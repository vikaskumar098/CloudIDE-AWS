import {
  Files,
  Users,
  MessageSquare,
  Terminal,
  Settings,
} from "lucide-react"

import { motion } from "framer-motion"

import UsersList from "./UsersList"

import FileExplorer from "./FileExplorer"



function Sidebar({
  users,
  activeTab,
  setActiveTab,
  activeFile,
  setActiveFile,
  unreadMessages,
}) {

  // SIDEBAR TABS
  const tabs = [

    {
      id: "files",
      icon: Files,
      color:
        "from-yellow-400 to-amber-500",
    },

    {
      id: "users",
      icon: Users,
      color:
        "from-cyan-400 to-blue-500",
    },

    {
      id: "chat",
      icon: MessageSquare,
      color:
        "from-pink-400 to-purple-500",
      badge:
        unreadMessages,
    },

    {
      id: "terminal",
      icon: Terminal,
      color:
        "from-green-400 to-emerald-500",
    },

    {
      id: "settings",
      icon: Settings,
      color:
        "from-orange-400 to-red-500",
    },
  ]



  return (

    <motion.aside

      initial={{
        x: -40,
        opacity: 0,
      }}

      animate={{
        x: 0,
        opacity: 1,
      }}

      transition={{
        duration: 0.3,
      }}

      className="w-[300px] border-r border-white/5 glass flex"
    >

      {/* ICON BAR */}
      <div className="w-20 border-r border-white/5 flex flex-col items-center py-5 gap-6 bg-black/20">

        {

          tabs.map((tab) => {

            const Icon =
              tab.icon

            const badge =
              tab.badge



            return (

              <motion.button

                key={tab.id}

                onClick={() =>
                  setActiveTab(tab.id)
                }

                whileHover={{
                  scale: 1.12,
                  rotate: 2,
                }}

                whileTap={{
                  scale: 0.94,
                }}

                transition={{
                  type: "spring",
                  stiffness: 300,
                }}

                className="relative group"
              >

                {/* ACTIVE GLOW */}
                {

                  activeTab === tab.id && (

                    <motion.div

                      layoutId="activeGlow"

                      className={

                        `absolute inset-0 rounded-2xl bg-gradient-to-br ${tab.color} opacity-20 blur-xl`
                      }

                      transition={{
                        type: "spring",
                        stiffness: 250,
                        damping: 20,
                      }}
                    />
                  )
                }



                {/* ICON BOX */}
                <div

                  className={

                    activeTab === tab.id

                      ?

                      `relative z-10 w-12 h-12 rounded-2xl bg-gradient-to-br ${tab.color} shadow-2xl flex items-center justify-center text-white`

                      :

                      "relative z-10 w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:border-white/10"
                  }
                >

                  {/* ICON */}
                  <motion.div

                    animate={

                      activeTab === tab.id

                        ? {
                            rotate: [0, -6, 6, 0],
                          }

                        : {}
                    }

                    transition={{
                      duration: 0.5,
                    }}
                  >

                    <Icon size={21} />

                  </motion.div>

                </div>



                {/* NOTIFICATION BADGE */}
                {

                  badge > 0 && (

                    <motion.div

                      initial={{
                        scale: 0,
                      }}

                      animate={{
                        scale: 1,
                      }}

                      className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center shadow-lg"
                    >

                      {badge > 9
                        ? "9+"
                        : badge}

                    </motion.div>
                  )
                }

              </motion.button>
            )
          })
        }

      </div>



      {/* CONTENT */}
      <motion.div

        key={activeTab}

        initial={{
          opacity: 0,
          x: 15,
        }}

        animate={{
          opacity: 1,
          x: 0,
        }}

        transition={{
          duration: 0.2,
        }}

        className="flex-1 overflow-auto"
      >

        {

          activeTab === "files" && (

            <FileExplorer
              activeFile={activeFile}
              setActiveFile={setActiveFile}
            />
          )
        }



        {

          activeTab === "users" && (

            <UsersList
              users={users}
            />
          )
        }

      </motion.div>

    </motion.aside>
  )
}

export default Sidebar