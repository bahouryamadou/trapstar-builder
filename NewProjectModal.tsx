"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { X, Loader2, Zap, Sparkles } from "lucide-react"
import { STYLE_PRESETS } from "@/lib/types"
import type { SiteStyle } from "@/lib/types"

interface Props {
  onClose: () => void
  onCreated: (id: string) => void
}

export function NewProjectModal({ onClose, onCreated }: Props) {
  const [name, setName] = useState("")
  const [prompt, setPrompt] = useState("")
  const [style, setStyle] = useState<SiteStyle>("modern")
  const [step, setStep] = useState<"form" | "generating">("form")
  const [progress, setProgress] = useState("")

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setStep("generating")

    const messages = [
      "Analyse du prompt...",
      "Conception du design...",
      "Génération des sections...",
      "Intégration des animations...",
      "Optimisation responsive...",
      "Finalisation du code...",
    ]

    let i = 0
    const interval = setInterval(() => {
      setProgress(messages[i % messages.length])
      i++
    }, 2500)

    try {
      const genRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style }),
      })
      const { html, error } = await genRes.json()

      if (error) throw new Error(error)

      const projectRes = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name || prompt.slice(0, 40),
          prompt,
          style,
          html_code: html,
        }),
      })
      const { project, error: projError } = await projectRes.json()

      if (projError) throw new Error(projError)
      onCreated(project.id)
    } catch {
      setStep("form")
    } finally {
      clearInterval(interval)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-[#18181B] border border-[#27272A] rounded-2xl w-full max-w-lg"
      >
        {step === "generating" ? (
          /* Generating state */
          <div className="p-8 text-center">
            <div className="relative w-16 h-16 mx-auto mb-5">
              <div className="absolute inset-0 rounded-full border-2 border-violet-600/20" />
              <div className="absolute inset-0 rounded-full border-2 border-violet-600 border-t-transparent animate-spin" />
              <div className="absolute inset-3 flex items-center justify-center">
                <Sparkles size={16} className="text-violet-400" />
              </div>
            </div>
            <h3 className="text-white font-semibold mb-2">Génération en cours</h3>
            <p className="text-zinc-400 text-sm mb-1">{progress || "Démarrage..."}</p>
            <p className="text-zinc-600 text-xs">Cela peut prendre 15 à 30 secondes</p>

            {/* Progress bar */}
            <div className="mt-6 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-violet-600 to-violet-400 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "90%" }}
                transition={{ duration: 25, ease: "easeOut" }}
              />
            </div>
          </div>
        ) : (
          /* Form state */
          <>
            <div className="flex items-center justify-between p-5 border-b border-[#27272A]">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-violet-400" />
                <h2 className="text-white font-semibold">Nouveau site</h2>
              </div>
              <button
                onClick={onClose}
                className="text-zinc-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-zinc-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Name */}
              <div>
                <label className="text-zinc-300 text-xs font-medium mb-1.5 block">
                  Nom du projet
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Mon super site..."
                  className="w-full bg-[#09090B] border border-[#27272A] rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors"
                />
              </div>

              {/* Prompt */}
              <div>
                <label className="text-zinc-300 text-xs font-medium mb-1.5 block">
                  Décrivez votre site <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ex: Site vitrine pour une agence de design graphique à Paris, spécialisée en branding et identité visuelle pour les startups tech..."
                  rows={4}
                  className="w-full bg-[#09090B] border border-[#27272A] rounded-lg px-3 py-2.5 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                />
                <p className="text-zinc-600 text-xs mt-1">Plus le prompt est détaillé, meilleur sera le résultat</p>
              </div>

              {/* Style */}
              <div>
                <label className="text-zinc-300 text-xs font-medium mb-2 block">Style visuel</label>
                <div className="grid grid-cols-4 gap-2">
                  {STYLE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setStyle(preset.id)}
                      className="relative p-2 rounded-xl border-2 transition-all text-center group"
                      style={{
                        borderColor: style === preset.id ? preset.color : "#27272A",
                        background: style === preset.id ? `${preset.color}15` : "transparent",
                      }}
                    >
                      <div className="text-xl mb-0.5">{preset.emoji}</div>
                      <div className="text-xs text-zinc-300 font-medium truncate">{preset.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-[#27272A] flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg py-2.5 text-sm font-medium transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim()}
                className="flex-2 flex-grow-[2] bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg py-2.5 text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles size={14} />
                Générer le site
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}
