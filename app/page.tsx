import { Marquee } from '@/components/marquee'
import { Sticker } from '@/components/sticker'
import { ChaosGrid } from '@/components/chaos-grid'
import { ArrowRight, Star, Zap, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function BabajiPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Fixed Background Text */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-10 flex flex-col justify-between overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="text-[10vw] leading-none font-black text-stroke whitespace-nowrap">
            BABAJI BABAJI BABAJI
          </div>
        ))}
      </div>

      {/* Top Marquee */}
      <div className="fixed top-0 left-0 right-0 z-50 rotate-1 scale-105 origin-left">
        <Marquee text="BABAJI IS WATCHING • SIMMETRY IS A LIE • CHAOS IS ORDER •" />
      </div>

      <div className="relative z-10 pt-24 pb-20">
        <ChaosGrid>
          {/* Hero Section - Asymmetric */}
          <div className="col-span-1 md:col-span-8 md:col-start-2 row-span-2 relative mb-20">
            <h1 className="text-[15vw] md:text-[12vw] leading-[0.8] font-black tracking-tighter mix-blend-difference text-white relative z-20">
              BA<span className="text-neon-green">BA</span>JI
              <br />
              <span className="text-stroke ml-10 md:ml-32">SUPREMACY</span>
            </h1>
            <div className="absolute top-1/2 right-0 md:-right-20 transform -translate-y-1/2 rotate-12 z-10">
               <img 
                src="/abstract-brutalist-face-illustration.jpg" 
                alt="Babaji Face" 
                className="w-64 h-64 md:w-96 md:h-96 border-4 border-neon-pink rounded-full grayscale contrast-125"
              />
            </div>
            <p className="mt-8 text-xl md:text-2xl font-mono max-w-md bg-white text-black p-4 rotate-1 border-4 border-neon-green shadow-[8px_8px_0px_0px_#ff00ff]">
              Simetriyi unut. Asimetriyi kucakla. Babaji her yerde.
            </p>
          </div>

          {/* Floating Stickers */}
          <Sticker src="/weird-eye-illustration.jpg" alt="Eye" className="top-40 right-10 md:right-40 rotate-12" rotation={12} />
          <Sticker src="/psychedelic-hand.jpg" alt="Hand" className="bottom-20 left-10 -rotate-6" rotation={-6} />
          
          {/* Symmetric Column Breaker */}
          <div className="col-span-1 md:col-span-4 md:col-start-9 mt-20 md:mt-0 flex flex-col gap-8 border-l-2 border-neon-green pl-8">
            <div className="bg-zinc-900 p-6 border border-white/20 hover:bg-neon-green hover:text-black transition-colors group">
              <h3 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Star className="w-8 h-8 group-hover:animate-spin" /> MANIFESTO
              </h3>
              <p className="font-mono text-sm">
                Düzen bir illüzyondur. Babaji gerçektir. Piksellerin arasında saklanan gerçeği gör.
              </p>
            </div>
            <div className="bg-zinc-900 p-6 border border-white/20 hover:bg-neon-pink hover:text-black transition-colors group">
              <h3 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Zap className="w-8 h-8 group-hover:animate-pulse" /> ENERGY
              </h3>
              <p className="font-mono text-sm">
                Sonsuz döngü. Kayan yazılar. Gözlerini kırpma. Babaji seni izliyor.
              </p>
            </div>
          </div>

          {/* Full Width Breaker */}
          <div className="col-span-1 md:col-span-12 my-20 border-y-4 border-white py-12 bg-neon-pink text-black overflow-hidden relative group">
             <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-center md:text-left">
                  DONT<br/>PANIC
                </h2>
                <div className="w-40 h-40 bg-black rounded-full flex items-center justify-center animate-spin-slow border-4 border-white border-dashed">
                  <span className="text-neon-green font-bold text-xl">BABAJI</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-center md:text-right text-stroke-black">
                  JUST<br/>SCROLL
                </h2>
             </div>
          </div>

          {/* Grid Gallery - Mixed Symmetry */}
          <div className="col-span-1 md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item, i) => (
              <div 
                key={i} 
                className={cn(
                  "relative aspect-square border-2 border-white group overflow-hidden",
                  i === 0 && "col-span-2 row-span-2 bg-neon-green",
                  i === 3 && "md:translate-y-12 border-neon-pink",
                  i === 5 && "bg-white text-black"
                )}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 bg-black/80">
                  <span className="text-2xl font-bold text-neon-green">BABAJI #{item}</span>
                </div>
                <img 
                  src={`/abstract-brutalist-art-.jpg?key=mlpsz&height=400&width=400&query=abstract+brutalist+art+${item}`} 
                  alt={`Art ${item}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                />
                <div className="absolute bottom-2 left-2 bg-black text-white text-xs px-2 py-1 font-mono border border-white">
                  FIG. {item}
                </div>
              </div>
            ))}
          </div>

          {/* Text Block - Asymmetric Alignment */}
          <div className="col-span-1 md:col-span-6 md:col-start-2 mt-32 mb-20">
            <p className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="bg-neon-green text-black px-2">HER ŞEY</span> BİR BÜTÜNÜN PARÇASI. 
              <span className="text-stroke ml-4">VE O BÜTÜN</span> 
              <br/>
              <span className="text-neon-pink italic">BABAJI.</span>
            </p>
            <button className="mt-8 bg-white text-black px-8 py-4 text-xl font-bold hover:bg-neon-green hover:scale-105 transition-all border-4 border-transparent hover:border-white flex items-center gap-2">
              KEŞFETMEYE BAŞLA <ArrowRight />
            </button>
          </div>

          {/* Footer Area */}
          <div className="col-span-1 md:col-span-12 mt-20 border-t border-white pt-8 flex flex-col md:flex-row justify-between items-end">
             <div className="text-[12vw] leading-none font-black text-zinc-800 select-none">
               END.
             </div>
             <div className="flex gap-4 mb-4 md:mb-8">
               <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-neon-green hover:text-black cursor-pointer transition-colors">
                 <Eye />
               </div>
               <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-neon-pink hover:text-black cursor-pointer transition-colors">
                 <Star />
               </div>
             </div>
          </div>

        </ChaosGrid>
      </div>

      {/* Bottom Marquee */}
      <div className="fixed bottom-0 left-0 right-0 z-50 -rotate-1 scale-105 origin-right">
        <Marquee text="BABAJI FOREVER • ASYMMETRY IS TRUTH • DESIGN IS CHAOS •" reverse className="bg-neon-pink text-white border-white" />
      </div>
    </main>
  )
}
