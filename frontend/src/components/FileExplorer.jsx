import { useEffect, useState } from "react"

import {
  Plus,
  Trash2,
  Pencil,
} from "lucide-react"

import { yFiles } from "../utils/yjs"



function FileExplorer({
  activeFile,
  setActiveFile,
}) {

  const [files, setFiles] =
    useState([])



  // LOAD FILES
  useEffect(() => {

    const updateFiles = () => {

      const allFiles =
        Array.from(yFiles.keys())

      setFiles(allFiles)
    }



    updateFiles()



    yFiles.observe(updateFiles)



    return () => {

      yFiles.unobserve(updateFiles)
    }

  }, [])



  // ADD FILE
  const handleAddFile = () => {

    const fileName =
      prompt("Enter file name")

    if (!fileName) return



    if (yFiles.has(fileName)) {

      alert("File already exists")

      return
    }



    yFiles.set(
      fileName,
      "// New File"
    )



    setActiveFile(fileName)
  }



  // DELETE FILE
  const handleDeleteFile = (
    fileName
  ) => {

    // prevent deleting last file
    if (files.length === 1) {

      alert(
        "At least one file required"
      )

      return
    }



    const confirmDelete =
      confirm(
        `Delete ${fileName}?`
      )

    if (!confirmDelete) return



    yFiles.delete(fileName)



    // switch file
    if (activeFile === fileName) {

      const remainingFiles =
        files.filter(
          (file) =>
            file !== fileName
        )

      setActiveFile(
        remainingFiles[0]
      )
    }
  }



  // RENAME FILE
  const handleRenameFile = (
    oldFileName
  ) => {

    const newFileName =
      prompt(
        "Enter new file name",
        oldFileName
      )



    if (!newFileName) return



    if (yFiles.has(newFileName)) {

      alert("File already exists")

      return
    }



    const oldContent =
      yFiles.get(oldFileName)



    // CREATE NEW
    yFiles.set(
      newFileName,
      oldContent
    )



    // DELETE OLD
    yFiles.delete(oldFileName)



    // UPDATE ACTIVE
    if (
      activeFile === oldFileName
    ) {

      setActiveFile(newFileName)
    }
  }



  return (

    <div className="p-4">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">

        <h2 className="text-white font-semibold">
          Files
        </h2>



        {/* ADD */}
        <button
          onClick={handleAddFile}
          className="text-zinc-400 hover:text-white"
        >
          <Plus size={18} />
        </button>

      </div>



      {/* FILES */}
      <div className="flex flex-col gap-2">

        {

          files.map((file) => (

            <div

              key={file}

              className={
                activeFile === file

                  ? "bg-zinc-800 border border-zinc-700 p-3 rounded-xl flex items-center justify-between"

                  : "bg-zinc-900 border border-zinc-800 p-3 rounded-xl flex items-center justify-between"
              }
            >

              {/* FILE NAME */}
              <button

                onClick={() =>
                  setActiveFile(file)
                }

                className={
                  activeFile === file
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                }
              >
                {file}
              </button>



              {/* ACTIONS */}
              <div className="flex items-center gap-3">

                {/* RENAME */}
                <button

                  onClick={() =>
                    handleRenameFile(file)
                  }

                  className="text-zinc-500 hover:text-yellow-400"
                >
                  <Pencil size={15} />
                </button>



                {/* DELETE */}
                <button

                  onClick={() =>
                    handleDeleteFile(file)
                  }

                  className="text-zinc-500 hover:text-red-400"
                >
                  <Trash2 size={15} />
                </button>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default FileExplorer