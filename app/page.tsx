import Image from "next/image";

// Array of paths to your 8 images
const images = [
  "/images/kvashennaya-kapusta1.jpg",
  "/images/kvashennaya-kapusta2.jpg",
  "/images/kvashennaya-kapusta3.jpg",
  "/images/kvashennaya-kapusta4.jpg",
  "/images/kvashennaya-kapusta5.jpg",
  "/images/kvashennaya-kapusta6.jpg",
  "/images/kvashennaya-kapusta7.jpg",
  "/images/kvashennaya-kapusta8.jpg",
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
      {/* Main recipe section */}
      <main className="flex flex-col items-center justify-center py-16 px-8 bg-white dark:bg-black">
        <h1 className="text-4xl font-bold text-green-800 dark:text-green-400 mb-4">
          Sauerkraut Recipe
        </h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400 text-center mb-8">
          Learn how to make delicious and healthy sauerkraut at home. 
          A simple recipe with minimal ingredients and traditional fermentation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a
            href="#recipe"
            className="flex items-center justify-center h-12 px-6 rounded-full bg-green-800 text-white font-medium hover:bg-green-900 transition"
          >
            View Recipe
          </a>
          <a
            href="#tips"
            className="flex items-center justify-center h-12 px-6 rounded-full border border-green-800 font-medium hover:bg-green-100 dark:border-green-400 dark:hover:bg-green-900 transition"
          >
            Fermentation Tips
          </a>
        </div>
      </main>

      {/* Gallery section with 8 images */}
      <section className="py-16 px-8 bg-zinc-100 dark:bg-zinc-900">
        <h2 className="text-3xl font-bold text-center text-green-800 dark:text-green-400 mb-12">
          Sauerkraut Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src={src}
                alt={`Sauerkraut ${index + 1}`}
                width={300}
                height={300}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
