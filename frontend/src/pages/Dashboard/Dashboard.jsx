
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalListings: 0,
    availableMaterials: 0,
    receivedRequests: 0,
    myOrders: 0,
    acceptedDeals: 0,
  });

  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const menuItems = [
    { label: "Dashboard", icon: "▦" },
    { label: "Marketplace", icon: "⌕" },
    { label: "Sell Materials", icon: "＋" },
    { label: "Purchase Requests", icon: "▤" },
    { label: "My Orders", icon: "📦" },
    { label: "Messages", icon: "✉" },
    { label: "AI Assistant", icon: "✧" },
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5000/api/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.data.success) {
          setStats(response.data.stats);
          setRecentActivity(response.data.recentActivity || []);
        }
      } catch (err) {
        console.error("Dashboard API Error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (label) => {
    switch (label) {
      case "Dashboard":
        navigate("/dashboard");
        break;
      case "Marketplace":
        navigate("/marketplace");
        break;
      case "Sell Materials":
        navigate("/sell-materials");
        break;
      case "Purchase Requests":
        navigate("/purchase-requests");
        break;
      case "My Orders":
        navigate("/my-purchase-requests");
        break;
      case "Messages":
        navigate("/messages");
        break;
      case "AI Assistant":
        navigate("/ai-assistant");
        break;
      default:
        break;
    }
  };

  const statCards = [
    {
      title: "Total Listings",
      value: stats.totalListings,
      icon: "📦",
      description: `${stats.availableMaterials} currently available`,
    },
    {
      title: "Purchase Requests",
      value: stats.receivedRequests,
      icon: "📩",
      description: "Requests received from buyers",
    },
    {
      title: "My Orders",
      value: stats.myOrders,
      icon: "🛒",
      description: "Requests sent by you",
    },
    {
      title: "Accepted Deals",
      value: stats.acceptedDeals,
      icon: "🤝",
      description: "Accepted requests",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Accepted":
        return "text-green-400 bg-green-500/10";
      case "Rejected":
        return "text-red-400 bg-red-500/10";
      case "Countered":
        return "text-yellow-400 bg-yellow-500/10";
      case "Pending":
        return "text-blue-400 bg-blue-500/10";
      case "Available":
        return "text-green-400 bg-green-500/10";
      case "Sold":
        return "text-gray-400 bg-white/10";
      default:
        return "text-gray-400 bg-white/10";
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white flex">

      {/* Sidebar */}
      <aside className="w-64 min-h-screen bg-[#101713] border-r border-white/10 p-6 flex flex-col shrink-0">
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-[#B7F36B]">
            EcoTrack<span className="text-white">.</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Industrial Resource Exchange
          </p>
        </div>

        <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
          Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigation(item.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                item.label === "Dashboard"
                  ? "bg-[#183326] text-[#B7F36B] border border-[#B7F36B]/20"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-8">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition"
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 min-w-0 p-6 md:p-10 overflow-y-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-sm text-gray-400">
              Welcome back 👋
            </p>

            <h2 className="text-3xl font-bold mt-1">
              Dashboard
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Track your resource exchange activities.
            </p>
          </div>

          <button
            onClick={() => navigate("/sell-materials")}
            className="bg-[#B7F36B] text-[#0B0F0E] font-semibold px-5 py-3 rounded-xl hover:bg-[#a6e65a] transition"
          >
            + Add Material
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
            {error}
            <button
              onClick={() => window.location.reload()}
              className="ml-3 underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
          {statCards.map((stat) => (
            <div
              key={stat.title}
              className="bg-[#141B18] border border-white/10 rounded-2xl p-6 hover:border-[#B7F36B]/30 transition"
            >
              <div className="flex justify-between items-center mb-5">
                <p className="text-sm text-gray-400">
                  {stat.title}
                </p>
                <span className="text-2xl">{stat.icon}</span>
              </div>

              <h3 className="text-3xl font-bold">
                {loading ? "..." : stat.value}
              </h3>

              <p className="text-xs text-[#B7F36B] mt-3">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-5">
            Quick Actions
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <button
              onClick={() => navigate("/marketplace")}
              className="text-left bg-[#141B18] border border-white/10 rounded-2xl p-6 hover:border-[#B7F36B]/40 transition"
            >
              <span className="text-3xl">🔎</span>
              <h4 className="font-semibold mt-4">
                Explore Marketplace
              </h4>
              <p className="text-sm text-gray-500 mt-2">
                Discover reusable industrial materials.
              </p>
            </button>

            <button
              onClick={() => navigate("/sell-materials")}
              className="text-left bg-[#141B18] border border-white/10 rounded-2xl p-6 hover:border-[#B7F36B]/40 transition"
            >
              <span className="text-3xl">♻️</span>
              <h4 className="font-semibold mt-4">
                List a Material
              </h4>
              <p className="text-sm text-gray-500 mt-2">
                Give your unused resources a new purpose.
              </p>
            </button>

            <button
              onClick={() => navigate("/ai-assistant")}
              className="text-left bg-[#141B18] border border-white/10 rounded-2xl p-6 hover:border-[#B7F36B]/40 transition"
            >
              <span className="text-3xl">✧</span>
              <h4 className="font-semibold mt-4">
                Ask AI Assistant
              </h4>
              <p className="text-sm text-gray-500 mt-2">
                Find potential uses for your materials.
              </p>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-[#141B18] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">
              Recent Activity
            </h3>

            <button
              onClick={() => navigate("/purchase-requests")}
              className="text-sm text-[#B7F36B] hover:underline"
            >
              View Requests →
            </button>
          </div>

          {loading ? (
            <p className="text-gray-500 text-sm py-5">
              Loading recent activity...
            </p>
          ) : recentActivity.length === 0 ? (
            <div className="text-center py-10">
              <span className="text-4xl">🌱</span>
              <p className="text-gray-300 mt-3">
                No activity yet
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Your listings and purchase requests will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {recentActivity.map((activity, index) => (
                <div
                  key={`${activity.type}-${activity.createdAt}-${index}`}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-[#183326] flex items-center justify-center">
                    {activity.type === "listing" ? "♻️" : "📩"}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(activity.createdAt)}
                    </p>
                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${getStatusStyle(activity.status)}`}
                  >
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
