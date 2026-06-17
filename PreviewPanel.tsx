"use client"

import { useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { DeviceSize } from "./EditorPage"

const DEVICE_CONFIG: Record<DeviceSize, { width: string; height: string; scale?: number }> = {
  desktop: { width: "100%", height: "100%" },
  tablet: { width: "768px", height: "1024px", scale: 0.85 },
  mobile: { width: "390px", height: "844px", scale: 0.9 },
}

interface Props {
  html: string
  device: DeviceSize
}

export function PreviewPanel({ html, device }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Inject html into iframe via srcdoc
  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = html
    }
  }, [html])

  const config = DEVICE_CONFIG[device]
  const isConstrained = device !== "desktop"

  if (!html) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0A0A0D]">
        <div className="text-center text-zinc-600">
          <div className="w-16 h-16 border border-[#27272A] rounded-2xl flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">✨</span>
          </div>
          <p className="text-sm">Générez un site pour voir l'aperçu</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-[#0A0A0D] flex items-center justify-center overflow-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={device}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="relative"
          style={
            isConstrained
              ? {
                  width: config.width,
                  height: config.height,
                  transform: `scale(${config.scale})`,
                  transformOrigin: "top center",
                  borderRadius: device === "mobile" ? "28px" : "12px",
                  boxShadow: "0 0 0 1px #27272A, 0 20px 60px rgba(0,0,0,0.5)",
                  overflow: "hidden",
                }
              : { width: "100%", height: "100%" }
          }
        >
          {/* Device frame for mobile/tablet */}
          {isConstrained && (
            <div className="absolute inset-0 pointer-events-none z-10 rounded-[inherit]">
              <div
                className="w-full h-full border-2 border-zinc-700/50 rounded-[inherit]"
                style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)" }}
              />
              {device === "mobile" && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-1.5 bg-zinc-700/60 rounded-full" />
              )}
            </div>
          )}
          <iframe
            ref={iframeRef}
            title="preview"
            sandbox="allow-scripts allow-forms allow-popups allow-modals"
            className="w-full h-full border-0 bg-white"
            style={isConstrained ? { borderRadius: "inherit" } : {}}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
