"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export default function AdvantagesSection() {
  const advantages = [
    {
      title: "Hybrid Connectivity",
      description: "Seamlessly switch between online messaging and offline SMS without losing conversation context",
    },
    {
      title: "Cross-Platform Support",
      description: "Built with Flutter for consistent experience across iOS, Android, and web platforms",
    },
    {
      title: "Real-Time Synchronization",
      description: "Automatic sync when connection is restored, ensuring no messages are lost",
    },
    {
      title: "Voice-to-Emoji Intelligence",
      description: "AI-powered voice recognition converts speech to expressive emojis for quick communication",
    },
    {
      title: "Privacy First",
      description: "End-to-end encryption for all messages, with local storage for offline conversations",
    },
    {
      title: "Lightweight & Fast",
      description: "Optimized performance with minimal battery drain and data usage",
    },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose Fluento?</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Discover the advantages that make Fluento the ultimate messaging solution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <Card 
              key={index} 
              className="border-2 border-blue-400/50 hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 bg-card"
            >
              <CardHeader>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                  <CardTitle className="text-lg">{advantage.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{advantage.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}