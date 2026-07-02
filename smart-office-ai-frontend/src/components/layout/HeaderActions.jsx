import { Bell, Settings, User } from "lucide-react";

export default function HeaderActions() {
  return (
    <div className="flex items-center gap-4">
      <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
        <Bell size={20} />
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-red-500" />
      </button>
      <button className="text-slate-400 hover:text-slate-600 transition-colors">
        <Settings size={20} />
      </button>
      <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500">
        <User size={18} />
      </div>
    </div>
  );
}
