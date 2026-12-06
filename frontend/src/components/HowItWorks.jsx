
const steps = [
    {
      number: "01",
      icon: "🏭",
      title: "List Your Materials",
      description:
        "Companies and individuals can list their leftover materials with complete details, quality and quantity."
    },
    {
      number: "02",
      icon: "🔍",
      title: "Discover Resources",
      description:
        "Buyers explore available materials and discover resources that match their industrial requirements."
    },
    {
      number: "03",
      icon: "🤝",
      title: "Connect & Exchange",
      description:
        "Send purchase requests, negotiate through direct chat and turn unused materials into valuable resources."
    }
  ];
  
  function HowItWorks() {
    return (
      <section id="how-it-works" className="bg-[#0B0F0E] py-24">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[#B7F36B] uppercase tracking-[3px] text-sm font-semibold">
              Simple Process
            </p>
  
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
              How <span className="text-[#B7F36B]">EcoTrack</span> Works
            </h2>
  
            <p className="text-gray-400 mt-5 leading-relaxed">
              A simple way to connect industries, exchange resources
              and create opportunities from leftover materials.
            </p>
          </div>
  
          <div className="grid md:grid-cols-3 gap-7">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group bg-[#141B18] border border-white/10 rounded-2xl p-8 hover:border-[#16A36A]/60 hover:-translate-y-2 transition duration-300"
              >
                <div className="flex justify-between items-center">
                  <div className="w-14 h-14 bg-[#16A36A]/10 rounded-xl flex items-center justify-center text-3xl">
                    {step.icon}
                  </div>
  
                  <span className="text-4xl font-bold text-white/10 group-hover:text-[#B7F36B]/40 transition">
                    {step.number}
                  </span>
                </div>
  
                <h3 className="text-xl font-semibold text-white mt-8">
                  {step.title}
                </h3>
  
                <p className="text-gray-400 mt-4 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }
  
  export default HowItWorks;
  