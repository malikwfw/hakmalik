import { io } from "socket.io-client";

const socket = io("http://localhost:3000", {
  transports: ["websocket"]
});

let targetID = null;

socket.on("connect", () => {
  console.log("Connected to backend");
  socket.emit("identify", {
    belongsto: "admin",
    browser: "Chrome 123",
    location: "Ethiopia",
    currentPage: "login"
  });
});

socket.on("identified", (data) => {
  console.log("Identified:", data);
  targetID = data.targetID;
  
  // Send heartbeat every 5 seconds
  setInterval(() => {
    if (socket.connected && targetID) {
      socket.emit("heartbeat", { targetID });
    }
  }, 5000);
});

// Keep the script running
setInterval(() => {}, 1000);
