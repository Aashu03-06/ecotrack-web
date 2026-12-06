
function Footer() {
    return (
      <footer className="bg-[#080C0A] border-t border-white/10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">
  
            {/* Brand */}
            <div>
              <h2 className="text-2xl font-bold text-white">
                Eco<span className="text-[#B7F36B]">Track</span>
              </h2>
  
              <p className="text-gray-400 mt-5 leading-relaxed text-sm">
                Turning industrial leftovers into valuable resources.
                Connecting industries for a sustainable future.
              </p>
            </div>
  
            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-5">Quick Links</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#B7F36B]">Home</a></li>
                <li><a href="#marketplace" className="hover:text-[#B7F36B]">Marketplace</a></li>
                <li><a href="#how-it-works" className="hover:text-[#B7F36B]">How It Works</a></li>
                <li><a href="#about" className="hover:text-[#B7F36B]">About Us</a></li>
              </ul>
            </div>
  
            {/* Platform */}
            <div>
              <h3 className="text-white font-semibold mb-5">Our Platform</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>Buy Materials</li>
                <li>Sell Materials</li>
                <li>AI Assistant</li>
                <li>Industry Network</li>
              </ul>
            </div>
  
            {/* Contact */}
            <div>
              <h3 className="text-white font-semibold mb-5">Get In Touch</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Have questions or want to collaborate?
              </p>
  
              <p className="text-[#B7F36B] text-sm mt-4">
                Let's build a sustainable future together.
              </p>
            </div>
  
          </div>
  
          <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 EcoTrack. All rights reserved.
            </p>
  
            <p className="text-gray-500 text-sm">
              Designed for a Circular Economy ♻️
            </p>
          </div>
  
        </div>
      </footer>
    );
  }
  
  export default Footer;
  