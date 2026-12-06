
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const categories = [
  "All",
  "Plastic",
  "Metal",
  "Paper",
  "Wood",
  "Glass",
];

function Marketplace() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/materials"
        );

        setMaterials(response.data.materials);
      } catch (error) {
        console.error("Error fetching materials:", error);
        setError("Unable to load materials. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
  }, []);

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch = material.materialName
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      material.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white">

      {/* Navbar */}
      <header className="border-b border-white/10 bg-[#111915]">
        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">
          <Link to="/dashboard" className="text-2xl font-bold">
            Eco<span className="text-[#B7F36B]">Track</span>
          </Link>

          <Link
            to="/dashboard"
            className="text-gray-400 hover:text-[#B7F36B] transition text-sm"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-10">

        {/* Heading */}
        <div className="mb-9">
          <p className="text-[#B7F36B] text-sm font-medium mb-2">
            CIRCULAR ECONOMY MARKETPLACE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold">
            Explore Materials
          </h1>

          <p className="text-gray-400 mt-3">
            Discover valuable resources and give industrial waste a new purpose.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search materials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#141B18] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-[#16A36A] transition"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition ${
                selectedCategory === category
                  ? "bg-[#16A36A] text-white"
                  : "bg-[#141B18] border border-white/10 text-gray-400 hover:border-[#16A36A]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">
            Available Materials
          </h2>

          <p className="text-sm text-gray-500">
            {filteredMaterials.length} materials found
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-16 text-[#B7F36B]">
            Loading materials...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-16 text-red-400">
            {error}
          </div>
        )}

        {/* Material Cards */}
        {!loading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredMaterials.map((material) => (
              <div
                key={material._id}
                className="bg-[#141B18] border border-white/10 rounded-2xl overflow-hidden hover:border-[#16A36A]/50 transition group"
              >
                <div className="h-52 overflow-hidden bg-[#101815]">
                  <img
                    src={
                      material.images?.[0]?.url ||
                      "https://placehold.co/600x400/141B18/B7F36B?text=No+Image"
                    }
                    alt={material.materialName}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-5">

                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs text-[#B7F36B] bg-[#16A36A]/10 px-3 py-1 rounded-full">
                      {material.category}
                    </span>

                    <span className="text-xs text-gray-500">
                      {material.location}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold mb-4">
                    {material.materialName}
                  </h3>

                  <div className="grid grid-cols-2 gap-3 text-sm mb-5">
                    <div>
                      <p className="text-gray-500 text-xs">Quantity</p>
                      <p className="mt-1">{material.quantity} kg</p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs">Grade</p>
                      <p className="mt-1">{material.grade}</p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs">Condition</p>
                      <p className="mt-1">{material.condition}</p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs">Price</p>
                      <p className="mt-1 text-[#B7F36B] font-semibold">
                        ₹{material.price}/kg
                      </p>
                    </div>
                  </div>

                  <button
  onClick={() => navigate(`/material/${material._id}`)}
  className="w-full bg-[#16A36A] hover:bg-[#128653] py-3 rounded-xl font-semibold transition"
>
  View Details →
</button>

                </div>
              </div>
            ))}

          </div>
        )}

        {!loading && !error && filteredMaterials.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            No materials found. Try another search.
          </div>
        )}

      </main>
    </div>
  );
}

export default Marketplace;
