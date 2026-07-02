import { FileText } from "lucide-react";

export default function SopAssistantHeader() {
  return (
    <div className="flex items-start justify-between mb-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center text-white shrink-0 shadow-sm">
          <FileText size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">SOP Assistant</h1>
          <p className="text-slate-500 mt-0.5">
            Ask questions about the built-in SOP guidance provided by the backend.
          </p>
        </div>
      </div>
    </div>
  );
}
