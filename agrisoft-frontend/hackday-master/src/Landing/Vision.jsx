const Vision = () => {
  return (
    <section id="vision" className="py-16 sm:py-20 bg-gradient-to-br from-yellow-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12 sm:mb-16">
          Our Vision
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="relative h-[250px] sm:h-[300px] lg:h-[400px] order-2 lg:order-1">
            <img 
              src="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1350&q=80"
              alt="Veterinarian with livestock"
              className="w-full h-full object-cover rounded-2xl sm:rounded-3xl"
            />
          </div>
          
          <div className="relative bg-white/20 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 pb-16 sm:pb-20 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] border border-white/30 order-1 lg:order-2">
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-xs sm:text-sm text-gray-600">Vision 01</span>
              </div>
            </div>
            <div className="mt-6 sm:mt-8">
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Empowering farmers with technology-driven veterinary care for a sustainable future. Our vision is to bridge the gap between modern veterinary science and traditional farming practices, ensuring the health and productivity of livestock across the globe.
              </p>
            </div>
            {/* User Profile Section */}
            <div className="flex items-center gap-3 mt-4 sm:mt-6">
              <img 
                src="https://res.cloudinary.com/dou3jymem/image/upload/v1760168434/Screenshot_2025-10-11_131021_wtdk9m.png" 
                alt="Dr. Ramesh Kumar" 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">Dr. Ramesh Kumar</h3>
                <p className="text-emerald-600 text-xs sm:text-sm">Chief Veterinary Officer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
