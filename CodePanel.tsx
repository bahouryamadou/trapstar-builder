"use client"

import Editor from "@monaco-editor/react"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

interface Props {
  html: string
  onChange: (html: string) => void
}

export function CodePanel({ html, onChange }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(html)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#1E1E1E]">
      {/* Code toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#27272A] bg-[#1E1E1E] shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-zinc-400 text-xs font-mono">index.html</span>
          <span className="text-zinc-600 text-xs">{(html.length / 1024).toFixed(1)} KB</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors text-xs"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-400" />
              <span className="text-emerald-400">Copié !</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              Copier
            </>
          )}
        </button>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="html"
          value={html}
          onChange={(val) => val !== undefined && onChange(val)}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', Menlo, monospace",
            fontLigatures: true,
            lineNumbers: "on",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            renderLineHighlight: "all",
            smoothScrolling: true,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            padding: { top: 12, bottom: 12 },
            tabSize: 2,
            formatOnPaste: true,
            formatOnType: false,
          }}
        />
      </div>
    </div>
  )
}
