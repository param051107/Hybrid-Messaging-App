"use client"
import AppPagesSlider from "./app-pages-slider"

export default function ApplicationFlowSection() {
  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance"></h2>
          <p className="text-lg text-muted-foreground text-balance">
            
          </p>
        </div>

        <div className="space-y-8">
          {/* Flow Chart Image with Blue Glow */}
          <div className="flex justify-center">
            <div className="max-w-4xl w-full">
              <img 
                src="/control_flow.png" // Replace with your actual image path
                // alt="Fluento Application Flow Chart"
                className="w-full h-auto rounded-lg border-2 border-blue-400 shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] shadow-blue-500/50 hover:shadow-[0_0_25px_8px_rgba(59,130,246,0.7)] transition-all duration-300"
              />
            </div>
          </div>

          {/* App Pages Slider */}
          <AppPagesSlider />
        </div>
      </div>
    </section>
  )
}