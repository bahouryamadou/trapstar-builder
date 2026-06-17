"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Zap, ArrowLeft, Monitor, Tablet, Smartphone,
  Eye, Code2, Save, Download, CheckCircle2, Loader2, ChevronDown
} from "lucide-react"
import type { DeviceSize, ViewMode } from "./EditorPage"
import type { SiteStyle } from "@/lib/types"

interface Props {
  projectName: string
  onNameChange: (n: string) => void
  device: DeviceSize
  onDeviceChange: (d: DeviceSize) => void
  view: ViewMode
  onViewChange: (v: ViewMode) => void
  onSave: () => void
  onExport: () => void
  isSaving: boolean
  savedAt: Date | null
  projectStyle: SiteStyle
}

const DEVICES: { id: DeviceSize; icon: React.FC<{size: number}>; label: string }[] = [
  { id: "desktop", icon: Monitor, label: "Bureau" },
  { id: "tablet", icon: Tablet, label: "Tablette" },
  { id: "mobile", icon: Smartphone, label: "Mobile" },
]

export function Toolbar({
  projectName, onNameChange,
  device, onDeviceChange,
  view, onViewChange,
  onSave, onExport,
  isSaving, savedAt,
}: Props) {
  const [editingName, setEditingName] = useState(false)
  const [showExport, setShowExport] = useState(false)

  const formatSavedAt = (d: Date) => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - d.getTime()) / 1000)
    if (diff < 60) return "À l'instant"
    if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`
    return d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <header className="h-12 border-b border-[#27272A] bg-[#18181B] flex items-center px-3 gap-3 shrink-0 z-30">
      {/* Back */}
      <Link
        href="/dashboard"
        className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors text-xs shrink-0"
      >
        <ArrowLeft size={14} />
      </Link>

      <div className="w-px h-5 bg-zinc-700" />

      {/* Logo */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div className="w-5 h-5 bg-violet-600 rounded flex items-center justify-center">
          <Zap size={10} className="text-white" />
        </div>
      </div>

      {/* Project name */}
      <div className="flex items-center min-w-0">
        {editingName ? (
          <input
            autoFocus
            value={projectName}
            onChange={(e) => onNameChange(e.target.value)}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => e.key === "Enter" && setEditingName(false)}
            className="bg-transparent text-white text-sm font-medium focus:outline-none border-b border-violet-500 px-0 min-w-0 w-48"
          />
        ) : (
          <button
            onClick={() => setEditingName(true)}
            className="text-white text-sm font-medium hover:text-zinc-300 transition-colors truncate max-w-[160px]"
          >
            {projectName}
          </button>
        )}
      </div>

      {/* Center: device switcher */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-0.5 bg-[#09090B] border border-[#27272A] rounded-lg p-0.5">
          {DEVICES.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onDeviceChange(id)}
              title={label}
              className="relative px-2.5 py-1.5 rounded-md transition-colors"
            >
              {device === id && (
                <motion.div
                  layoutId="device-pill"
                  className="absolute inset-0 bg-[#27272A] rounded-md"
                />
              )}
              <Icon size={14} className={`relative z-10 ${device === id ? "text-white" : "text-zinc-500"}`} />
            </button>
          ))}
        </div>
      </div>

      {/* View tabs */}
      <div className="flex items-center gap-0.5 bg-[#09090B] border border-[#27272A] rounded-lg p-0.5">
        {(["preview", "code"] as ViewMode[]).map((v) => (
          <button
            key={v}
            onClick={() => onViewChange(v)}
            className="relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-md transition-colors text-xs font-medium"
          >
            {view === v && (
              <motion.div
                layoutId="view-pill"
                className="absolute inset-0 bg-[#27272A] rounded-md"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {v === "preview" ? <Eye size={12} /> : <Code2 size={12} />}
              <span className={view === v ? "text-white" : "text-zinc-500"}>
                {v === "preview" ? "Aperçu" : "Code"}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Save status */}
      {savedAt && !isSaving && (
        <div className="flex items-center gap-1 text-zinc-500 text-xs shrink-0">
          <CheckCircle2 size={11} className="text-emerald-500" />
          <span className="hidden sm:block">{formatSavedAt(savedAt)}</span>
        </div>
      )}

      {/* Save button */}
      <button
        onClick={onSave}
        disabled={isSaving}
        className="flex items-center gap-1.5 bg-[#09090B] border border-[#27272A] hover:border-zinc-500 text-zinc-300 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all disabled:opacity-50"
      >
        {isSaving ? <Loader2 size={12} className="animate-spin" /> : <Save size={12} />}
        Sauvegarder
      </button>

      {/* Export */}
      <div className="relative">
        <button
          onClick={() => setShowExport(!showExport)}
          className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
        >
          <Download size={12} />
          Exporter
          <ChevronDown size={10} />
        </button>
        {showExport && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowExport(false)} />
            <div className="absolute right-0 top-full mt-1 bg-[#18181B] border border-[#27272A] rounded-xl p-1 z-50 w-52 shadow-xl">
              <button
                onClick={() => { onExport(); setShowExport(false) }}
                className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 transition-colors text-sm text-zinc-300 hover:text-white"
              >
                <Download size={13} />
                Télécharger HTML
              </button>
              <div className="px-3 py-2 text-xs text-zinc-600 border-t border-[#27272A] mt-1">
                Export Next.js & Vercel — bientôt disponible
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
