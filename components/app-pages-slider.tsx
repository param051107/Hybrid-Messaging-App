"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const appPages = [
  {
    image: "/1.jpg",
  },
  {
    image: "/2.jpg",
  },
  {
    image: "/3.jpg",
  },
  {
    image: "/4.jpg",
  },
  {
    image: "/5.jpg",
  },
  {
    image: "/6.jpg",
  },
]

export default function AppPagesSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [imageError, setImageError] = useState(false)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? appPages.length - 1 : prevIndex - 1))
    setImageError(false)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === appPages.length - 1 ? 0 : prevIndex + 1))
    setImageError(false)
  }

  const currentPage = appPages[currentIndex]

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <div className="w-full h-full">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-3">App Interface Showcase</h1>
        <p className="text-xl text-muted-foreground">Fluento - Hybrid Messaging Application</p>
      </div>
      
      {/* Main Image Container with Glowing Blue Border */}
      <div className="relative w-full h-[80vh] min-h-[700px] rounded-3xl overflow-hidden border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-purple-500/10 shadow-2xl">
        {/* Glowing effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl -z-10 animate-pulse-slow"></div>
        <div className="absolute inset-0 rounded-3xl border-2 border-blue-400/40 shadow-[0_0_60px_rgba(59,130,246,0.3)]"></div>
        
        {/* Left Navigation Button */}
        <Button
          variant="outline"
          size="icon"
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-blue-600/90 hover:bg-blue-700 border-2 border-blue-400 text-white h-16 w-16 shadow-2xl shadow-blue-500/40 backdrop-blur-sm transition-all duration-300 hover:scale-110 z-20"
        >
          <ChevronLeft className="w-8 h-8" />
        </Button>

        {/* Right Navigation Button */}
        <Button
          variant="outline"
          size="icon"
          onClick={goToNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-blue-600/90 hover:bg-blue-700 border-2 border-blue-400 text-white h-16 w-16 shadow-2xl shadow-blue-500/40 backdrop-blur-sm transition-all duration-300 hover:scale-110 z-20"
        >
          <ChevronRight className="w-8 h-8" />
        </Button>

        {/* Large Image Display */}
        <div className="w-full h-full flex items-center justify-center p-8">
          {!imageError ? (
            <img 
              src={currentPage.image} 
              alt="App interface screen"
              className="w-auto h-full max-w-full object-contain rounded-2xl shadow-2xl border-2 border-blue-400/20"
              onError={handleImageError}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-foreground rounded-2xl border-2 border-blue-400/30">
              <span className="text-9xl mb-8">📱</span>
              <p className="text-3xl text-center font-semibold">App Screen {currentIndex + 1}</p>
              <p className="text-xl text-center opacity-80 mt-4">Image not available</p>
            </div>
          )}
        </div>

        {/* Slide Counter with Glow */}
        <div className="absolute top-6 right-6 text-xl font-bold text-white bg-blue-600/90 border-2 border-blue-400 px-5 py-3 rounded-2xl backdrop-blur-sm shadow-lg shadow-blue-500/30">
          {currentIndex + 1} / {appPages.length}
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
  )
}