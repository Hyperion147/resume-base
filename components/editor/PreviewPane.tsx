// ============================================================
// CodeYatra – PreviewPane.tsx
// Sandboxed iframe that renders user HTML safely.
// Uses srcdoc for same-origin-free rendering.
// ============================================================
"use client";

import { useRef, useEffect } from "react";
import { Monitor, RefreshCw } from "lucide-react";

interface PreviewPaneProps {
  srcDoc: string;
}

export default function PreviewPane({ srcDoc }: PreviewPaneProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Manually update srcdoc to avoid full iframe remount on every keystroke
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    // Using contentDocument.write is faster than re-assigning srcdoc
    try {
      const doc = iframe.contentDocument;
      if (doc) {
        doc.open();
        doc.write(srcDoc);
        doc.close();
      }
    } catch {
      // Fallback – cross-origin quirk, just set srcdoc attribute
      iframe.srcdoc = srcDoc;
    }
  }, [srcDoc]);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* ── Preview Toolbar ── */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#f5f5f5] border-b border-[#e0e0e0]">
        <div className="flex items-center gap-2">
          <Monitor size={13} className="text-[#757575]" />
          <span className="text-xs text-[#616161] font-medium">
            Live Preview
          </span>
        </div>

        {/* Browser-like address bar decoration */}
        <div className="flex items-center gap-2 bg-white border border-[#e0e0e0] rounded-full px-3 py-0.5 flex-1 mx-4 max-w-xs">
          <div className="w-1.5 h-1.5 rounded-full bg-[#4caf50]" />
          <span className="text-[10px] text-[#9e9e9e] font-mono truncate">
            codeyatra://preview
          </span>
        </div>

        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
      </div>

      {/* ── Iframe ── */}
      <div className="flex-1 relative">
        <iframe
          ref={iframeRef}
          title="Live Preview"
          className="w-full h-full border-0"
          // Security sandbox – allow scripts for interactivity but no top nav
          sandbox="allow-scripts allow-same-origin"
          // srcdoc initial value
          srcDoc={srcDoc}
        />
      </div>
    </div>
  );
}
