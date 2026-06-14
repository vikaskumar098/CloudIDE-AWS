import {
  Users,
  Play,
  Copy,
} from "lucide-react"



function Navbar({
  users,
  roomId,
  onRunCode,
}) {

  // COPY ROOM
  const copyRoomId = async () => {

    await navigator.clipboard.writeText(
      roomId
    )

    alert("Room ID copied")
  }



  return (

    <header className="h-16 border-b border-white/5 glass flex items-center justify-between px-6">

      {/* LEFT */}
      <div className="flex items-center gap-5">

        {/* LOGO */}
        <div>

          <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">

            CodeSync

          </h1>

        </div>



        {/* ROOM */}
        <div className="file-tab px-4 py-2 rounded-xl flex items-center gap-3 text-sm text-zinc-300">

          Room:
          <span className="text-white">
            {roomId}
          </span>



          <button
            onClick={copyRoomId}
            className="hover:text-yellow-400"
          >
            <Copy size={15} />
          </button>

        </div>

      </div>



      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* USERS */}
        <div className="flex items-center gap-2 text-zinc-300">

          <Users size={18} />

          {users.length} Online

        </div>



        {/* RUN */}
        <button

          onClick={onRunCode}

          className="glow-button bg-yellow-400 hover:bg-yellow-300 text-black px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2"
        >

          <Play size={17} />

          Run

        </button>

      </div>

    </header>
  )
}

export default Navbar