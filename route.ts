import { NextRequest, NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import type { ChatMessage } from "@/lib/types"

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const CHAT_MODEL = process.env.CLAUDE_CHAT_MODEL ?? "claude-sonnet-4-6"

export async function POST(req: NextRequest) {
  try {
    const {
      html,
      instruction,
    }: {
      html: string
      messages: ChatMessage[]
      instruction: string
    } = await req.json()

    if (!html || !instruction?.trim()) {
      return NextResponse.json({ error: "HTML et instruction requis" }, { status: 400 })
    }

    const message = await anthropic.messages.create({
      model: CHAT_MODEL,
      max_tokens: 8192,
      system: `Tu es un expert en développement web spécialisé en modification de sites HTML/CSS/JS.

RÈGLES STRICTES:
- Retourne UNIQUEMENT le code HTML complet modifié. Aucune explication.
- Commence par <!DOCTYPE html> et finis par </html>
- Conserve TOUS les éléments existants (scripts CDN, fonts, styles, animations)
- Modifie SEULEMENT ce qui est demandé par l'instruction
- Préserve la qualité visuelle et le style d'origine
- Si l'instruction demande d'ajouter du contenu, intègre-le harmonieusement
- Aucun markdown, aucun commentaire avant/après le HTML`,
      messages: [
        {
          role: "user",
          content: `Voici le site HTML actuel (${html.length} caractères):

${html}

---
INSTRUCTION: ${instruction}

Retourne le HTML complet modifié:`,
        },
      ],
    })

    const raw = message.content[0].type === "text" ? message.content[0].text : ""
    const newHtml = raw
      .replace(/^```html\n?/i, "")
      .replace(/^```\n?/i, "")
      .replace(/\n?```$/i, "")
      .trim()

    if (!newHtml.includes("<!DOCTYPE") && !newHtml.includes("<html")) {
      return NextResponse.json({ error: "Réponse invalide du modèle" }, { status: 500 })
    }

    return NextResponse.json({ html: newHtml })
  } catch (err) {
    console.error("[chat]", err)
    return NextResponse.json({ error: "Modification échouée" }, { status: 500 })
  }
}
