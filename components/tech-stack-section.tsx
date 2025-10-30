"use client"

export default function TechStackSection() {
  const technologies = [
    { name: "Flutter", description: "Cross-platform framework", icon: "📱" },
    { name: "Firebase", description: "Real-time backend", icon: "🔥" },
    { name: "Firestore", description: "Cloud database", icon: "☁️" },
    { name: "Dart", description: "Programming language", icon: "🎯" },
    { name: "SMS API", description: "Offline messaging", icon: "📨" },
    { name: "Authentication", description: "Secure login", icon: "🔐" },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Built with{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Modern Technology
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Leveraging the best tools and frameworks for reliability and performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border-2 border-blue-400/50 bg-card hover:border-blue-400 transition-all duration-300 text-center group hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">{tech.icon}</div>
              <h3 className="font-semibold text-lg mb-1">{tech.name}</h3>
              <p className="text-sm text-muted-foreground">{tech.description}</p>
            </div>
          ))}
        </div>

        {/* Architecture Overview */}
        <div className="mt-16 p-8 rounded-xl border-2 border-blue-400/50 bg-gradient-to-br from-card to-secondary/10 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
          <h3 className="text-2xl font-bold mb-6">System Architecture</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h4 className="font-semibold text-blue-600">Frontend</h4>
              <p className="text-muted-foreground">
                Flutter provides an interactive and responsive UI for smooth navigation across all platforms.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-blue-600">Backend</h4>
              <p className="text-muted-foreground">
                Firebase handles authentication, contact management, real-time chat, and group messaging with cloud
                synchronization.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-blue-600">Offline</h4>
              <p className="text-muted-foreground">
                Device SMS module integration enables offline communication, ensuring messages are sent even without
                internet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}