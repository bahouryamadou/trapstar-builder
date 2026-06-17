"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, LogOut, Zap, Search, Trash2, ExternalLink } from "lucide-react"
import { createClient } from "@/lib/supabase"
import { NewProjectModal } from "./NewProjectModal"
import type { Project } from "@/lib/types"

interface Props {
  user: { email: string }
}

function formatDate(str: string) {
  return new Date(str).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

const STYLE_COLORS: Record<string, string> = {
  luxe: "#D4AF37", ia: "#3B82F6", "3d": "#00FFFF",
  agence: "#F59E0B", portfolio: "#EC4899",
  restaurant: "#EF4444", immobilier: "#10B981", modern: "#8B5CF6",
}

const STYLE_EMOJIS: Record<string, string> = {
  luxe: "💎", ia: "🤖", "3d": "🌐", agence: "🏢",
  portfolio: "🎨", restaurant: "🍽️", immobilier: "🏠", modern: "✨",
}

export function DashboardPage({ user }: Props) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const fetchProjects = useCallback(async () => {
    const res = await fetch("/api/projects")
    const data = await res.json()
    setProjects(data.projects ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth")
  }

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!confirm("Supprimer ce projet ?")) return
    setDeletingId(id)
    await fetch(`/api/projects/${id}`, { method: "DELETE" })
    setProjects((prev) => prev.filter((p) => p.id !== id))
    setDeletingId(null)
  }

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#09090B]">
      {/* Header */}
      <header className="border-b border-[#27272A] bg-[#09090B]/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
              <Zap size={13} className="text-white" />
            </div>
            <span className="text-white font-semibold">WebGen</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-zinc-500 text-xs hidden sm:block">{user.email}</span>
            <button
              onClick={handleLogout}
              className="text-zinc-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-zinc-800"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Mes projets</h1>
          <p className="text-zinc-400 text-sm">
            {projects.length} site{projects.length !== 1 ? "s" : ""} créé{projects.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="w-full bg-[#18181B] border border-[#27272A] rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors pulse-glow"
          >
            <Plus size={16} />
            <span>Nouveau site</span>
          </button>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton rounded-xl h-48" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-16 h-16 bg-[#18181B] rounded-2xl flex items-center justify-center mb-4 border border-[#27272A]">
              <Zap size={24} className="text-violet-500" />
            </div>
            <h3 className="text-white font-medium mb-2">
              {search ? "Aucun projet trouvé" : "Créez votre premier site"}
            </h3>
            <p className="text-zinc-500 text-sm mb-6 max-w-xs">
              {search
                ? `Aucun résultat pour "${search}"`
                : "Décrivez votre site en quelques mots et l'IA s'occupe du reste"}
            </p>
            {!search && (
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Plus size={16} />
                Créer un site
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence>
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => router.push(`/editor/${project.id}`)}
                  className="group bg-[#18181B] border border-[#27272A] rounded-xl overflow-hidden cursor-pointer hover:border-zinc-600 transition-all hover:-translate-y-0.5"
                >
                  {/* Thumbnail / Placeholder */}
                  <div
                    className="h-32 flex items-center justify-center relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${STYLE_COLORS[project.style] ?? "#8B5CF6"}18, ${STYLE_COLORS[project.style] ?? "#8B5CF6"}08)`,
                    }}
                  >
                    <span className="text-4xl select-none">{STYLE_EMOJIS[project.style] ?? "✨"}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/50 to-transparent" />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <div className="bg-white/10 backdrop-blur rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-white text-xs font-medium">
                        <ExternalLink size={12} />
                        Ouvrir
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium truncate">{project.name}</p>
                        <p className="text-zinc-500 text-xs mt-0.5">{formatDate(project.updated_at)}</p>
                      </div>
                      <button
                        onClick={(e) => handleDelete(project.id, e)}
                        disabled={deletingId === project.id}
                        className="text-zinc-600 hover:text-red-400 transition-colors p-1 rounded opacity-0 group-hover:opacity-100 shrink-0"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    {/* Style badge */}
                    <div className="mt-2">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{
                          color: STYLE_COLORS[project.style] ?? "#8B5CF6",
                          background: `${STYLE_COLORS[project.style] ?? "#8B5CF6"}18`,
                        }}
                      >
                        {project.style}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <NewProjectModal
            onClose={() => setShowModal(false)}
            onCreated={(id) => router.push(`/editor/${id}`)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
