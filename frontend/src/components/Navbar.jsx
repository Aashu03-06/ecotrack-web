import { Link } from "react-router-dom";

function Navbar() {
    return (
      <nav className="w-full bg-[#0B0F0E] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
  
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#16A36A] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
  
            <h1 className="text-2xl font-bold text-white">
              Eco<span className="text-[#B7F36B]">Track</span>
            </h1>
          </div>
  
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-gray-400">
            <a href="#" className="text-white hover:text-[#B7F36B] transition">Home</a>
            <a href="#marketplace" className="hover:text-[#B7F36B] transition">Marketplace</a>
            <a href="#how-it-works" className="hover:text-[#B7F36B] transition">How It Works</a>
            <a href="#about" className="hover:text-[#B7F36B] transition">About Us</a>
          </div>
  
          {/* Buttons */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-gray-300 hover:text-white transition">
            <Link to="/login">
  Login
</Link>
            </button>
  
            <button className="bg-[#16A36A] hover:bg-[#128653] text-white px-5 py-2.5 rounded-lg font-medium transition">
            <Link to="/signup">
  Get Started
</Link>
            </button>
          </div>
  
        </div>
      </nav>
    );
  }
  
  export default Navbar;
  