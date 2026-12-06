
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function MyPurchaseRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/purchase-requests/buyer",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setRequests(response.data.requests || []);
      } catch (error) {
        console.error("Error fetching requests:", error);
        setError(
          error.response?.data?.message ||
          "Unable to load your purchase requests."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Accepted":
        return "bg-green-500/20 text-green-400";
      case "Rejected":
        return "bg-red-500/20 text-red-400";
      case "Countered":
        return "bg-yellow-500/20 text-yellow-400";
      default:
        return "bg-white/10 text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white">

      <header className="border-b border-white/10 bg-[#111915]">
        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">

          <Link to="/dashboard" className="text-2xl font-bold">
            Eco<span className="text-[#B7F36B]">Track</span>
          </Link>

          <Link
            to="/dashboard"
            className="text-gray-400 hover:text-[#B7F36B] text-sm"
          >
            ← Back to Dashboard
          </Link>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-10">

        <h1 className="text-3xl font-bold">
          My Purchase Requests
        </h1>

        <p className="text-gray-400 mt-2">
          Track the status of materials you have requested.
        </p>

        {loading && (
          <p className="text-[#B7F36B] mt-10">
            Loading your requests...
          </p>
        )}

        {error && (
          <p className="text-red-400 mt-10">
            {error}
          </p>
        )}

        {!loading && !error && requests.length === 0 && (
          <div className="bg-[#141B18] border border-white/10 rounded-2xl p-10 text-center mt-10">

            <h2 className="text-xl font-semibold">
              No Purchase Requests Yet
            </h2>

            <p className="text-gray-400 mt-3">
              Your sent purchase requests will appear here.
            </p>

            <Link
              to="/marketplace"
              className="inline-block mt-6 bg-[#16A36A] hover:bg-[#128653] text-white px-6 py-3 rounded-lg"
            >
              Explore Marketplace
            </Link>

          </div>
        )}

        {!loading && !error && requests.length > 0 && (
          <div className="mt-8 grid gap-5">

            {requests.map((request) => (
              <div
                key={request._id}
                className="bg-[#141B18] border border-white/10 rounded-2xl p-6"
              >

                <div className="flex flex-wrap justify-between gap-3">

                  <h2 className="text-xl font-semibold">
                    {request.material?.materialName || "Material"}
                  </h2>

                  <span
                    className={`px-4 py-1 rounded-full text-sm ${getStatusStyle(request.status)}`}
                  >
                    {request.status}
                  </span>

                </div>

                <p className="text-gray-400 mt-3">
                  Seller: {request.seller?.fullName || "Unknown"}
                </p>

                <p className="text-gray-400">
                  Seller Email: {request.seller?.email || "Not available"}
                </p>

                <p className="text-gray-400 mt-3">
                  Requested Quantity: {request.requestedQuantity} kg
                </p>

                <p className="text-gray-400">
                  Your Offered Price: ₹
                  {request.offeredPrice ?? "Not specified"}/kg
                </p>

                <p className="text-gray-400">
                  Seller Counter Offer: ₹
                  {request.counterOfferPrice ?? "Not offered"}/kg
                </p>

                <p className="text-gray-400 mt-3">
                  Message: {request.message || "No message"}
                </p>

                {request.status === "Pending" && (
                  <p className="text-yellow-400 text-sm mt-5">
                    Waiting for seller's response.
                  </p>
                )}

                {request.status === "Accepted" && (
                  <>
                    <p className="text-green-400 text-sm mt-5">
                      Your request has been accepted by the seller!
                    </p>

                    <Link
                      to={`/messages?requestId=${request._id}`}
                      className="inline-flex items-center gap-2 mt-5 bg-[#16A36A] hover:bg-[#128653] text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                      💬 Chat with Seller
                    </Link>
                  </>
                )}

                {request.status === "Rejected" && (
                  <p className="text-red-400 text-sm mt-5">
                    Your request has been rejected by the seller.
                  </p>
                )}

                {request.status === "Countered" && (
                  <p className="text-yellow-400 text-sm mt-5">
                    Seller has sent a counter offer. Review the price above.
                  </p>
                )}

              </div>
            ))}

          </div>
        )}

      </main>
    </div>
  );
}

export default MyPurchaseRequests;
