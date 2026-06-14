import { Terminal } from "lucide-react"



function TerminalPanel({ output }) {

  return (

    <div className="h-[180px] border-t border-zinc-800 bg-black p-4 overflow-auto">

      {/* HEADER */}
      <div className="flex items-center gap-2 text-zinc-400 mb-3">

        <Terminal size={16} />

        Terminal

      </div>



      {/* OUTPUT */}
      <div className="font-mono text-sm space-y-2">

        {

          output ? (

            <pre className="text-green-400 whitespace-pre-wrap">
              {output}
            </pre>

          ) : (

            <p className="text-zinc-500">
              Click Run to execute code
            </p>

          )

        }

      </div>

    </div>
  )
}

export default TerminalPanel