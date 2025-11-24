import { useState } from 'react';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      url: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Fade',
      title: 'High Skin Fade',
    },
    {
      url: 'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Classic',
      title: 'Classic Pompadour',
    },
    {
      url: 'https://images.pexels.com/photos/3998399/pexels-photo-3998399.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Beard',
      title: 'Beard Sculpt',
    },
    {
      url: 'https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Fade',
      title: 'Mid Fade Taper',
    },
    {
      url: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Style',
      title: 'Textured Crop',
    },
    {
      url: 'https://images.pexels.com/photos/2061609/pexels-photo-2061609.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Classic',
      title: 'Side Part',
    },
    {
      url: 'https://images.pexels.com/photos/1453495/pexels-photo-1453495.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Fade',
      title: 'Skin Fade Design',
    },
    {
      url: 'https://images.pexels.com/photos/3998421/pexels-photo-3998421.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Beard',
      title: 'Full Beard Trim',
    },
    {
      url: 'https://images.pexels.com/photos/3351927/pexels-photo-3351927.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Style',
      title: 'Modern Quiff',
    },
  ];

  return (
    <div className="pt-20 bg-dark-grey min-h-screen">
      <section className="relative py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Our Work</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See the precision and style that defines Westside Barbers
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative group cursor-pointer overflow-hidden bg-black border border-gray-800 hover:border-gold transition-all"
                onClick={() => setSelectedImage(image.url)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block bg-gold text-black px-3 py-1 text-xs font-bold tracking-wide mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-xl font-bold text-white">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Look Your Best?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Book your appointment and experience the Westside difference
          </p>
          <a
            href="tel:0983888811"
            className="bg-gold text-black px-10 py-4 text-lg font-bold tracking-wide hover:bg-white transition-all transform hover:scale-105 inline-block"
          >
            CALL NOW
          </a>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gold text-4xl font-light"
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="Gallery item"
              className="w-full h-auto border-2 border-gold"
            />
          </div>
        </div>
      )}
    </div>
  );
}
