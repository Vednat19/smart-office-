import Navbar from "../components/layout/Navbar.jsx";
import SopAssistantHeader from "../components/sop-assistant/SopAssistantHeader.jsx";
import ChatWindow from "../components/sop-assistant/ChatWindow.jsx";
import ChatInput from "../components/sop-assistant/ChatInput.jsx";
import { useChat } from "../hooks/useChat.js";

export default function SopAssistantPage() {
  const { messages, isTyping, handleSend } = useChat();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 flex flex-col">
        <SopAssistantHeader />

        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden min-h-[560px]">
          <ChatWindow messages={messages} isTyping={isTyping} />
          <ChatInput onSend={handleSend} />
        </div>
      </main>
    </div>
  );
}
