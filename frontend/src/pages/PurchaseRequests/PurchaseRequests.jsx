
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function PurchaseRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/purchase-requests/seller",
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
        "Unable to load purchase requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateRequest = async (
    requestId,
    status,
    counterOfferPrice
  ) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        `http://localhost:5000/api/purchase-requests/${requestId}`,
        {
          status,
          counterOfferPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchRequests();
      alert(response.data.message);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update purchase request."
      );
    }
  };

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
          Purchase Requests
        </h1>

        <p className="text-gray-400 mt-2">
          Manage purchase requests received from buyers.
        </p>

        {loading && (
          <p className="text-[#B7F36B] mt-10">
            Loading requests...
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
              New purchase requests will appear here.
            </p>

          </div>
        )}

        {!loading && !error && requests.length > 0 && (
          <div className="mt-8 grid gap-5">

            {requests.map((request) => (
              <div
                key={request._id}
                className="bg-[#141B18] border border-white/10 rounded-2xl p-6 hover:border-[#16A36A]/40 transition"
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
                  Buyer: {request.buyer?.fullName || "Unknown"}
                </p>

                <p className="text-gray-400">
                  Email: {request.buyer?.email || "Not available"}
                </p>

                <p className="text-gray-400 mt-3">
                  Requested Quantity: {request.requestedQuantity} kg
                </p>

                <p className="text-gray-400">
                  Buyer Offered Price: ₹
                  {request.offeredPrice ?? "Not specified"}/kg
                </p>

                <p className="text-gray-400">
                  Counter Offer: ₹
                  {request.counterOfferPrice ?? "Not offered"}/kg
                </p>

                <p className="text-gray-400 mt-3">
                  Message: {request.message || "No message"}
                </p>

                {request.status === "Pending" && (
                  <div className="mt-5 flex flex-wrap gap-3">

                    <button
                      onClick={() =>
                        updateRequest(request._id, "Accepted")
                      }
                      className="bg-[#16A36A] hover:bg-[#128653] text-white px-5 py-2 rounded-lg"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() =>
                        updateRequest(request._id, "Rejected")
                      }
                      className="bg-red-500/20 hover:bg-red-500/30 text-red-400 px-5 py-2 rounded-lg"
                    >
                      Reject
                    </button>

                    <input
                      type="number"
                      min="0"
                      placeholder="Counter offer price (₹/kg)"
                      id={`counter-${request._id}`}
                      className="bg-[#0B0F0E] border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-[#16A36A]"
                    />

                    <button
                      onClick={() => {
                        const input = document.getElementById(
                          `counter-${request._id}`
                        );

                        const price = input.value;

                        if (
                          price.trim() === "" ||
                          !Number.isFinite(Number(price)) ||
                          Number(price) < 0
                        ) {
                          alert("Please enter a valid counter offer price.");
                          return;
                        }

                        updateRequest(
                          request._id,
                          "Countered",
                          Number(price)
                        );
                      }}
                      className="bg-[#B7F36B] hover:bg-[#a5df5c] text-black font-semibold px-5 py-2 rounded-lg"
                    >
                      Send Counter Offer
                    </button>

                  </div>
                )}

                {request.status === "Accepted" && (
                  <div className="mt-5">
                    <p className="text-green-400 text-sm mb-4">
                      Purchase request accepted successfully!
                    </p>

                    <Link
                      to={`/messages?requestId=${request._id}`}
                      className="inline-flex items-center gap-2 bg-[#16A36A] hover:bg-[#128653] text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                      💬 Chat with Buyer
                    </Link>
                  </div>
                )}

                {request.status === "Rejected" && (
                  <p className="text-red-400 text-sm mt-5">
                    This purchase request has been rejected.
                  </p>
                )}

                {request.status === "Countered" && (
                  <p className="text-yellow-400 text-sm mt-5">
                    Counter offer sent. Waiting for buyer's response.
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

export default PurchaseRequests;
