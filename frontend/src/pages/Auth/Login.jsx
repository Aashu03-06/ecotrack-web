
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [googleCredential, setGoogleCredential] = useState("");
  const [accountType, setAccountType] = useState("");
  const [showAccountType, setShowAccountType] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Save login details
  const saveLogin = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    navigate("/dashboard");
  };

  // Email Password Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      saveLogin(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleSuccess = async (response) => {
    setError("");
    setGoogleLoading(true);

    try {
      const result = await axios.post(
        "http://localhost:5000/api/auth/google",
        {
          credential: response.credential,
        }
      );

      saveLogin(result.data);
    } catch (error) {
      if (error.response?.data?.requiresAccountType) {
        setGoogleCredential(response.credential);
        setShowAccountType(true);
        setError("");
      } else {
        setError(
          error.response?.data?.message ||
          "Google login failed. Please try again."
        );
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  // Complete Google Signup
  const handleGoogleSignup = async () => {
    if (!accountType) {
      setError("Please select your account type.");
      return;
    }

    setError("");
    setGoogleLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/google",
        {
          credential: googleCredential,
          accountType,
        }
      );

      saveLogin(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Google signup failed. Please try again."
      );
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F0E] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-[#141B18] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-between bg-[#101C15] p-12 relative overflow-hidden">
          <div className="absolute w-72 h-72 bg-[#16A36A]/20 blur-[100px] rounded-full -top-20 -left-20"></div>

          <Link to="/" className="relative text-3xl font-bold text-white">
            Eco<span className="text-[#B7F36B]">Track</span>
          </Link>

          <div className="relative">
            <div className="text-6xl mb-8">♻️</div>
            <h1 className="text-4xl font-bold text-white leading-tight">
              Turn Waste Into
              <span className="block text-[#B7F36B]">
                New Opportunities.
              </span>
            </h1>
            <p className="text-gray-400 mt-6 leading-relaxed">
              Connect with industries, discover valuable materials
              and become a part of the circular economy.
            </p>
          </div>

          <p className="relative text-gray-500 text-sm">
            Building a sustainable future together.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-8 sm:p-12">

          <div className="md:hidden mb-10">
            <Link to="/" className="text-3xl font-bold text-white">
              Eco<span className="text-[#B7F36B]">Track</span>
            </Link>
          </div>

          <div className="mb-9">
            <h2 className="text-3xl font-bold text-white">
              Welcome Back!
            </h2>
            <p className="text-gray-400 mt-3">
              Login to continue your EcoTrack journey.
            </p>
          </div>

          {!showAccountType ? (
            <>
              <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3.5 text-white outline-none focus:border-[#16A36A] transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3.5 text-white outline-none focus:border-[#16A36A] transition"
                    required
                  />
                </div>

                <div className="flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-[#B7F36B] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {error && (
                  <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#16A36A] hover:bg-[#128653] disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition"
                >
                  {loading ? "Logging in..." : "Login to Account →"}
                </button>
              </form>

              <div className="flex items-center gap-4 my-7">
                <div className="h-px bg-white/10 flex-1"></div>
                <span className="text-gray-500 text-sm">OR</span>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>

              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setError("Google login was unsuccessful.")}
                  theme="filled_black"
                  shape="pill"
                  text="continue_with"
                  width="320"
                />
              </div>

              {googleLoading && (
                <p className="text-center text-[#B7F36B] text-sm mt-4">
                  Connecting to Google...
                </p>
              )}

              <p className="text-gray-400 text-center text-sm mt-8">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-[#B7F36B] font-semibold hover:underline"
                >
                  Create Account
                </Link>
              </p>
            </>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl text-white font-semibold">
                  Choose Your Account Type
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Select how you want to use EcoTrack.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAccountType("Company")}
                className={`w-full p-5 rounded-xl border text-left transition ${
                  accountType === "Company"
                    ? "border-[#16A36A] bg-[#16A36A]/10"
                    : "border-white/10 bg-[#0B0F0E] hover:border-white/30"
                }`}
              >
                <span className="text-white font-semibold">
                  🏢 Company
                </span>
                <p className="text-gray-400 text-sm mt-1">
                  Discover and exchange industrial materials.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setAccountType("Individual")}
                className={`w-full p-5 rounded-xl border text-left transition ${
                  accountType === "Individual"
                    ? "border-[#16A36A] bg-[#16A36A]/10"
                    : "border-white/10 bg-[#0B0F0E] hover:border-white/30"
                }`}
              >
                <span className="text-white font-semibold">
                  👤 Individual
                </span>
                <p className="text-gray-400 text-sm mt-1">
                  Buy or sell reusable materials as an individual.
                </p>
              </button>

              {error && (
                <p className="text-red-400 text-sm">{error}</p>
              )}

              <button
                type="button"
                onClick={handleGoogleSignup}
                disabled={googleLoading}
                className="w-full bg-[#16A36A] hover:bg-[#128653] disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition"
              >
                {googleLoading ? "Creating Account..." : "Continue with Google →"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowAccountType(false);
                  setGoogleCredential("");
                  setAccountType("");
                  setError("");
                }}
                className="w-full text-gray-400 hover:text-white text-sm"
              >
                ← Back to Login
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Login;
