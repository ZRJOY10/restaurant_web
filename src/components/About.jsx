
const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <span className="text-primary-500 font-medium text-lg">About Optimax</span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-800 mt-2 mb-6">
                Where Culinary Art Meets <span className="text-primary-500">Excellence</span>
              </h2>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              At Optimax Restaurant, we believe that dining is more than just a meal—it's an experience that engages all your senses. 
              Our passionate chefs craft each dish with meticulous attention to detail, using only the finest locally-sourced ingredients 
              and time-honored cooking techniques.
            </p>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Founded in 2008, our restaurant has been a cornerstone of culinary excellence in the heart of the city. 
              We pride ourselves on creating memorable moments through exceptional food, warm hospitality, and an ambiance 
              that makes every visit special.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Fresh Ingredients</h4>
                  <p className="text-gray-600 text-sm">Locally sourced, organic ingredients delivered fresh daily</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Expert Chefs</h4>
                  <p className="text-gray-600 text-sm">Award-winning chefs with decades of culinary expertise</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Warm Ambiance</h4>
                  <p className="text-gray-600 text-sm">Cozy atmosphere perfect for any dining occasion</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Premium Service</h4>
                  <p className="text-gray-600 text-sm">Exceptional service that exceeds your expectations</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Restaurant Interior"
                  className="rounded-lg shadow-lg h-48 w-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Chef Cooking"
                  className="rounded-lg shadow-lg h-64 w-full object-cover"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Fine Dining"
                  className="rounded-lg shadow-lg h-64 w-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Restaurant Atmosphere"
                  className="rounded-lg shadow-lg h-48 w-full object-cover"
                />
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-500 rounded-full opacity-10"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary-500 rounded-full opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
