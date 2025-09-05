import React, { useState } from "react";
import "./ChatbotPage.css";

type ChatMessage = {
  sender: "user" | "bot";  // Explicit type for sender
  message: string;
};

const ChatbotPage: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [careerName, setCareerName] = useState<string>("");
  const [age, setAge] = useState<number | "">("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { sender: "bot", message: "Hi there! Ask me anything!!" } // Correctly typed
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Add user's message to the chat history
    const newHistory: ChatMessage[] = [...chatHistory, { sender: "user", message: prompt }]; // Typed as ChatMessage[]

    setChatHistory(newHistory);
    setPrompt(""); // Clear input field

    try {
      const res = await fetch("http://127.0.0.1:8000/api/get-career-guidance/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, career_name: careerName, age }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setChatHistory((prev) => [
          ...prev,
          { sender: "bot", message: `Error: ${errorData.error || "Failed to fetch"}` }
        ]);
        return;
      }

      const data = await res.json();
      // Add bot's response to the chat history
      setChatHistory((prev) => [...prev, { sender: "bot", message: data.guidance }]);
    } catch (error) {
      setChatHistory((prev) => [
        ...prev,
        { sender: "bot", message: `Error: ${error instanceof Error ? error.message : "Unknown error occurred"}` }
      ]);
    }
  };

  return (
    <div className="chatbot-page">
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <div className="chat-window">
        {chatHistory.map((chat, index) => (
          <div key={index} className={`chat-message ${chat.sender}`}>
            <div className={`avatar ${chat.sender}-avatar`}></div>
            <div className="message-content">{chat.message}</div>
          </div>
        ))}
      </div>

      <form className="input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your question..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Career (e.g., doctor)"
          value={careerName}
          onChange={(e) => setCareerName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          min={6}
          max={17}
          required
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatbotPage;
