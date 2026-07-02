import { Bot, User } from "lucide-react";

export default function ChatMessage({ message }) {
  const isBot = message.role === "bot";

  return (
    <div className={`flex gap-3 mb-6 ${isBot ? "" : "flex-row-reverse"}`}>
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
          isBot ? "bg-indigo-100 text-indigo-500" : "bg-slate-800 text-white"
        }`}
      >
        {isBot ? <Bot size={18} /> : <User size={16} />}
      </div>
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed ${
          isBot
            ? "bg-white border border-slate-100 text-slate-700 shadow-sm"
            : "bg-indigo-500 text-white"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}
