
const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center overflow-hidden">
      {/* Background Image Overlay with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transform scale-110 transition-transform duration-1000 hover:scale-105"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
        }}
      ></div>
      
      {/* Enhanced Floating Elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full opacity-20 animate-bounce-slow blur-sm"></div>
      <div className="absolute bottom-20 right-10 w-20 h-20 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full opacity-25 animate-bounce-slow blur-sm" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-5 w-16 h-16 bg-gradient-to-br from-primary-300 to-primary-500 rounded-full opacity-30 animate-bounce-slow blur-sm" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-gradient-to-br from-secondary-300 to-secondary-500 rounded-full opacity-20 animate-bounce-slow blur-sm" style={{ animationDelay: '3s' }}></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"></div>

      <div className="relative z-10 text-center text-white px-4 max-w-7xl mx-auto pt-24 md:pt-32 lg:pt-20">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold mb-6 animate-fade-in bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent drop-shadow-2xl">
          Welcome to <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">Optimax</span>
        </h1>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading mb-8 animate-slide-up text-gray-100 drop-shadow-lg">
          Fine Dining Experience
        </h2>
        <p className="text-xl md:text-2xl lg:text-3xl mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up text-gray-200 drop-shadow-md font-light" style={{ animationDelay: '0.2s' }}>
          Indulge in an extraordinary culinary journey where every dish tells a story of passion, 
          creativity, and the finest ingredients sourced from around the world.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up mb-16" style={{ animationDelay: '0.4s' }}>
          <a
            href="#menu"
            className="group relative bg-gradient-to-r from-primary-500 to-primary-600 text-white px-10 py-5 rounded-full text-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-500 transform hover:scale-110 shadow-2xl hover:shadow-primary-500/50"
          >
            <span className="relative z-10">Explore Menu</span>
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          <a
            href="#contact"
            className="group relative border-3 border-white text-white px-10 py-5 rounded-full text-xl font-semibold hover:bg-white hover:text-gray-800 transition-all duration-500 transform hover:scale-110 shadow-2xl backdrop-blur-sm bg-white/10"
          >
            <span className="relative z-10">Reserve Table</span>
          </a>
        </div>

        {/* Enhanced Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="text-center group">
            <div className="relative">
              <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">15+</div>
              <div className="absolute inset-0 text-4xl md:text-6xl font-bold text-primary-500 opacity-20 blur-sm">15+</div>
            </div>
            <div className="text-sm md:text-lg text-gray-300 font-medium">Years Experience</div>
          </div>
          <div className="text-center group">
            <div className="relative">
              <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">50+</div>
              <div className="absolute inset-0 text-4xl md:text-6xl font-bold text-primary-500 opacity-20 blur-sm">50+</div>
            </div>
            <div className="text-sm md:text-lg text-gray-300 font-medium">Signature Dishes</div>
          </div>
          <div className="text-center group">
            <div className="relative">
              <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">1000+</div>
              <div className="absolute inset-0 text-4xl md:text-6xl font-bold text-primary-500 opacity-20 blur-sm">1000+</div>
            </div>
            <div className="text-sm md:text-lg text-gray-300 font-medium">Happy Customers</div>
          </div>
          <div className="text-center group">
            <div className="relative">
              <div className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">5⭐</div>
              <div className="absolute inset-0 text-4xl md:text-6xl font-bold text-primary-500 opacity-20 blur-sm">5⭐</div>
            </div>
            <div className="text-sm md:text-lg text-gray-300 font-medium">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/70 rounded-full flex justify-center backdrop-blur-sm bg-white/10 shadow-lg">
          <div className="w-1.5 h-4 bg-gradient-to-b from-primary-400 to-primary-600 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
