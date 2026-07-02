import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({ onSend }) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-slate-100 p-4">
      <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-full px-5 py-3 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about leave policy, expenses, onboarding..."
          className="flex-1 bg-transparent outline-none text-[15px] text-slate-700 placeholder:text-slate-400"
        />
        <button
          onClick={handleSend}
          disabled={!value.trim()}
          className="w-9 h-9 rounded-full bg-indigo-500 disabled:bg-indigo-200 text-white flex items-center justify-center shrink-0 hover:bg-indigo-600 transition-colors"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
