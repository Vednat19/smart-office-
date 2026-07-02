import { useState } from "react";
import { sendMessage } from "../services/chatService.js";

const initialMessages = [
  {
    id: "welcome",
    role: "bot",
    text: "Hello! I am ready to answer questions about your company SOPs. Ask me anything.",
  },
];

export function useChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = (role, text) => {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role, text }]);
  };

  const handleSend = async (text) => {
    addMessage("user", text);
    setIsTyping(true);

    try {
      const reply = await sendMessage(text);
      addMessage("bot", reply);
    } catch (err) {
      addMessage("bot", "Something went wrong reaching the assistant. Please try again.");
    } finally {
      setIsTyping(false);
    }
  };

  return {
    messages,
    isTyping,
    handleSend,
  };
}
