"use client"

import { useEffect, useRef } from "react"
import { MessageCircle, Zap } from "lucide-react"

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const elements = containerRef.current.querySelectorAll(".float-element")
      elements.forEach((el) => {
        const element = el as HTMLElement
        const speed = Number.parseFloat(element.dataset.speed || "0.5")
        const offsetX = (x - rect.width / 2) * speed * 0.05
        const offsetY = (y - rect.height / 2) * speed * 0.05
        element.style.transform = `translate(${offsetX}px, ${offsetY}px)`
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20"
    >
      {/* Background gradient - keeping this as it's the section background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 -z-10" />

      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-blue-400/50">
              <Zap className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-blue-500">Next-Gen Messaging</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
              Connect{" "}
              <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">Anywhere</span>,
              Anytime
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Revolutionary hybrid messaging platform combining real-time online chat with offline SMS support. Stay
              connected, no matter the network condition.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-lg border-2 border-blue-500 text-blue-500 font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
            <button className="px-8 py-4 rounded-lg border-2 border-blue-400/50 hover:border-blue-400 font-semibold transition-all duration-300">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="space-y-2">
              <p className="text-3xl font-bold text-blue-500">100%</p>
              <p className="text-sm text-muted-foreground">Uptime</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-blue-600">24/7</p>
              <p className="text-sm text-muted-foreground">Connected</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-blue-500">Secure</p>
              <p className="text-sm text-muted-foreground">Encrypted</p>
            </div>
          </div>
        </div>

        {/* Right 3D Visual */}
        <div className="relative h-96 md:h-full min-h-96 flex items-center justify-center">
          {/* 3D-like card stack effect */}
          <div className="relative w-full max-w-sm">
            {/* Back card */}
            <div className="absolute inset-0 rounded-2xl transform rotate-3 translate-y-4 translate-x-4 border-2 border-blue-300/30" />
            
            {/* Middle card */}
            <div className="absolute inset-0 rounded-2xl transform -rotate-2 translate-y-2 border-2 border-blue-400/40" />
            
            {/* Front card */}
            <div className="relative rounded-2xl p-8 border-2 border-blue-400 shadow-2xl shadow-blue-500/30 animate-float">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg border-2 border-blue-500 flex items-center justify-center animate-glow">
                    <MessageCircle className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="font-semibold">Online Chat</p>
                    <p className="text-sm text-muted-foreground">Real-time messaging</p>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-blue-500/30 to-blue-600/30" />

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-sm">Connected to 5 contacts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    <span className="text-sm">2 active group chats</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="text-sm">Offline SMS ready</span>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-blue-500/30 to-blue-600/30" />

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Status</span>
                  <span className="text-xs font-semibold text-blue-600">Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-10 right-10 float-element" data-speed="2">
        <div className="w-16 h-16 rounded-lg border-2 border-blue-500 flex items-center justify-center">
          <Zap className="w-8 h-8 text-blue-500" />
        </div>
      </div>

      <div className="absolute bottom-20 left-0 float-element" data-speed="1.5">
        <div className="w-12 h-12 rounded-full border-2 border-blue-500" />
      </div>
    </section>
  )
}