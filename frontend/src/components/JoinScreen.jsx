import {
  Code2,
  Users,
  Sparkles,
  ArrowRight,
  Zap,
  Mail,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

import { useState } from "react"



function JoinScreen({
  setUsername,
}) {

  const [name, setName] =
    useState("")



  // JOIN
  const handleJoin = (e) => {

    e.preventDefault()

    if (!name.trim())
      return



    window.history.pushState(
      {},
      "",
      "?username=" + name
    )



    setUsername(name)
  }



  return (

    <main className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center px-6 py-10">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#facc1530,transparent_30%),radial-gradient(circle_at_bottom_right,#7c3aed20,transparent_30%)]" />



      {/* GRID */}

      <div className="absolute inset-0 opacity-[0.03]">

        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:50px_50px]" />

      </div>



      {/* FLOATING ICONS */}

      <motion.div

        animate={{
          y: [0, -20, 0],
        }}

        transition={{
          duration: 4,
          repeat: Infinity,
        }}

        className="absolute top-[14%] left-[10%] text-yellow-400/20"
      >

        <Code2 size={70} />

      </motion.div>



      <motion.div

        animate={{
          y: [0, 20, 0],
        }}

        transition={{
          duration: 5,
          repeat: Infinity,
        }}

        className="absolute bottom-[18%] left-[14%] text-cyan-400/20"
      >

        <Zap size={70} />

      </motion.div>



      <motion.div

        animate={{
          rotate: [0, 12, 0],
        }}

        transition={{
          duration: 6,
          repeat: Infinity,
        }}

        className="absolute top-[18%] right-[12%] text-pink-400/20"
      >

        <Sparkles size={60} />

      </motion.div>



      {/* MAIN CARD */}

      <motion.div

        initial={{
          opacity: 0,
          y: 40,
          scale: 0.96,
        }}

        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}

        transition={{
          duration: 0.5,
        }}

        className="relative z-10 w-full max-w-xl"
      >

        <div className="backdrop-blur-2xl bg-white/[0.03] rounded-[40px] border border-white/10 p-10 shadow-[0_0_120px_rgba(250,204,21,0.08)]">

          {/* LOGO */}

          <motion.div

            animate={{
              rotate: [0, 6, -6, 0],
            }}

            transition={{
              duration: 5,
              repeat: Infinity,
            }}

            className="flex justify-center mb-8"
          >

            <div className="relative">

              <div className="absolute inset-0 bg-yellow-400 blur-3xl opacity-30 rounded-full" />



              <div className="relative w-28 h-28 rounded-[32px] bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-500 flex items-center justify-center shadow-2xl">

                <Code2
                  size={48}
                  className="text-black"
                />

              </div>

            </div>

          </motion.div>



          {/* TITLE */}

          <div className="text-center mb-10">

            <motion.h1

              initial={{
                opacity: 0,
                y: 10,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                delay: 0.2,
              }}

              className="text-6xl font-black tracking-tight bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 bg-clip-text text-transparent mb-4"
            >

              CodeSync

            </motion.h1>



            <motion.p

              initial={{
                opacity: 0,
              }}

              animate={{
                opacity: 1,
              }}

              transition={{
                delay: 0.35,
              }}

              className="text-zinc-400 leading-relaxed text-lg max-w-lg mx-auto"
            >

              Modern realtime collaborative coding workspace built for developers & teams.

            </motion.p>

          </div>



          {/* FEATURES */}

          <div className="grid grid-cols-3 gap-4 mb-10">

            {

              [
                {
                  icon: Users,
                  text: "Team",
                  color:
                    "text-cyan-400",
                },

                {
                  icon: Sparkles,
                  text: "Realtime",
                  color:
                    "text-pink-400",
                },

                {
                  icon: Zap,
                  text: "Fast",
                  color:
                    "text-yellow-400",
                },
              ].map((item, index) => {

                const Icon =
                  item.icon



                return (

                  <motion.div

                    key={index}

                    whileHover={{
                      y: -5,
                    }}

                    className="backdrop-blur-xl bg-white/[0.03] border border-white/5 rounded-3xl p-6 flex flex-col items-center hover:bg-white/[0.05] transition-all duration-300"
                  >

                    <Icon
                      size={24}
                      className={`${item.color} mb-3`}
                    />



                    <span className="text-sm text-zinc-300">
                      {item.text}
                    </span>

                  </motion.div>
                )
              })
            }

          </div>



          {/* FORM */}

          <form
            onSubmit={handleJoin}
            className="space-y-6"
          >

            <div>

              <label className="text-sm text-zinc-400 mb-3 block">

                Username

              </label>



              <input

                type="text"

                value={name}

                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }

                placeholder="Enter your username"

                className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-zinc-500 outline-none focus:border-yellow-400 transition-all text-lg"
              />

            </div>



            {/* BUTTON */}

            <motion.button

              whileHover={{
                scale: 1.02,
              }}

              whileTap={{
                scale: 0.98,
              }}

              className="relative overflow-hidden w-full bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 text-black font-bold py-5 rounded-2xl flex items-center justify-center gap-3 text-lg shadow-[0_10px_50px_rgba(250,204,21,0.25)] hover:scale-[1.01] transition-all"
            >

              {/* SHINE */}

              <motion.div

                animate={{
                  x: ["-100%", "200%"],
                }}

                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}

                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
              />



              <span className="relative z-10">

                Join Workspace

              </span>



              <ArrowRight
                size={22}
                className="relative z-10"
              />

            </motion.button>

          </form>



          {/* SMALL CONTACT ICONS */}

          <div className="mt-6 flex items-center justify-center gap-4">

            {/* LINKEDIN */}

            <a

              href="https://in.linkedin.com/in/vikas0905"

              target="_blank"

              rel="noopener noreferrer"

              className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400/30 transition-all duration-300 hover:scale-110"
            >

              in

            </a>



            {/* EMAIL */}

            <a

              href="mailto:vikash76518@gmail.com"

              className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400/30 transition-all duration-300 hover:scale-110"
            >

              <Mail size={18} />

            </a>

          </div>



          {/* FOOTER */}

          <div className="mt-10 text-center">

            <p className="text-sm text-zinc-500">

              Powered by React • Monaco • YJS • WebSockets

            </p>

          </div>

        </div>

      </motion.div>

    </main>
  )
}

export default JoinScreen