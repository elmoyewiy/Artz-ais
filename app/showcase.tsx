import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Expand, Heart } from "lucide-react";

export function Showcase() {
  const artworks = [
    {
      id: 1,
      title: "Cosmic Dreams",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600",
    },
    {
      id: 2,
      title: "Digital Sunset",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
    },
    {
      id: 3,
      title: "Abstract Reality",
      image:
        "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600",
    },
    {
      id: 4,
      title: "Neon Genesis",
      image: "https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=600",
    },
    {
      id: 5,
      title: "Crystal Vision",
      image: "https://picsum.photos/seed/tiger/600/640",
    },
    {
      id: 6,
      title: "Future Nostalgia",
      image:
        "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600",
    },
    {
      id: 1,
      title: "Cosmic Dreams",
      image: "https://picsum.photos/seed/cosmic/600/800",
    },
    {
      id: 2,
      title: "Digital Sunset",
      image: "https://picsum.photos/seed/sunset/600/800",
    },
    {
      id: 3,
      title: "Abstract Reality",
      image: "https://picsum.photos/seed/abstract/600/800",
    },
    {
      id: 4,
      title: "Neon Genesis",
      image: "https://picsum.photos/seed/neon/600/800",
    },
    {
      id: 5,
      title: "Crystal Vision",
      image: "https://picsum.photos/seed/crystal/600/800",
    },
    {
      id: 6,
      title: "Future Nostalgia",
      image: "https://picsum.photos/seed/future/600/800",
    },
  ];

  return (
    <section id="gallery" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12 text-center">
          <div>
            <h3 className="text-3xl font-bold mb-4">IDEA</h3>
            <p className="text-gray-600">
              Transform your imagination into stunning visual concepts
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-4">EXPLORE</h3>
            <p className="text-gray-600">
              Navigate through endless possibilities of AI creativity
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-4">CREATION</h3>
            <p className="text-gray-600">
              Witness AI bringing your visions to life in seconds
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
          <Button className="bg-blue-600 hover:bg-blue-700 rounded-full px-8 py-6 text-lg">
            See All Collection
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artworks.map((art) => (
            <Card
              key={art.id}
              className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                    <h3 className="text-white font-semibold text-lg">
                      {art.title}
                    </h3>
                    <div className="flex space-x-2">
                      <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                        <Heart className="w-5 h-5 text-white" />
                      </button>
                      <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                        <Expand className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
