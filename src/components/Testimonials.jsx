import { useEffect, useState } from 'react'

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Food Critic',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'Optimax Restaurant delivers an extraordinary dining experience that surpasses all expectations. Every dish is a masterpiece, and the service is impeccable.',
      rating: 5,
      location: 'New York'
    },
    {
      name: 'Michael Chen',
      role: 'Business Executive',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'The perfect venue for important business dinners. The ambiance is sophisticated, the food is exceptional, and the staff understands the importance of attention to detail.',
      rating: 5,
      location: 'Chicago'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Chef & Blogger',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'As a fellow chef, I appreciate the innovation and technique displayed in every dish. Optimax sets the standard for fine dining excellence.',
      rating: 5,
      location: 'Los Angeles'
    },
    {
      name: 'David Thompson',
      role: 'Wine Enthusiast',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'The wine selection is phenomenal, and the sommelier\'s recommendations paired perfectly with our meal. A true celebration of culinary and viticultural artistry.',
      rating: 5,
      location: 'San Francisco'
    },
    {
      name: 'Anna Williams',
      role: 'Event Planner',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'Optimax catered our wedding and it was absolutely perfect. Every guest was impressed with the quality of food and the professional service.',
      rating: 5,
      location: 'Miami'
    },
    {
      name: 'Robert Davis',
      role: 'Regular Customer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      content: 'We\'ve been coming here for anniversaries and special occasions for years. The consistency in quality and service is remarkable.',
      rating: 5,
      location: 'Boston'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-500 font-medium text-lg">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-800 mt-2 mb-6">
            What Our Guests <span className="text-primary-500">Say</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers about their Optimax experience
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-lg p-8 md:p-12 shadow-lg">
            <div className="text-center">
              {/* Quote Icon */}
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.5 10c-1.38 0-2.5-1.12-2.5-2.5S5.12 5 6.5 5 9 6.12 9 7.5 7.88 10 6.5 10zm0-4C5.67 6 5 6.67 5 7.5S5.67 9 6.5 9 8 8.33 8 7.5 7.33 6 6.5 6zm7 4c-1.38 0-2.5-1.12-2.5-2.5S12.12 5 13.5 5 16 6.12 16 7.5 14.88 10 13.5 10zm0-4c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
                </svg>
              </div>

              {/* Stars */}
              <div className="flex justify-center mb-6">
                {renderStars(testimonials[currentSlide].rating)}
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-xl md:text-2xl text-gray-700 mb-8 italic leading-relaxed">
                "{testimonials[currentSlide].content}"
              </blockquote>

              {/* Customer Info */}
              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <h4 className="font-semibold text-gray-800 text-lg">
                    {testimonials[currentSlide].name}
                  </h4>
                  <p className="text-gray-600">{testimonials[currentSlide].role}</p>
                  <p className="text-gray-500 text-sm">{testimonials[currentSlide].location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-500 hover:bg-primary-500 hover:text-white transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-500 hover:bg-primary-500 hover:text-white transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-primary-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-sm opacity-90">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">2,500+</div>
              <div className="text-sm opacity-90">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">98%</div>
              <div className="text-sm opacity-90">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">15+</div>
              <div className="text-sm opacity-90">Years of Excellence</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-heading font-bold text-gray-800 mb-4">
            Ready to Create Your Own Story?
          </h3>
          <p className="text-gray-600 mb-6">
            Join thousands of satisfied customers and experience the Optimax difference
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-600 transition-colors duration-300"
          >
            Book Your Experience
          </a>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
