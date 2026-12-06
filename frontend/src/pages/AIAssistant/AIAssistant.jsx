
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AIAssistant() {
  const [formData, setFormData] = useState({
    materialName: "",
    category: "",
    description: "",
    grade: "",
    quality: "",
    condition: "",
    quantity: "",
  });

  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const suggestions = [
    { name: "Rice Husk", category: "Agricultural Waste", icon: "🌾" },
    { name: "Plastic Waste", category: "Plastic", icon: "♻️" },
    { name: "Wood Sawdust", category: "Wood Waste", icon: "🪵" },
    { name: "Fly Ash", category: "Industrial Waste", icon: "🏭" },
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const analyzeMaterial = async (e) => {
    e.preventDefault();

    if (!formData.materialName.trim()) {
      setError("Please enter a material name.");
      return;
    }

    setLoading(true);
    setError("");
    setReply("");

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/ai/chat",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReply(response.data.reply);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect with AI. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setFormData({
      materialName: "",
      category: "",
      description: "",
      grade: "",
      quality: "",
      condition: "",
      quantity: "",
    });
    setReply("");
    setError("");
  };

  const inputClass =
    "w-full bg-[#0B1210] border border-white/[0.09] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-[#65716A] outline-none transition focus:border-[#76DCA0]/60 focus:ring-2 focus:ring-[#16A36A]/10";

  return (
    <div className="min-h-screen bg-[#080D0B] text-white overflow-hidden">

      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 left-1/3 w-[500px] h-[500px] bg-[#16A36A]/[0.08] rounded-full blur-[130px]" />
        <div className="absolute top-[50%] right-[-200px] w-[400px] h-[400px] bg-[#B7F36B]/[0.04] rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 border-b border-white/[0.07] bg-[#0C1310]/90 backdrop-blur-xl">
        <div className="max-w-[1450px] mx-auto px-5 md:px-8 py-4 flex justify-between items-center">

          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#16A36A] flex items-center justify-center text-xl shadow-lg shadow-green-900/30">
              🌱
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Eco<span className="text-[#B7F36B]">Track</span>
              </h1>
              <p className="text-[9px] tracking-[3px] text-gray-500 uppercase">
                Circular Intelligence
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400">
              <span className="w-2 h-2 rounded-full bg-[#65D99A] animate-pulse" />
              AI Workspace
            </div>

            <Link
              to="/dashboard"
              className="text-sm text-gray-400 hover:text-[#B7F36B] transition"
            >
              ← Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-[1450px] mx-auto px-4 md:px-8 py-8 md:py-12">

        {/* Hero */}
        <section className="mb-10 md:mb-12">
          <div className="flex items-center gap-2 text-[#8EDBAA] text-[10px] md:text-xs tracking-[3px] font-semibold uppercase mb-5">
            <span className="w-7 h-px bg-[#65D99A]" />
            EcoTrack Intelligence Lab
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-end">

            <div>
              <h2 className="text-4xl md:text-6xl font-semibold leading-[1.12] tracking-tight">
                Waste is not
                <br />
                the <span className="text-[#B7F36B]">end.</span>
                <br />
                It's a new
                <span className="text-gray-500"> beginning.</span>
              </h2>

              <p className="text-gray-400 mt-6 max-w-xl text-sm md:text-base leading-7">
                Discover hidden material value. Let AI identify
                alternative applications, connect industries and
                unlock opportunities for a circular economy.
              </p>
            </div>

            <div className="lg:justify-self-end w-full max-w-md">
              <div className="relative rounded-2xl border border-[#65D99A]/20 bg-[#111B16] p-5 overflow-hidden">
                <div className="absolute -right-12 -top-16 w-44 h-44 rounded-full bg-[#16A36A]/10 blur-3xl" />

                <div className="relative flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1EAD70] to-[#B7F36B] flex items-center justify-center text-2xl shadow-lg shadow-green-900/30">
                    ✦
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      EcoTrack AI
                    </p>
                    <p className="text-xs text-[#8EDBAA] mt-1">
                      Material Intelligence Engine
                    </p>
                  </div>

                  <span className="ml-auto text-[10px] text-[#8EDBAA] border border-[#65D99A]/20 rounded-full px-3 py-1">
                    GEMINI
                  </span>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-lg font-semibold text-[#B7F36B]">01</p>
                    <p className="text-[10px] text-gray-500 mt-1">Analyze</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[#B7F36B]">02</p>
                    <p className="text-[10px] text-gray-500 mt-1">Discover</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[#B7F36B]">03</p>
                    <p className="text-[10px] text-gray-500 mt-1">Reuse</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Main workspace */}
        <section className="grid xl:grid-cols-[0.85fr_1.15fr] gap-6 items-start">

          {/* Input panel */}
          <div className="rounded-3xl border border-white/[0.08] bg-[#111915] p-5 md:p-7 shadow-2xl shadow-black/20">

            <div className="flex justify-between items-start mb-7">
              <div>
                <p className="text-[10px] tracking-[2px] text-[#8EDBAA] uppercase font-semibold">
                  Input Workspace / 01
                </p>
                <h3 className="text-xl font-semibold mt-2">
                  Material Profile
                </h3>
                <p className="text-xs text-gray-500 mt-2">
                  Tell us what resource you have.
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-[#1A2A20] flex items-center justify-center text-xl">
                📦
              </div>
            </div>

            <form onSubmit={analyzeMaterial} className="space-y-5">

              <div>
                <label className="block text-xs text-gray-300 mb-2">
                  Material name <span className="text-[#B7F36B]">*</span>
                </label>
                <input
                  name="materialName"
                  value={formData.materialName}
                  onChange={handleChange}
                  placeholder="e.g. Rice Husk, Plastic Flakes..."
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-gray-300 mb-2">
                  Material category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Choose a category</option>
                  <option>Agricultural Waste</option>
                  <option>Industrial Waste</option>
                  <option>Plastic</option>
                  <option>Metal</option>
                  <option>Wood Waste</option>
                  <option>Textile Waste</option>
                  <option>Paper Waste</option>
                  <option>Construction Waste</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-300 mb-2">
                  Material description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the source, composition and possible characteristics..."
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-300 mb-2">
                    Grade
                  </label>
                  <input
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    placeholder="e.g. Grade A"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-300 mb-2">
                    Quality
                  </label>
                  <input
                    name="quality"
                    value={formData.quality}
                    onChange={handleChange}
                    placeholder="e.g. High quality"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-300 mb-2">
                    Current condition
                  </label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select condition</option>
                    <option>New</option>
                    <option>Good</option>
                    <option>Used</option>
                    <option>Processed</option>
                    <option>Unprocessed</option>
                    <option>Mixed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-300 mb-2">
                    Available quantity
                  </label>
                  <input
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 500 kg"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-[#B7F36B] text-[#102016] py-4 font-bold text-sm hover:bg-[#c8ff80] transition duration-200 shadow-lg shadow-green-950/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading
                    ? "✦  Analyzing Material..."
                    : "✦  Discover Reuse Opportunities"}
                </button>

                <button
                  type="button"
                  onClick={resetAnalysis}
                  className="w-full text-xs text-gray-500 hover:text-white mt-4 transition"
                >
                  Clear workspace ↺
                </button>
              </div>
            </form>

            <div className="mt-7 pt-6 border-t border-white/[0.07]">
              <p className="text-[10px] text-gray-500 uppercase tracking-[2px] mb-4">
                Try an example
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        materialName: item.name,
                        category: item.category,
                      }));
                      setReply("");
                      setError("");
                    }}
                    className="text-xs px-3 py-2 rounded-full border border-white/10 bg-[#0B1210] text-gray-300 hover:border-[#65D99A]/50 hover:text-[#B7F36B] transition"
                  >
                    {item.icon} {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* AI output panel */}
          <div className="rounded-3xl border border-[#65D99A]/15 bg-[#101813] min-h-[650px] overflow-hidden shadow-2xl shadow-black/20">

            <div className="p-5 md:p-7 border-b border-white/[0.07] flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-[2px] text-[#8EDBAA] uppercase font-semibold">
                  Intelligence Output / 02
                </p>
                <h3 className="text-xl font-semibold mt-2">
                  Discovery Report
                </h3>
              </div>

              <div className="w-11 h-11 rounded-xl border border-[#65D99A]/20 bg-[#16271D] flex items-center justify-center text-xl">
                ✧
              </div>
            </div>

            <div className="p-5 md:p-8">

              {!reply && !loading && !error && (
                <div className="min-h-[510px] flex flex-col justify-center items-center text-center">

                  <div className="relative w-32 h-32 flex items-center justify-center mb-8">
                    <div className="absolute inset-0 rounded-full border border-[#65D99A]/20 animate-pulse" />
                    <div className="absolute inset-3 rounded-full border border-[#65D99A]/30" />
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1A9C62] to-[#B7F36B] flex items-center justify-center text-4xl shadow-[0_0_55px_rgba(22,163,106,0.25)]">
                      ✦
                    </div>
                  </div>

                  <p className="text-[#B7F36B] text-xs tracking-[3px] uppercase font-semibold">
                    Awaiting Input
                  </p>

                  <h4 className="text-2xl font-semibold mt-4">
                    Your next discovery
                    <br />
                    starts here.
                  </h4>

                  <p className="text-sm text-gray-500 max-w-sm leading-7 mt-4">
                    Submit your material profile and let AI uncover
                    possible applications, industries and new
                    resource opportunities.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-10 w-full">
                    {[
                      ["♻️", "Reuse ideas"],
                      ["🏭", "Industries"],
                      ["💡", "New products"],
                    ].map(([icon, label]) => (
                      <div
                        key={label}
                        className="rounded-xl bg-[#17231B] border border-white/[0.06] p-3"
                      >
                        <p className="text-xl">{icon}</p>
                        <p className="text-[11px] text-gray-400 mt-2">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {loading && (
                <div className="min-h-[510px] flex flex-col justify-center items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#1A3525] flex items-center justify-center text-3xl animate-pulse">
                    ✦
                  </div>
                  <h4 className="text-xl font-semibold mt-6">
                    Analyzing your material
                  </h4>
                  <p className="text-sm text-gray-500 mt-3">
                    Discovering potential applications and industries...
                  </p>
                  <div className="w-48 h-1 bg-white/10 rounded-full mt-7 overflow-hidden">
                    <div className="h-full w-1/2 bg-[#B7F36B] rounded-full animate-pulse" />
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-red-300">
                  <p className="text-xl mb-3">⚠️</p>
                  <h4 className="font-semibold">Analysis unavailable</h4>
                  <p className="text-sm mt-2">{error}</p>
                  <button
                    onClick={() => setError("")}
                    className="text-xs underline mt-4"
                  >
                    Try again
                  </button>
                </div>
              )}

              {reply && (
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-2 h-2 bg-[#B7F36B] rounded-full" />
                    <p className="text-xs text-[#B7F36B] font-semibold uppercase tracking-wider">
                      Analysis generated successfully
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#17231B] border border-[#65D99A]/15 p-4 mb-6">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                      Analyzed material
                    </p>
                    <p className="text-lg font-semibold mt-2">
                      {formData.materialName}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {formData.category || "Material analysis"}
                    </p>
                  </div>

                  <div className="whitespace-pre-wrap text-sm text-gray-300 leading-7 break-words">
                    {reply}
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/[0.07]">
                    <p className="text-[11px] text-gray-500 leading-6">
                      AI-generated suggestions are exploratory.
                      Verify material composition, quality, safety
                      and industry standards before reuse.
                    </p>

                    <button
                      onClick={resetAnalysis}
                      className="mt-5 px-5 py-3 rounded-xl bg-[#B7F36B] text-[#102016] text-xs font-bold hover:bg-[#c8ff80] transition"
                    >
                      Analyze Another Material ↗
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </section>

        {/* Bottom note */}
        <div className="mt-8 flex flex-col md:flex-row justify-between gap-3 text-[11px] text-gray-600">
          <p>ECOTRACK · TURNING LEFTOVERS INTO OPPORTUNITIES</p>
          <p>AI-powered material discovery · Powered by Gemini</p>
        </div>

      </main>
    </div>
  );
}

export default AIAssistant;