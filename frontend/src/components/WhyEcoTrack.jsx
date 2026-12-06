
const benefits = [
    {
      icon: "♻️",
      title: "Waste to Resource",
      description:
        "Transform leftover industrial materials into valuable resources for other industries."
    },
    {
      icon: "🤝",
      title: "Industry Connections",
      description:
        "Connect buyers and sellers through a common platform and build meaningful partnerships."
    },
    {
      icon: "🤖",
      title: "AI-Powered Discovery",
      description:
        "Get intelligent suggestions for material applications and potential reuse opportunities."
    },
    {
      icon: "🌍",
      title: "Sustainable Future",
      description:
        "Support a circular economy by reducing waste and encouraging responsible resource utilization."
    }
  ];
  
  function WhyEcoTrack() {
    return (
      <section id="about" className="bg-[#0E1511] py-24">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="grid lg:grid-cols-2 gap-16 items-center">
  
            {/* Left Content */}
            <div>
              <p className="text-[#B7F36B] uppercase tracking-[3px] text-sm font-semibold">
                Why Choose Us
              </p>
  
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-5 leading-tight">
                Making Industrial
                <span className="block text-[#B7F36B]">
                  Sustainability Possible.
                </span>
              </h2>
  
              <p className="text-gray-400 mt-6 leading-relaxed text-lg">
                We believe that one industry's leftover material
                can become another industry's valuable resource.
                EcoTrack makes discovering these opportunities easier
                through technology and collaboration.
              </p>
  
              <button className="mt-8 bg-[#16A36A] hover:bg-[#128653] text-white px-7 py-3 rounded-lg font-semibold transition">
                Discover EcoTrack →
              </button>
            </div>
  
            {/* Right Benefits */}
            <div className="grid sm:grid-cols-2 gap-5">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-[#141B18] border border-white/10 rounded-2xl p-6 hover:border-[#16A36A]/60 transition duration-300"
                >
                  <div className="w-12 h-12 bg-[#16A36A]/10 rounded-xl flex items-center justify-center text-2xl">
                    {benefit.icon}
                  </div>
  
                  <h3 className="text-white text-lg font-semibold mt-5">
                    {benefit.title}
                  </h3>
  
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  
  export default WhyEcoTrack;
  