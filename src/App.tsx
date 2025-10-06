import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const wsRef = useRef<WebSocket | null>(null);
  const messageRef = useRef<HTMLInputElement>(null);
  const [messages, setMessages] = useState(["Welcome Everyone", "hello"]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: "join",
          payload: {
            room: "red",
          },
        })
      );
    };

    ws.onmessage = (event) => {
      setMessages((m) => [...m, event.data]);
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="h-screen flex flex-col bg-black text-white font-sans">
      {/* Chat Display */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message, index) => (
          <div key={index} className="flex justify-start">
            <div className="bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 shadow max-w-lg">
              {message}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-700 p-4 flex items-center bg-black">
        <input
          ref={messageRef}
          className="flex-1 bg-black text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
          type="text"
          placeholder="Type your message..."
        />
        <button
          onClick={() => {
            if (wsRef.current && messageRef.current?.value) {
              wsRef.current.send(
                JSON.stringify({
                  type: "chat",
                  payload: {
                    message: messageRef.current.value,
                  },
                })
              );
              messageRef.current.value = "";
            }
          }}
          className="ml-4 bg-black border border-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-200"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;