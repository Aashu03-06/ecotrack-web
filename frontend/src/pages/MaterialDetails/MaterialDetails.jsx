
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function MaterialDetails() {
  const { id } = useParams();

  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [requestedQuantity, setRequestedQuantity] = useState(1);
const [offeredPrice, setOfferedPrice] = useState("");
const [message, setMessage] = useState("");
const [requestLoading, setRequestLoading] = useState(false);
const [requestMessage, setRequestMessage] = useState("");
const [requestError, setRequestError] = useState("");

  useEffect(() => {
    const fetchMaterial = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/materials/${id}`
        );

        setMaterial(response.data.material);
      } catch (error) {
        console.error("Error fetching material:", error);
        setError("Unable to load material details.");
      } finally {
        setLoading(false);
      }
    };

    fetchMaterial();
  }, [id]);

  const handlePurchaseRequest = async (e) => {
    e.preventDefault();
  
    setRequestMessage("");
    setRequestError("");
  
    const token = localStorage.getItem("token");
  
    if (!token) {
      setRequestError("Please login to send a purchase request.");
      return;
    }
  
    if (Number(requestedQuantity) < 1 || Number(requestedQuantity) > material.quantity) {
      setRequestError("Please enter a valid quantity.");
      return;
    }
  
    try {
      setRequestLoading(true);
  
      const response = await axios.post(
        "http://localhost:5000/api/purchase-requests",
        {
          materialId: material._id,
          requestedQuantity: Number(requestedQuantity),
          offeredPrice: offeredPrice ? Number(offeredPrice) : undefined,
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
  
      setRequestMessage(response.data.message);
      setRequestedQuantity(1);
      setOfferedPrice("");
      setMessage("");
    } catch (error) {
      setRequestError(
        error.response?.data?.message || "Unable to send purchase request."
      );
    } finally {
      setRequestLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F0E] flex items-center justify-center text-[#B7F36B]">
        Loading material details...
      </div>
    );
  }

  if (error || !material) {
    return (
      <div className="min-h-screen bg-[#0B0F0E] text-white flex flex-col items-center justify-center gap-5">
        <p className="text-red-400">{error || "Material not found."}</p>
        <Link to="/marketplace" className="text-[#B7F36B]">
          ← Back to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white">

      {/* Navbar */}
      <header className="border-b border-white/10 bg-[#111915]">
        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">
          <Link to="/dashboard" className="text-2xl font-bold">
            Eco<span className="text-[#B7F36B]">Track</span>
          </Link>

          <Link
            to="/marketplace"
            className="text-gray-400 hover:text-[#B7F36B] text-sm"
          >
            ← Back to Marketplace
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-10">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Images */}
          <div>
            <div className="h-80 md:h-[450px] bg-[#141B18] rounded-2xl overflow-hidden border border-white/10">
              <img
                src={
                  material.images?.[0]?.url ||
                  "https://placehold.co/600x400/141B18/B7F36B?text=No+Image"
                }
                alt={material.materialName}
                className="w-full h-full object-cover"
              />
            </div>

            {material.images?.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {material.images.slice(1).map((image, index) => (
                  <img
                    key={image.fileId || index}
                    src={image.url}
                    alt={`${material.materialName} ${index + 2}`}
                    className="h-24 w-full object-cover rounded-xl border border-white/10"
                  />
                ))}
              </div>
            )}

            {material.videos?.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">Material Videos</h3>

                <div className="grid gap-4">
                  {material.videos.map((video, index) => (
                    <video
                      key={video.fileId || index}
                      src={video.url}
                      controls
                      className="w-full rounded-xl"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Material Information */}
          <div>
            <span className="text-sm text-[#B7F36B] bg-[#16A36A]/10 px-4 py-2 rounded-full">
              {material.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold mt-5">
              {material.materialName}
            </h1>

            <p className="text-3xl text-[#B7F36B] font-bold mt-5">
              ₹{material.price}/kg
            </p>

            <p className="text-gray-400 mt-2">
              Available Quantity: {material.quantity} kg
            </p>

            <div className="border-t border-white/10 my-7" />

            <h2 className="text-xl font-semibold mb-3">
              Material Description
            </h2>

            <p className="text-gray-400 leading-7">
              {material.description || "No description available."}
            </p>

            <div className="grid grid-cols-2 gap-5 mt-7">

              <div className="bg-[#141B18] p-4 rounded-xl">
                <p className="text-gray-500 text-sm">Grade</p>
                <p className="mt-2 font-semibold">{material.grade}</p>
              </div>

              <div className="bg-[#141B18] p-4 rounded-xl">
                <p className="text-gray-500 text-sm">Quality</p>
                <p className="mt-2 font-semibold">{material.quality}</p>
              </div>

              <div className="bg-[#141B18] p-4 rounded-xl">
                <p className="text-gray-500 text-sm">Condition</p>
                <p className="mt-2 font-semibold">{material.condition}</p>
              </div>

              <div className="bg-[#141B18] p-4 rounded-xl">
                <p className="text-gray-500 text-sm">Location</p>
                <p className="mt-2 font-semibold">{material.location}</p>
              </div>

            </div>

            {/* Seller Information */}
            <div className="bg-[#141B18] border border-white/10 rounded-2xl p-5 mt-7">
              <h2 className="text-lg font-semibold mb-4">
                Seller Information
              </h2>

              <p className="text-gray-300">
                {material.seller?.fullName || "Seller"}
              </p>

              <p className="text-gray-500 text-sm mt-1">
                {material.seller?.accountType || "Member"}
              </p>
            </div>

            <form
  onSubmit={handlePurchaseRequest}
  className="mt-7 bg-[#141B18] border border-white/10 rounded-2xl p-6"
>
  <h2 className="text-xl font-semibold mb-5">
    Send Purchase Request
  </h2>

  <div className="mb-4">
    <label className="block text-gray-400 text-sm mb-2">
      Required Quantity (kg)
    </label>

    <input
      type="number"
      min="1"
      max={material.quantity}
      value={requestedQuantity}
      onChange={(e) => setRequestedQuantity(e.target.value)}
      required
      className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#16A36A]"
    />
  </div>

  <div className="mb-4">
    <label className="block text-gray-400 text-sm mb-2">
      Your Offered Price (₹/kg) - Optional
    </label>

    <input
      type="number"
      min="0"
      step="0.01"
      value={offeredPrice}
      onChange={(e) => setOfferedPrice(e.target.value)}
      placeholder={`Listed price: ₹${material.price}/kg`}
      className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#16A36A]"
    />
  </div>

  <div className="mb-5">
    <label className="block text-gray-400 text-sm mb-2">
      Message to Seller
    </label>

    <textarea
      value={message}
      onChange={(e) => setMessage(e.target.value)}
      placeholder="Write your requirements..."
      rows="3"
      className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#16A36A] resize-none"
    />
  </div>

  {requestError && (
    <p className="text-red-400 text-sm mb-4">{requestError}</p>
  )}

  {requestMessage && (
    <p className="text-[#B7F36B] text-sm mb-4">{requestMessage}</p>
  )}

  <button
    type="submit"
    disabled={requestLoading}
    className="w-full bg-[#16A36A] hover:bg-[#138957] disabled:opacity-60 py-4 rounded-xl font-semibold transition"
  >
    {requestLoading ? "Sending Request..." : "Send Purchase Request"}
  </button>
</form>

          </div>
        </div>
      </main>
    </div>
  );
}

export default MaterialDetails;
