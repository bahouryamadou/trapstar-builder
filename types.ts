export type SiteStyle =
  | "luxe"
  | "ia"
  | "3d"
  | "agence"
  | "portfolio"
  | "restaurant"
  | "immobilier"
  | "modern"

export interface Project {
  id: string
  user_id: string
  name: string
  description: string
  style: SiteStyle
  prompt: string
  html_code: string
  thumbnail?: string
  created_at: string
  updated_at: string
}

export interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export interface StylePreset {
  id: SiteStyle
  label: string
  emoji: string
  description: string
  color: string
}

export const STYLE_PRESETS: StylePreset[] = [
  { id: "luxe",       label: "Luxe",        emoji: "💎", description: "Premium, or & sombre",     color: "#D4AF37" },
  { id: "ia",         label: "IA / Tech",   emoji: "🤖", description: "Futuriste, néon & glass",  color: "#3B82F6" },
  { id: "3d",         label: "3D",          emoji: "🌐", description: "Profondeur & effets visuels", color: "#00FFFF" },
  { id: "agence",     label: "Agence",      emoji: "🏢", description: "Bold, typographique",       color: "#F59E0B" },
  { id: "portfolio",  label: "Portfolio",   emoji: "🎨", description: "Minimal & élégant",         color: "#EC4899" },
  { id: "restaurant", label: "Restaurant",  emoji: "🍽️", description: "Chaleureux & appétissant",  color: "#EF4444" },
  { id: "immobilier", label: "Immo",        emoji: "🏠", description: "Confiance & professionalisme", color: "#10B981" },
  { id: "modern",     label: "Moderne",     emoji: "✨", description: "Clean & contemporain",      color: "#8B5CF6" },
]
