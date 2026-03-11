// ============================================================
// CodeYatra – EditorContainer.tsx
// Monaco editor wrapper with toolbar
// ============================================================
"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import type { editor } from "monaco-editor";
import { RotateCcw, Play } from "lucide-react";

// Dynamically import Monaco to avoid SSR issues
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-[#1e1e2e]">
      <div className="text-[#cba6f7] font-mono text-sm animate-pulse">
        Loading editor…
      </div>
    </div>
  ),
});

interface EditorContainerProps {
  code: string;
  onCodeChange: (value: string | undefined) => void;
  onReset: () => void;
  progress: number;
}

export default function EditorContainer({
  code,
  onCodeChange,
  onReset,
  progress,
}: EditorContainerProps) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  function handleMount(ed: editor.IStandaloneCodeEditor) {
    editorRef.current = ed;
    // Force layout after mount to fix Monaco sizing bug
    setTimeout(() => ed.layout(), 100);
  }

  return (
    <div className="flex flex-col h-full bg-[#1e1e2e]">
      {/* ── Toolbar ── */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#181825] border-b border-[#313244]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#a6adc8]">index.html</span>
          <span className="text-[10px] bg-[#313244] text-[#cba6f7] px-2 py-0.5 rounded-full">
            HTML
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Progress bar */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#a6adc8] font-mono">
              {progress}%
            </span>
            <div className="w-24 h-1.5 bg-[#313244] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#a6e3a1] to-[#94e2d5] rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            onClick={onReset}
            title="Reset to starter code"
            className="flex items-center gap-1.5 text-[10px] text-[#a6adc8] hover:text-[#cdd6f4] bg-[#313244] hover:bg-[#45475a] px-2.5 py-1 rounded-md transition-all"
          >
            <RotateCcw size={11} />
            Reset
          </button>
        </div>
      </div>

      {/* ── Monaco Editor ── */}
      <div className="flex-1 overflow-hidden">
        <MonacoEditor
          height="100%"
          language="html"
          theme="vs-dark"
          value={code}
          onChange={onCodeChange}
          onMount={handleMount}
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontLigatures: true,
            lineNumbers: "on",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            tabSize: 2,
            automaticLayout: true,
            padding: { top: 16, bottom: 16 },
            lineHeight: 22,
            cursorBlinking: "smooth",
            renderLineHighlight: "gutter",
            scrollbar: {
              verticalScrollbarSize: 6,
              horizontalScrollbarSize: 6,
            },
          }}
        />
      </div>
    </div>
  );
}
