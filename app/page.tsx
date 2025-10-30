"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import HeroSection from "@/components/hero-section"
import FeaturesTopSection from "@/components/features-top-section"
import FeaturesBottomSection from "@/components/features-bottom-section"
import TechStackSection from "@/components/tech-stack-section"
import VoiceAssistant from "@/components/voice-assistant"
import AdvantagesSection from "@/components/advantages-section"
import ConclusionSection from "@/components/conclusion-section"
import ArchitectureFlowBox from "@/components/architecture-flow-box"
import TimelineGanttBox from "@/components/timeline-gantt-box"
import AppPagesSlider from "@/components/app-pages-slider"

export default function Home() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDarkMode =
      localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)
    setIsDark(isDarkMode)
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    if (newIsDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Fluento
            </span>
          </div>
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        <HeroSection />
        <FeaturesTopSection />
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <AppPagesSlider />
        </section>
        <FeaturesBottomSection />
        <ArchitectureFlowBox />
        <TimelineGanttBox />
        <TechStackSection />
        <AdvantagesSection />
        <ConclusionSection />

        {/* CTA Section
        <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Ready to Experience Seamless Communication?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              Join thousands of users who stay connected with Fluento, online or offline.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Download Now
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </section> */}
      </main>

      {/* Voice Assistant */}
      <VoiceAssistant />
    </div>
  )
}
