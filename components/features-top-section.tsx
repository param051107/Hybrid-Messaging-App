"use client"

import { MessageCircle, Users, Mic2 } from "lucide-react"

const topFeatures = [
  {
    icon: MessageCircle,
    title: "One-on-One Messaging",
    description:
      "Chat privately with contacts through real-time messaging. Messages are instantly delivered and synchronized across all your devices.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Users,
    title: "Group Messaging",
    description:
      "Create and join chat groups. Multiple users can communicate simultaneously with full message history and member management.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Mic2,
    title: "Voice-to-Emoji",
    description:
      'Unique feature that converts voice commands to emojis. Say "happy" and it becomes 😀, "love" becomes ❤️. Make conversations more expressive!',
    color: "from-blue-500 to-blue-600",
  },
]

export default function FeaturesTopSection() {
  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative p-8 rounded-xl border-2 border-blue-400/50 bg-card hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative space-y-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

                  <div className="pt-4 flex items-center gap-2 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-medium">Learn more</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}