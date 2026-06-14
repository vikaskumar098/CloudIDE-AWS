import * as Y from "yjs"

import { WebsocketProvider } from "y-websocket"



export const roomId =
  "monaco-demo"



export const ydoc =
  new Y.Doc()



// MULTIPLE FILES
export const yFiles =
  ydoc.getMap("files")



// DEFAULT FILE
if (!yFiles.has("index.js")) {

  yFiles.set(
    "index.js",

`let a = 12;
let b = 15;

let sum = a + b;

console.log(sum);`
  )
}



// SINGLE FILE SUPPORT
export const yText =
  ydoc.getText("monaco")



// REALTIME CHAT
export const yChat =
  ydoc.getArray("chat")



export const provider =
  new WebsocketProvider(
    "ws://localhost:3000",
    roomId,
    ydoc
  )