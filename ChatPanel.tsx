"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Loader2, Bot, User, Sparkles, ChevronDown } from "lucide-react"
import type { ChatMessage, SiteStyle } from "@/lib/types"

const QUICK_ACTIONS = [
  "Rends le hero plus impactant avec un titre plus grand",
  "Ajoute une section témoignages avec 3 avis clients",
  "Change les couleurs en mode sombre élégant",
  "Ajoute des animations au scroll sur toutes les sections",
  "Crée un formulaire de contact professionnel",
  "Ajoute une FAQ avec 5 questions-réponses",
  "Rends le site 100% responsive mobile",
  "Ajoute un pricing avec 3 plans tarifaires",
]

interface Props {
  messages: ChatMessage[]
  onSend: (msg: string) => void
  isGenerating: boolean
  currentStyle: SiteStyle
}

export function ChatPanel({ messages, onSend, isGenerating, currentStyle }: Props) {
  const [input, setInput] = useState("")
  const [showQuick, setShowQuick] = useState(messages.length === 0)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isGenerating])

  const handleSend = () => {
    const text = input.trim()
    if (!text || isGenerating) return
    setInput("")
    setShowQuick(false)
    if (textareaRef.current) textareaRef.current.style.height = "auto"
    onSend(text)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleTextarea = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
    e.target.style.height = "auto"
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`
  }

  return (
    <div className="w-72 xl:w-80 border-r border-[#27272A] flex flex-col bg-[#0F0F12] shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#27272A] shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-violet-600/20 flex items-center justify-center">
            <Bot size={13} className="text-violet-400" />
          </div>
          <div>
            <p className="text-white text-xs font-medium">Assistant IA</p>
            <p className="text-zinc-600 text-[10px]">Style: {currentStyle}</p>
          </div>
          <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Welcome */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-violet-600/10 border border-violet-600/20 rounded-xl p-3"
          >
            <p className="text-violet-300 text-xs font-medium mb-1 flex items-center gap-1.5">
              <Sparkles size={11} />
              Site généré avec succès !
            </p>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Décrivez les modifications souhaitées. L'IA mettra à jour votre site en temps réel.
            </p>
          </motion.div>
        )}

        {/* Quick actions */}
        {showQuick && messages.length === 0 && (
          <div>
            <button
              onClick={() => setShowQuick(false)}
              className="flex items-center gap-1 text-zinc-600 text-[10px] mb-2 hover:text-zinc-400 transition-colors"
            >
              <ChevronDown size={10} />
              Actions rapides
            </button>
            <div className="space-y-1.5">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action}
                  onClick={() => { setShowQuick(false); onSend(action) }}
                  className="w-full text-left text-[11px] text-zinc-400 hover:text-white bg-[#18181B] hover:bg-[#27272A] border border-transparent hover:border-[#27272A] rounded-lg px-2.5 py-2 transition-all leading-relaxed"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat messages */}
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center mt-0.5 ${
                  msg.role === "user"
                    ? "bg-violet-600"
                    : "bg-[#27272A]"
                }`}
              >
                {msg.role === "user" ? (
                  <User size={10} className="text-white" />
                ) : (
                  <Bot size={10} className="text-zinc-300" />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                  msg.role === "user"
                    ? "bg-violet-600 text-white rounded-tr-sm"
                    : "bg-[#18181B] text-zinc-300 border border-[#27272A] rounded-tl-sm"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2"
          >
            <div className="w-5 h-5 rounded-full bg-[#27272A] shrink-0 flex items-center justify-center mt-0.5">
              <Bot size={10} className="text-zinc-300" />
            </div>
            <div className="bg-[#18181B] border border-[#27272A] rounded-xl rounded-tl-sm px-3 py-2.5 flex items-center gap-1.5">
              <div className="flex gap-1">
                {[0, 0.2, 0.4].map((delay) => (
                  <motion.div
                    key={delay}
                    className="w-1.5 h-1.5 rounded-full bg-violet-400"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay }}
                  />
                ))}
              </div>
              <span className="text-[10px] text-zinc-500">Modification en cours...</span>
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-[#27272A] shrink-0">
        <div className="bg-[#18181B] border border-[#27272A] rounded-xl overflow-hidden focus-within:border-violet-500 transition-colors">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleTextarea}
            onKeyDown={handleKey}
            placeholder="Modifie le site... (Entrée pour envoyer)"
            rows={2}
            disabled={isGenerating}
            className="w-full bg-transparent px-3 pt-2.5 pb-1 text-xs text-white placeholder-zinc-600 resize-none focus:outline-none leading-relaxed disabled:opacity-50"
            style={{ minHeight: "52px" }}
          />
          <div className="flex items-center justify-between px-2.5 pb-2">
            <span className="text-zinc-700 text-[10px]">Shift+Entrée = nouvelle ligne</span>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isGenerating}
              className="w-6 h-6 bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg flex items-center justify-center transition-colors"
            >
              {isGenerating ? (
                <Loader2 size={11} className="text-white animate-spin" />
              ) : (
                <Send size={11} className="text-white" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
