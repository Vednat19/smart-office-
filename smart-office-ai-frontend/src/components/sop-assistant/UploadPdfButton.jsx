import { useRef } from "react";
import { Upload } from "lucide-react";

export default function UploadPdfButton({ onFileSelected, fileName }) {
  const fileInputRef = useRef(null);

  const handleClick = () => fileInputRef.current?.click();

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onFileSelected(file);
    e.target.value = "";
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 font-medium text-slate-700 shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
      >
        <Upload size={16} />
        {fileName ? "Replace PDF" : "Upload PDF"}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={handleChange}
      />
    </>
  );
}
