import { Badge } from "lucide-react";

export function Categories() {
  const categories = [
    "Poster",
    "Art Paper",
    "T-Shirts",
    "Mug",
    "Canvas",
    "Frames",
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-12">Explore Posters</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <Badge
              key={category}
              className="px-8 py-3 text-lg bg-white text-black hover:bg-blue-600 hover:text-white cursor-pointer transition-all duration-300 rounded-full shadow-md"
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
