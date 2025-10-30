"use client"

import { Card, CardContent } from "@/components/ui/card"

export default function ConclusionSection() {
  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="max-w-4xl mx-auto">
        <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10">
          <CardContent className="pt-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Conclusion</h2>
                <p className="text-lg text-foreground/90 leading-relaxed text-balance">
                  Fluento represents a paradigm shift in mobile messaging by seamlessly bridging the gap between online
                  and offline communication. In a world where connectivity is not always guaranteed, Fluento ensures
                  that your conversations never stop. Whether you're in a remote area with limited data or experiencing
                  temporary network issues, Fluento keeps you connected through intelligent hybrid messaging.
                </p>
              </div>

              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-xl font-semibold mb-4">Project Team</h3>
                <div className="space-y-2 text-foreground/80">
                  <p>
                    <span className="font-semibold">Developed by:</span> Param, Tejas, and Farhaan
                  </p>
                  <p>
                    <span className="font-semibold">Mentor:</span> Pratik Sir
                  </p>
                  <p>
                    <span className="font-semibold">Project Name:</span> Fluento - Hybrid Messaging Application
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-primary/20">
                <p className="text-sm text-muted-foreground italic">
                  Fluento is committed to revolutionizing how people communicate, ensuring that distance and
                  connectivity are no longer barriers to staying in touch.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
