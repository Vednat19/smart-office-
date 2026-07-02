import { LayoutDashboard, History } from "lucide-react";
import HeaderActions from "./HeaderActions.jsx";

export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-lg">
              S
            </div>
            <span className="text-lg font-bold">
              <span className="text-blue-600">Smart Office</span>{" "}
              <span className="text-teal-500">AI</span>
            </span>
          </div>

          <nav className="hidden sm:flex items-center gap-6">
            <button className="flex items-center gap-2 text-slate-500 hover:text-slate-700 font-medium text-sm transition-colors">
              <LayoutDashboard size={18} />
              Dashboard
            </button>
            <button className="flex items-center gap-2 text-slate-500 hover:text-slate-700 font-medium text-sm transition-colors">
              <History size={18} />
              History
            </button>
          </nav>
        </div>

        <HeaderActions />
      </div>
    </header>
  );
}
