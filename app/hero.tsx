"use client";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useState } from "react";

export function Hero() {
  const artworks = [
    "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800",
    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
    "https://picsum.photos/seed/art1/800/600",
    "https://picsum.photos/seed/art2/800/600",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            ELEVATE <span className="text-blue-600">AI ART</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Discover and collect AI-generated masterpieces.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={artworks[currentIndex]}
              alt="AI Artwork"
              className="w-full h-full object-cover transition-all duration-500"
            />
            <button
              onClick={() =>
                setCurrentIndex(
                  (currentIndex - 1 + artworks.length) % artworks.length
                )
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg hover:bg-white transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() =>
                setCurrentIndex((currentIndex + 1) % artworks.length)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full shadow-lg hover:bg-white transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <div className="flex items-center bg-white rounded-full shadow-xl p-2">
            <Search className="ml-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for AI art styles, themes, or artists..."
              className="flex-1 px-4 py-3 bg-transparent outline-none"
            />
            <Button className="bg-blue-600 hover:bg-blue-700 rounded-full px-8">
              Generate
            </Button>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">USED BY GREAT COMPANIES</p>
          <div className="flex justify-center items-center space-x-12 opacity-40">
            <span className="text-2xl font-bold">Google</span>
            <span className="text-2xl font-bold">Disney</span>
            <span className="text-2xl font-bold">Netflix</span>
          </div>
        </div>
      </div>
    </section>
  );
}
