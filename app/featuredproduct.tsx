import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingBag, Star } from "lucide-react";

export function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Painting of Tiger",
      price: 80,
      image: "https://placehold.co/600x640/ff6b6b/ffffff?text=Tiger+Art",
      rating: 5,
    },
    {
      id: 2,
      name: "Abstract Ocean Waves",
      price: 95,
      image: "https://picsum.photos/seed/ocean/600/640",
      rating: 5,
    },
    {
      id: 3,
      name: "Cosmic Landscape",
      price: 110,
      image: "https://picsum.photos/seed/landscape/600/640",
      rating: 4,
    },
    {
      id: 4,
      name: "Digital Portrait",
      price: 75,
      image: "https://picsum.photos/seed/portrait/600/640",
      rating: 5,
    },

    // OR mix and match from these services:
    // Picsum: https://picsum.photos/seed/YOURWORD/WIDTH/HEIGHT
    // Unsplash: https://source.unsplash.com/WIDTHxHEIGHT/?KEYWORD
    // Placehold: https://placehold.co/WIDTHxHEIGHT/HEXCOLOR/TEXTCOLOR?text=YOUR+TEXT
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold mb-12 text-center">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < product.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-2xl font-bold text-blue-600">
                    From ${product.price}
                  </p>
                  <Button
                    size="icon"
                    className="bg-blue-600 hover:bg-blue-700 rounded-full"
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
