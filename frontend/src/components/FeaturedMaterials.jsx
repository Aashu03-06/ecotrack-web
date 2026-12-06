
const materials = [
    {
      icon: "🧵",
      category: "Textile Industry",
      name: "Textile Fabric Waste",
      description: "Leftover fabric materials suitable for reuse in other manufacturing processes.",
      quantity: "500 kg",
      price: "Contact Seller",
      tag: "Textile"
    },
    {
      icon: "📦",
      category: "Packaging Industry",
      name: "Recycled Cardboard",
      description: "Reusable cardboard material for packaging and paper-based production.",
      quantity: "1200 kg",
      price: "Contact Seller",
      tag: "Packaging"
    },
    {
      icon: "⚙️",
      category: "Manufacturing",
      name: "Metal Processing Residue",
      description: "Industrial metal leftovers available for further processing and recovery.",
      quantity: "800 kg",
      price: "Contact Seller",
      tag: "Metal"
    }
  ];
  
  function FeaturedMaterials() {
    return (
      <section id="marketplace" className="bg-[#0B0F0E] py-24">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-5 mb-12">
            <div>
              <p className="text-[#B7F36B] uppercase tracking-[3px] text-sm font-semibold">
                Explore Resources
              </p>
  
              <h2 className="text-4xl font-bold text-white mt-4">
                Featured <span className="text-[#B7F36B]">Materials</span>
              </h2>
  
              <p className="text-gray-400 mt-4">
                Discover valuable resources waiting for their next purpose.
              </p>
            </div>
  
            <button className="border border-[#16A36A] text-[#B7F36B] px-6 py-3 rounded-lg hover:bg-[#16A36A] hover:text-white transition">
              View Marketplace →
            </button>
          </div>
  
          <div className="grid md:grid-cols-3 gap-7">
            {materials.map((material) => (
              <div
                key={material.name}
                className="bg-[#141B18] border border-white/10 rounded-2xl overflow-hidden hover:border-[#16A36A]/60 hover:-translate-y-2 transition duration-300"
              >
                <div className="h-48 bg-[#1B2821] flex items-center justify-center relative">
                  <span className="text-7xl">{material.icon}</span>
  
                  <span className="absolute top-4 left-4 bg-[#16A36A]/20 text-[#B7F36B] px-3 py-1 rounded-full text-xs">
                    {material.tag}
                  </span>
                </div>
  
                <div className="p-6">
                  <p className="text-[#B7F36B] text-sm">
                    {material.category}
                  </p>
  
                  <h3 className="text-xl font-semibold text-white mt-2">
                    {material.name}
                  </h3>
  
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {material.description}
                  </p>
  
                  <div className="flex justify-between border-t border-white/10 mt-6 pt-5">
                    <div>
                      <p className="text-gray-500 text-xs">Available Quantity</p>
                      <p className="text-white font-semibold mt-1">
                        {material.quantity}
                      </p>
                    </div>
  
                    <div className="text-right">
                      <p className="text-gray-500 text-xs">Pricing</p>
                      <p className="text-[#B7F36B] font-semibold mt-1">
                        {material.price}
                      </p>
                    </div>
                  </div>
  
                  <button className="w-full mt-6 bg-[#16A36A]/10 hover:bg-[#16A36A] border border-[#16A36A]/30 text-[#B7F36B] hover:text-white py-3 rounded-lg transition">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }
  
  export default FeaturedMaterials;
  