"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TimelineGanttBox() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Timeline and Gantt chart images
  const slides = [
    {
      image: "/timeline.png",
    },
    {
      image: "/gantchart.png",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">Development Timeline & Gantt Chart</h1>
          <p className="text-xl text-muted-foreground">Project schedule, milestones, and task allocation for Fluento development</p>
        </div>
        
        {/* Main Container with Blue Glow */}
        <div className="relative w-full h-[80vh] min-h-[700px] rounded-3xl overflow-hidden border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-purple-500/10 shadow-2xl">
          {/* Glowing effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl -z-10 animate-pulse-slow"></div>
          <div className="absolute inset-0 rounded-3xl border-2 border-blue-400/40 shadow-[0_0_60px_rgba(59,130,246,0.3)]"></div>
          
          {/* Left Navigation Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-blue-600/90 hover:bg-blue-700 border-2 border-blue-400 text-white h-16 w-16 shadow-2xl shadow-blue-500/40 backdrop-blur-sm transition-all duration-300 hover:scale-110 z-20"
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>

          {/* Right Navigation Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-blue-600/90 hover:bg-blue-700 border-2 border-blue-400 text-white h-16 w-16 shadow-2xl shadow-blue-500/40 backdrop-blur-sm transition-all duration-300 hover:scale-110 z-20"
          >
            <ChevronRight className="w-8 h-8" />
          </Button>

          {/* Large Image Display - No Border */}
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="w-full h-full max-w-6xl flex items-center justify-center p-4 overflow-hidden bg-transparent">
              <img
                src={slides[currentSlide].image || "/placeholder.svg"}
                alt="Development chart"
                className="w-full h-full object-contain max-w-full max-h-full"
              />
            </div>
          </div>

          {/* Slide Counter with Glow */}
          <div className="absolute top-6 right-6 text-xl font-bold text-white bg-blue-600/90 border-2 border-blue-400 px-5 py-3 rounded-2xl backdrop-blur-sm shadow-lg shadow-blue-500/30">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>

        {/* Add custom animation for slow pulse */}
        <style jsx>{`
          @keyframes pulse-slow {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.6; }
          }
          .animate-pulse-slow {
            animation: pulse-slow 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    </section>
  )
}