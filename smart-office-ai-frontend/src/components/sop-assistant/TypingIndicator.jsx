import { Bot } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-6">
      <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-500 flex items-center justify-center shrink-0">
        <Bot size={18} />
      </div>
      <div className="bg-white border border-slate-100 rounded-2xl px-5 py-3.5 shadow-sm flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:-0.3s]" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce [animation-delay:-0.15s]" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce" />
      </div>
    </div>
  );
}
