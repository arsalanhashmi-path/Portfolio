import { useAction } from "convex/react";
import { useEffect, useState } from "react";
import { api } from "../../../convex/_generated/api";
import { Download, FileText } from "lucide-react";

export function ResumeViewer() {
  const getResumeUrl = useAction(api.resume.getResumeUrl);
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const result = await getResumeUrl();
        setUrl(result);
      } catch (err) {
        console.error(err);
        setError("Failed to load resume");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [getResumeUrl]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-10 text-center animate-pulse">
        <FileText className="w-12 h-12 mb-4 text-neutral-500" />
        <h2 className="text-2xl font-bold mb-2 tracking-tighter">Resume</h2>
        <p className="text-neutral-400 font-light">Loading document...</p>
      </div>
    );
  }

  if (error || !url) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-10 text-center">
        <h2 className="text-2xl font-bold mb-4 tracking-tighter text-red-500">Error</h2>
        <p className="text-neutral-400 font-light max-w-md border border-red-500/20 bg-red-500/5 p-4 rounded-xl">
          {error || "Could not load resume"}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Sidebar */}
      <div className="w-48 border-r border-white/10 p-3 flex flex-col gap-1 bg-black/20">
        <div className="mb-4 px-3 py-2">
          <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Documents</h3>
        </div>
        
        <div className="w-full flex items-center gap-3 px-3 py-2 rounded-md bg-white/10 text-white text-sm font-medium">
          <FileText className="w-4 h-4" />
          Resume
        </div>
        
        <div className="mt-auto px-3 py-2 text-xs text-neutral-500">
          <p>Uploaded</p>
          <p className="text-neutral-400">February 8, 2026</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header with Download Button */}
        <div className="flex items-center justify-end p-3 border-b border-white/10">
          <a
            href={url}
            download="Arsalan_Hashmi_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-white/5 text-neutral-300 rounded-md text-xs font-medium hover:bg-white/10 hover:text-white transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </a>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 overflow-hidden">
          <iframe
            src={`${url}#toolbar=0&navpanes=0`}
            className="w-full h-full border-0"
            title="Resume PDF"
          />
        </div>
      </div>
    </div>
  );
}
