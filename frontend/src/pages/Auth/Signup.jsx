
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    accountType: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          fullName: formData.fullName,
          email: formData.email,
          accountType: formData.accountType,
          password: formData.password,
        }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setSuccess("Account created successfully!");

      setFormData({
        fullName: "",
        email: "",
        accountType: "",
        password: "",
        confirmPassword: "",
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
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
            <div className="text-6xl mb-8">🌱</div>

            <h1 className="text-4xl font-bold text-white leading-tight">
              Be Part of the
              <span className="block text-[#B7F36B]">
                Circular Economy.
              </span>
            </h1>

            <p className="text-gray-400 mt-6 leading-relaxed">
              Join EcoTrack to discover resources, connect with industries
              and create sustainable opportunities.
            </p>
          </div>

          <p className="relative text-gray-500 text-sm">
            Your journey towards sustainable business starts here.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-8 sm:p-12">

          <div className="md:hidden mb-8">
            <Link to="/" className="text-3xl font-bold text-white">
              Eco<span className="text-[#B7F36B]">Track</span>
            </Link>
          </div>

          <div className="mb-7">
            <h2 className="text-3xl font-bold text-white">
              Create Account
            </h2>

            <p className="text-gray-400 mt-3">
              Join EcoTrack and start exchanging resources.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#16A36A] transition"
                required
              />
            </div>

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
                className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#16A36A] transition"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Account Type
              </label>

              <select
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
                className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-gray-300 outline-none focus:border-[#16A36A] transition"
                required
              >
                <option value="" disabled>
                  Select account type
                </option>

                <option value="Company">Company</option>
                <option value="Individual">Individual</option>
              </select>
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
                placeholder="Create a password"
                className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#16A36A] transition"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full bg-[#0B0F0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#16A36A] transition"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-red-400 text-sm">
                {error}
              </p>
            )}

            {/* Success Message */}
            {success && (
              <p className="text-green-400 text-sm">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#16A36A] hover:bg-[#128653] disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition"
            >
              {loading ? "Creating Account..." : "Create My Account →"}
            </button>

          </form>

          <p className="text-gray-400 text-center text-sm mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#B7F36B] font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;
