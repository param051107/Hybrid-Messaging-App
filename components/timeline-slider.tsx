"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const timelineSlides = [
  {
    title: "Development Timeline & Gantt Chart",
    description: "Complete project schedule and milestone tracking",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VLsFSmioNYM3GpQKtbIKbfc5b9DnOB.png",
  },
  {
    title: "Project Phases",
    description: "Overview of all development phases and deliverables",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VLsFSmioNYM3GpQKtbIKbfc5b9DnOB.png",
  },
]

export default function TimelineSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? timelineSlides.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === timelineSlides.length - 1 ? 0 : prevIndex + 1))
  }

  const currentSlide = timelineSlides[currentIndex]

  return (
    <Card className="border-primary/20 hover:border-primary/40 transition-colors">
      <CardHeader>
        <CardTitle className="text-2xl">{currentSlide.title}</CardTitle>
        <CardDescription>{currentSlide.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Image Slider */}
          <div className="relative w-full bg-card rounded-lg overflow-hidden border border-border">
            <img
              src={currentSlide.image || "/placeholder.svg"}
              alt={currentSlide.title}
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="rounded-full hover:bg-primary/10 bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dot Indicators */}
            <div className="flex gap-2 justify-center flex-1">
              {timelineSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full hover:bg-primary/10 bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
