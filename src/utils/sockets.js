// socket.js
let socket = null;

export function connectWebSocket() {
  if (socket && socket.readyState !== WebSocket.CLOSED) {
    return socket;
  }

  console.log("Attempting to connect to WebSocket...");
  socket = new WebSocket("ws://localhost:3000"); // ensure this matches your backend URL

  socket.onopen = () => {
    console.log("✅ WebSocket connected");
  };

  socket.onerror = (error) => {
    console.error("❌ WebSocket error:", error);
    alert("Failed to connect to WebSocket server.");
  };

  socket.onclose = (event) => {
    console.log("🔌 WebSocket disconnected", event.reason);
  };

  return socket;
}

export function getSocket() {
  return socket;
}
