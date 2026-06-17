import type { SiteStyle } from "./types"

export const STYLE_INSTRUCTIONS: Record<SiteStyle, string> = {
  luxe: `
    STYLE LUXE PREMIUM:
    - Fond: #0A0A0A ou #0D0B08 (noir chaud)
    - Accents: or #D4AF37, #F5D061, champagne #E8D5A3
    - Typographie: Playfair Display (titres) + Cormorant Garamond (body) via Google Fonts
    - Espacement: très généreux (padding: 6-8rem entre sections)
    - Animations: fondu subtil, défilement doux
    - Éléments: lignes fines dorées, ornements SVG discrets, overlap photos
    - Sections: Hero plein écran cinématique, services avec icônes élégantes, 
      galerie magazine, testimonials avec grandes citations, footer minimal
    - Ton: exclusif, sophistiqué, intemporel
  `,
  ia: `
    STYLE IA / TECH FUTURISTE:
    - Fond: #020617 (slate très foncé)
    - Accents: bleu #3B82F6, violet #8B5CF6, cyan #06B6D4
    - Background: grille SVG de points ou lignes en opacity 0.15
    - Typographie: Space Grotesk (titres) + Inter (body) + JetBrains Mono (code)
    - Effets: glassmorphism (backdrop-blur, border opacity), glow effects
    - Éléments: badges tech (tags comme BETA, v2.0, etc.), 
      terminal-style code snippets, métriques animées, 
      cartes flottantes avec ombre colorée
    - Animations: typing effect sur le héro, scan lines, 
      counter incrementing pour les stats
    - Sections: Hero avec démo produit, features en grille glassmorphism,
      intégrations/stack tech, pricing cards, API snippet
    - Ton: technique, innovant, cutting-edge
  `,
  "3d": `
    STYLE 3D / NÉON FUTURISTE:
    - Fond: #000000 pur
    - Couleurs: cyan #00FFFF, magenta #FF00FF, jaune #FFFF00 (néons)
    - Typography: ultra-bold, lettres espacées, uppercase pour les titres
    - Effets CSS: text-shadow néon coloré (0 0 10px, 0 0 20px, 0 0 40px),
      border néon glowing, perspective transforms
    - Background: gradient radial lointain (couleur/transparent), 
      grille en perspective (transform: perspective(500px) rotateX(45deg))
    - Animations: pulse sur les néons, float animation (translateY),
      rotate lent sur les éléments géométriques
    - Éléments géométriques: hexagones SVG, cercles concentriques, 
      lignes diagonales en motion
    - Sections: Hero full-screen immersif, features avec icônes géométriques néon,
      showcase en 3D perspective, stats avec compteurs animés
    - Ton: immersif, futuriste, artistique
  `,
  agence: `
    STYLE AGENCE CRÉATIVE:
    - Fond: blanc #FFFFFF ou off-white #F8F8F6
    - Accents: noir pur + 1 couleur vive (rouge #FF3333 ou orange #FF6B00)
    - Typographie: system-ui ultra-bold (font-weight: 900) à 5-8rem, 
      corps en Inter 16px/1.6
    - Layout: asymétrique, éléments qui se chevauchent, 
      marges négatives intentionnelles
    - Éléments: grands numéros de section (01, 02...), 
      texte en uppercase, lignes horizontales HR stylées,
      images full-bleed qui débordent
    - Animations: slide-in rapide des textes, counter pour les stats
    - Sections: Hero avec headline massive + CTA, 
      Work/Portfolio en grille asymétrique,
      Services en liste accordéon, About avec stats clés,
      Clients logos, Contact CTA full-width
    - Ton: audacieux, confiant, créatif
  `,
  portfolio: `
    STYLE PORTFOLIO PERSONNEL:
    - Fond: blanc ou gris très clair #F5F5F5
    - Accents: 1 couleur d'accent (ex: indigo #4F46E5) + noir
    - Typographie: serif élégant pour les titres + sans-serif propre pour le corps
    - Layout: espacé, beaucoup de whitespace, respirant
    - Éléments: grille de projets hover (échelle + overlay),
      skills en tags propres, timeline d'expérience,
      avatar/photo de profil élégante
    - Animations: hover subtils sur les projets, fade-in au scroll
    - Sections: Hero personnel avec intro courte et percutante,
      À propos (bio + valeurs), Projets (grille filtrée),
      Stack technologique, Expérience/timeline,
      Contact simple et direct
    - Ton: personnel, authentique, élégant
  `,
  restaurant: `
    STYLE RESTAURANT / FOOD:
    - Fond: crème chaud #FDF8F0 ou noir pour fine dining
    - Accents: rouge bordeaux #722F37, or chaud #C8A96E, vert herbe #4A7C59
    - Typographie: serif pour le nom du resto, handwriting pour accents,
      corps en inter/lato
    - Éléments: placeholders visuels appétissants (SVG food illustré),
      menu avec catégories et prix stylés, badges (Végétarien, Nouveau, etc.),
      horaires/réservation très visibles, étoiles d'avis
    - Sections: Hero avec nom du resto et photo hero,
      Menu du jour / Spécialités, Menu complet par catégories,
      Histoire/Chef, Réservation CTA avec formulaire, 
      Adresse/Horaires/Carte placeholder, Galerie ambiance
    - Ton: chaleureux, appétissant, accueillant
  `,
  immobilier: `
    STYLE IMMOBILIER:
    - Fond: blanc #FFFFFF avec sections alternées gris clair #F8FAFC
    - Accents: bleu marine #1E3A5F, or #C8943A, vert succès #059669
    - Typographie: Inter bold pour les prix, serif pour le prestige
    - Éléments: cartes propriétés avec badges NOUVEAU/VENDU/EXCLUSIF,
      prix proéminents, surface/pièces/SDB iconographiés,
      formulaire de recherche avec filtres,
      statistiques d'agence (X biens vendus, X ans d'expérience)
    - Sections: Hero avec searchbar de recherche,
      Propriétés en vedette (grille de cartes),
      Services de l'agence, Chiffres clés,
      Équipe d'agents, Avis clients, Estimez votre bien CTA,
      Contact/formulaire
    - Ton: professionnel, rassurant, expert
  `,
  modern: `
    STYLE MODERNE / SAAS:
    - Fond: #FFFFFF ou zinc #09090B (dark mode)
    - Accents: violet #7C3AED, indigo #4F46E5
    - Typographie: Inter pour tout, bold pour les titres
    - Layout: sections bien définies avec padding généreux,
      grille de cards avec ombres douces, border-radius: 12-16px
    - Éléments: cards avec hover effect (translateY + shadow),
      badges de features, pricing cards avec plan populaire mis en avant,
      logos de clients en strip animé, FAQ accordéon
    - Animations: fade-in au scroll, hover micro-interactions
    - Sections: Hero avec headline + CTA + screenshot produit,
      Social proof (logos clients), Features (grille 3 colonnes),
      Comment ça marche (étapes), Pricing, Testimonials, FAQ, Footer
    - Ton: professionnel, modern, conversion-focused
  `,
}
