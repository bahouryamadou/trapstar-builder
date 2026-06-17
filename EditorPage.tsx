"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import dynamic from "next/dynamic"
import { Toolbar } from "./Toolbar"
import { ChatPanel } from "./ChatPanel"
import { PreviewPanel } from "./PreviewPanel"
import type { Project, ChatMessage } from "@/lib/types"

const CodePanel = dynamic(() => import("./CodePanel").then((m) => m.CodePanel), {
  ssr: false,
  loading: () => (
    <div className="flex-1 bg-[#1E1E1E] flex items-center justify-center">
      <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
    </div>
  ),
})

export type DeviceSize = "mobile" | "tablet" | "desktop"
export type ViewMode = "preview" | "code"

interface Props {
  project: Project
}

export function EditorPage({ project }: Props) {
  const [html, setHtml] = useState(project.html_code)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [device, setDevice] = useState<DeviceSize>("desktop")
  const [view, setView] = useState<ViewMode>("preview")
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [projectName, setProjectName] = useState(project.name)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Auto-save every 30s when html changes
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      if (html && html !== project.html_code) handleSave()
    }, 30_000)
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [html])

  const handleChat = useCallback(async (instruction: string) => {
    if (!instruction.trim() || isGenerating) return

    setMessages((prev) => [...prev, { role: "user", content: instruction }])
    setIsGenerating(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ html, messages, instruction }),
      })
      const data = await res.json()

      if (data.html) {
        setHtml(data.html)
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "✅ Modification effectuée !" },
        ])
      } else {
        throw new Error(data.error ?? "Erreur inconnue")
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur lors de la modification"
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `❌ ${msg}` },
      ])
    } finally {
      setIsGenerating(false)
    }
  }, [html, messages, isGenerating])

  const handleSave = useCallback(async () => {
    setIsSaving(true)
    try {
      await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ html_code: html, name: projectName }),
      })
      setSavedAt(new Date())
    } finally {
      setIsSaving(false)
    }
  }, [html, project.id, projectName])

  const handleExport = useCallback(() => {
    const blob = new Blob([html], { type: "text/html;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [html, projectName])

  const handleCopyLink = useCallback(() => {
    // Generate a data URL for sharing
    const encoded = encodeURIComponent(html)
    const dataUrl = `data:text/html,${encoded}`
    navigator.clipboard.writeText(dataUrl)
  }, [html])

  return (
    <div className="flex flex-col h-screen bg-[#09090B] overflow-hidden">
      <Toolbar
        projectName={projectName}
        onNameChange={setProjectName}
        device={device}
        onDeviceChange={setDevice}
        view={view}
        onViewChange={setView}
        onSave={handleSave}
        onExport={handleExport}
        isSaving={isSaving}
        savedAt={savedAt}
        projectStyle={project.style}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Chat sidebar */}
        <ChatPanel
          messages={messages}
          onSend={handleChat}
          isGenerating={isGenerating}
          currentStyle={project.style}
        />

        {/* Main area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {view === "preview" ? (
            <PreviewPanel html={html} device={device} />
          ) : (
            <CodePanel html={html} onChange={setHtml} />
          )}
        </div>
      </div>
    </div>
  )
}
