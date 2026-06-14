import express from "express";
import { createServer } from "http";
import { WebSocketServer } from "ws";
import { setupWSConnection } from "y-websocket/bin/utils";

const app = express();

app.use(express.static("public"));

const httpServer = createServer(app);

const wss = new WebSocketServer({
  server: httpServer
});

wss.on("connection", (conn, req) => {
  setupWSConnection(conn, req);
});

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello World",
    success: true
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "ok",
    success: true
  });
});

httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});