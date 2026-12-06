
function Hero() {
    return (
      <section className="min-h-[85vh] bg-[#0B0F0E] flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
  
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 border border-[#16A36A]/30 bg-[#16A36A]/10 px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-[#B7F36B] rounded-full"></span>
              <span className="text-[#B7F36B] text-sm">
                Building a Sustainable Future
              </span>
            </div>
  
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              One Industry's Waste.
              <span className="block text-[#B7F36B]">
                Another's Resource.
              </span>
            </h1>
  
            <p className="text-gray-400 text-lg mt-6 leading-relaxed max-w-xl">
              Discover valuable industrial resources, connect with businesses
              and transform leftover materials into new opportunities.
              Together, let's build a circular economy.
            </p>
  
            <div className="flex flex-wrap gap-4 mt-9">
              <button className="bg-[#16A36A] hover:bg-[#128653] text-white px-7 py-3.5 rounded-lg font-semibold transition">
                Explore Marketplace →
              </button>
  
              <button className="border border-white/20 hover:border-[#B7F36B] text-white px-7 py-3.5 rounded-lg transition">
                Start Selling
              </button>
            </div>
  
            <div className="flex gap-10 mt-14">
              <div>
                <h3 className="text-3xl font-bold text-white">100%</h3>
                <p className="text-gray-500 text-sm mt-1">Resource Focused</p>
              </div>
  
              <div>
                <h3 className="text-3xl font-bold text-white">B2B</h3>
                <p className="text-gray-500 text-sm mt-1">Business Network</p>
              </div>
  
              <div>
                <h3 className="text-3xl font-bold text-white">AI</h3>
                <p className="text-gray-500 text-sm mt-1">Smart Discovery</p>
              </div>
            </div>
          </div>
  
          {/* Right Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-[#16A36A]/20 blur-[100px] rounded-full"></div>
  
            <div className="relative bg-[#141B18] border border-white/10 rounded-3xl p-5 shadow-2xl">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <p className="text-gray-400 text-sm">EcoTrack Network</p>
                  <h3 className="text-white text-xl font-semibold mt-1">
                    Resource Exchange
                  </h3>
                </div>
                <span className="text-[#B7F36B] text-sm bg-[#16A36A]/10 px-3 py-1 rounded-full">
                  ● Live
                </span>
              </div>
  
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0B0F0E] rounded-2xl p-5">
                  <span className="text-3xl">🏭</span>
                  <h4 className="text-white font-semibold mt-4">Industries</h4>
                  <p className="text-gray-500 text-sm mt-1">Connect & Exchange</p>
                </div>
  
                <div className="bg-[#0B0F0E] rounded-2xl p-5">
                  <span className="text-3xl">♻️</span>
                  <h4 className="text-white font-semibold mt-4">Resources</h4>
                  <p className="text-gray-500 text-sm mt-1">Reuse & Recover</p>
                </div>
  
                <div className="bg-[#0B0F0E] rounded-2xl p-5">
                  <span className="text-3xl">🌱</span>
                  <h4 className="text-white font-semibold mt-4">Sustainability</h4>
                  <p className="text-gray-500 text-sm mt-1">Reduce Waste</p>
                </div>
  
                <div className="bg-[#0B0F0E] rounded-2xl p-5">
                  <span className="text-3xl">🤖</span>
                  <h4 className="text-white font-semibold mt-4">AI Discovery</h4>
                  <p className="text-gray-500 text-sm mt-1">Find New Possibilities</p>
                </div>
              </div>
  
              <div className="mt-4 bg-[#16A36A]/10 border border-[#16A36A]/20 rounded-xl p-4">
                <p className="text-[#B7F36B] text-sm font-medium">
                  ♻️ Turning Industrial By-products Into Opportunities
                </p>
              </div>
            </div>
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Hero;
  