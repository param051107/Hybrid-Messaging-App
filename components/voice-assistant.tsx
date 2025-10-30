"use client"

import { useState, useEffect } from "react"
import { Mic, X } from "lucide-react"

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasSpoken, setHasSpoken] = useState(false)

  useEffect(() => {
    // Auto-open on first visit
    const hasVisited = localStorage.getItem("visited-hybrid-app")
    if (!hasVisited) {
      setTimeout(() => setIsOpen(true), 1000)
      localStorage.setItem("visited-hybrid-app", "true")
    }
  }, [])

  const handleSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(
      "Welcome to Hybrid Messaging App. The revolutionary platform that combines online chat with offline SMS support. Stay connected, anywhere, anytime.",
    )
    utterance.rate = 0.9
    utterance.pitch = 1
    window.speechSynthesis.speak(utterance)
    setHasSpoken(true)
  }

  return (
    <>
      {/* Voice Assistant Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center z-40 hover:scale-110"
        aria-label="Voice Assistant"
      >
        <Mic className="w-6 h-6" />
      </button>

      {/* Voice Assistant Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-card border border-border rounded-xl shadow-2xl p-6 z-40 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-lg">Welcome Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-secondary rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-muted-foreground mb-6 text-sm">
            Click the button below to hear about Hybrid Messaging App's amazing features.
          </p>

          <button
            onClick={handleSpeak}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Mic className="w-4 h-4" />
            {hasSpoken ? "Play Again" : "Listen Now"}
          </button>

          <p className="text-xs text-muted-foreground mt-4 text-center">🎙️ Voice assistant powered by Web Speech API</p>
        </div>
      )}
    </>
  )
}
