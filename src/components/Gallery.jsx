import { useState } from 'react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Restaurant Interior',
      category: 'interior'
    },
    {
      src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Fine Dining Setup',
      category: 'dining'
    },
    {
      src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Gourmet Dish',
      category: 'food'
    },
    {
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Restaurant Ambiance',
      category: 'interior'
    },
    {
      src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Salmon Dish',
      category: 'food'
    },
    {
      src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Modern Restaurant',
      category: 'interior'
    },
    {
      src: 'https://images.unsplash.com/photo-1563379091339-03246963d0a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Seafood Platter',
      category: 'food'
    },
    {
      src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Chef Cooking',
      category: 'kitchen'
    },
    {
      src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Coffee Art',
      category: 'beverages'
    },
    {
      src: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Plated Dish',
      category: 'food'
    },
    {
      src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Dessert Presentation',
      category: 'food'
    },
    {
      src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Craft Cocktail',
      category: 'beverages'
    }
  ]

  const openModal = (image) => {
    setSelectedImage(image)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-500 font-medium text-lg">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-800 mt-2 mb-6">
            Visual <span className="text-primary-500">Journey</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Take a glimpse into our world of culinary excellence and elegant ambiance
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg shadow-lg cursor-pointer group ${
                index % 3 === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              } ${
                index % 5 === 0 ? 'lg:row-span-2' : ''
              }`}
              onClick={() => openModal(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
                  </svg>
                  <p className="text-center font-medium">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Photos Captured</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">50+</div>
              <div className="text-gray-600 font-medium">Signature Dishes</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">24/7</div>
              <div className="text-gray-600 font-medium">Online Gallery</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-500 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Authentic Moments</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Want to be featured in our gallery? Share your Optimax experience with us!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="bg-primary-500 text-white px-6 py-3 rounded-full font-medium hover:bg-primary-600 transition-colors duration-300"
            >
              Share Your Photo
            </a>
            <a
              href="#"
              className="border-2 border-primary-500 text-primary-500 px-6 py-3 rounded-full font-medium hover:bg-primary-500 hover:text-white transition-all duration-300"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-300"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-lg font-medium">{selectedImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
