import { useState } from "react";

function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { type: "user", text: input };
    const botMessage = {
      type: "bot",
      text: "This is a sample SOP response with citation (Page 12, Section 3.1).",
    };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={
              msg.type === "user" ? styles.userMessage : styles.botMessage
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          type="text"
          value={input}
          placeholder="Ask about SOP..."
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "60%",
    margin: "40px auto",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  chatBox: {
    minHeight: "300px",
    marginBottom: "20px",
  },
  userMessage: {
    textAlign: "right",
    background: "#007bff",
    color: "white",
    padding: "8px",
    borderRadius: "8px",
    margin: "5px 0",
  },
  botMessage: {
    textAlign: "left",
    background: "#f1f1f1",
    padding: "8px",
    borderRadius: "8px",
    margin: "5px 0",
  },
  inputArea: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  button: {
    padding: "8px 16px",
    cursor: "pointer",
  },
};

export default ChatWindow;