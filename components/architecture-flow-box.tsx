"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ArchitectureFlowBox() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <Card className="border-2 border-blue-400 shadow-[0_0_20px_8px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_12px_rgba(59,130,246,0.6)] transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-primary/20">
            <CardTitle className="text-3xl md:text-4xl">Application Architecture</CardTitle>
            {/* <CardDescription className="text-base">
              Complete user interaction and data flow diagram showing how Fluento processes messages and data
            </CardDescription> */}
          </CardHeader>
          <CardContent className="pt-8">
            <div className="flex justify-center">
              <div className="relative w-full max-w-4xl h-[500px] bg-card rounded-lg overflow-hidden">
                <img
                  src="control_flow.png"
                  alt="Application Architecture Flow Diagram"
                  className="w-full h-full object-contain p-4"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}