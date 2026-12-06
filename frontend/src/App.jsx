
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import FeaturedMaterials from "./components/FeaturedMaterials";
import WhyEcoTrack from "./components/WhyEcoTrack";
import Footer from "./components/Footer";
import Marketplace from "./pages/Marketplace/Marketplace";

import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import Dashboard from "./pages/Dashboard/Dashboard";
import SellMaterials from "./pages/SellMaterials/SellMaterials";
import MaterialDetails from "./pages/MaterialDetails/MaterialDetails";
import PurchaseRequests from "./pages/PurchaseRequests/PurchaseRequests";
import MyPurchaseRequests from "./pages/MyPurchaseRequests/MyPurchaseRequests";
import Messages from "./pages/Messages/Messages";
import AIAssistant from "./pages/AIAssistant/AIAssistant";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <FeaturedMaterials />
      <WhyEcoTrack />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#0B0F0E]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/sell-materials" element={<SellMaterials />} />
        <Route path="/material/:id" element={<MaterialDetails />} />
        <Route path="/purchase-requests" element={<PurchaseRequests />} />
        <Route path="/my-purchase-requests" element={<MyPurchaseRequests />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
      </Routes>
    </div>
  );
}

export default App;
