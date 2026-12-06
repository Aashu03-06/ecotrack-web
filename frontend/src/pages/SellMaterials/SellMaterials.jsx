
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function SellMaterials() {
  const [formData, setFormData] = useState({
    materialName: "",
    category: "",
    description: "",
    grade: "",
    quality: "",
    condition: "",
    quantity: "",
    price: "",
    location: "",
  });

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);

  const [imagePreviews, setImagePreviews] = useState([]);
  const [videoPreviews, setVideoPreviews] = useState([]);

  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  // Generate image previews and clean up URLs
  useEffect(() => {
    const urls = images.map((image) =>
      URL.createObjectURL(image)
    );

    setImagePreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Generate video previews and clean up URLs
  useEffect(() => {
    const urls = videos.map((video) =>
      URL.createObjectURL(video)
    );

    setVideoPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [videos]);

  // Handle text input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle image and video selection
  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);

    const maxFiles = type === "images" ? 10 : 5;
    const maxSize = 50 * 1024 * 1024;

    if (files.length > maxFiles) {
      alert(`You can select maximum ${maxFiles} ${type}.`);
      e.target.value = "";
      return;
    }

    const invalidFile = files.find(
      (file) => file.size > maxSize
    );

    if (invalidFile) {
      alert("Each file must be smaller than 50 MB.");
      e.target.value = "";
      return;
    }

    if (type === "images") {
      setImages(files);
    } else {
      setVideos(files);
    }
  };

  // Submit material listing
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login before listing a material.");
        return;
      }

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      images.forEach((image) => {
        data.append("images", image);
      });

      videos.forEach((video) => {
        data.append("videos", video);
      });

      const response = await axios.post(
        "http://localhost:5000/api/materials",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setFormData({
        materialName: "",
        category: "",
        description: "",
        grade: "",
        quality: "",
        condition: "",
        quantity: "",
        price: "",
        location: "",
      });

      setImages([]);
      setVideos([]);

      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }

      if (videoInputRef.current) {
        videoInputRef.current.value = "";
      }

    } catch (error) {
      console.error("Material Upload Error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to list material. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white">

      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link
            to="/dashboard"
            className="text-xl font-bold text-[#16A36A]"
          >
            EcoTrack
          </Link>

          <Link
            to="/dashboard"
            className="text-sm text-gray-400 hover:text-white"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-5 py-12">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[#16A36A]">
            CONTRIBUTE TO CIRCULAR ECONOMY
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            List Your <span className="text-[#16A36A]">Material</span>
          </h1>

          <p className="mt-3 text-gray-400">
            Share your unused industrial materials and help another
            industry turn them into valuable resources.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-2xl border border-white/10 bg-[#141B18] p-6 sm:p-8"
        >

          {/* Basic Information */}
          <div>
            <h2 className="mb-5 text-lg font-semibold">
              Basic Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Material Name *
                </label>

                <input
                  required
                  name="materialName"
                  value={formData.materialName}
                  onChange={handleChange}
                  placeholder="e.g. Recycled Plastic Granules"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] px-4 py-3 outline-none focus:border-[#16A36A]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Category *
                </label>

                <select
                  required
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] px-4 py-3 outline-none focus:border-[#16A36A]"
                >
                  <option value="">Select Category</option>
                  <option>Plastic</option>
                  <option>Metal</option>
                  <option>Paper</option>
                  <option>Wood</option>
                  <option>Glass</option>
                  <option>Textile</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-gray-300">
                  Description *
                </label>

                <textarea
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your material and its possible applications..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#0B0F0E] px-4 py-3 outline-none focus:border-[#16A36A]"
                />
              </div>

            </div>
          </div>

          {/* Material Specifications */}
          <div className="border-t border-white/10 pt-6">
            <h2 className="mb-5 text-lg font-semibold">
              Material Specifications
            </h2>

            <div className="grid gap-5 sm:grid-cols-3">

              {["grade", "quality", "condition"].map((field) => (
                <div key={field}>
                  <label className="mb-2 block text-sm capitalize text-gray-300">
                    {field} *
                  </label>

                  <input
                    required
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder={`Enter ${field}`}
                    className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] px-4 py-3 outline-none focus:border-[#16A36A]"
                  />
                </div>
              ))}

            </div>
          </div>

          {/* Quantity and Pricing */}
          <div className="border-t border-white/10 pt-6">
            <h2 className="mb-5 text-lg font-semibold">
              Quantity & Pricing
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Quantity *
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity (kg)"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] px-4 py-3 outline-none focus:border-[#16A36A]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Expected Price (₹) *
                </label>

                <input
                  required
                  type="number"
                  min="0"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price per kg"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] px-4 py-3 outline-none focus:border-[#16A36A]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-gray-300">
                  Location *
                </label>

                <input
                  required
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, State"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] px-4 py-3 outline-none focus:border-[#16A36A]"
                />
              </div>

            </div>
          </div>

          {/* Media Upload Section */}
          <div className="border-t border-white/10 pt-6">

            <h2 className="mb-2 text-lg font-semibold">
              Material Photos & Videos
            </h2>

            <p className="mb-5 text-sm text-gray-400">
              Upload clear photos and videos to help buyers understand your material.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">

              {/* Image Upload */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Upload Photos (Max 10)
                </label>

                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleFileChange(e, "images")}
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] p-3 text-sm text-gray-400 file:mr-3 file:rounded-md file:border-0 file:bg-[#16A36A] file:px-3 file:py-2 file:text-white"
                />

                {/* Image Preview */}
                {imagePreviews.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {imagePreviews.map((url, index) => (
                      <div key={index}>
                        <img
                          src={url}
                          alt="Selected material"
                          className="h-28 w-full rounded-xl border border-[#2A3831] object-cover"
                        />

                        <p className="mt-1 truncate text-xs text-gray-400">
                          {images[index].name}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-2 text-xs text-gray-500">
                  {images.length} photo(s) selected
                </p>
              </div>

              {/* Video Upload */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Upload Videos (Max 5)
                </label>

                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={(e) => handleFileChange(e, "videos")}
                  className="w-full rounded-lg border border-white/10 bg-[#0B0F0E] p-3 text-sm text-gray-400 file:mr-3 file:rounded-md file:border-0 file:bg-[#16A36A] file:px-3 file:py-2 file:text-white"
                />

                {/* Video Preview */}
                {videoPreviews.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {videoPreviews.map((url, index) => (
                      <div key={index}>
                        <video
                          src={url}
                          controls
                          className="h-32 w-full rounded-xl border border-[#2A3831] object-cover"
                        />

                        <p className="mt-1 truncate text-xs text-gray-400">
                          {videos[index].name}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-2 text-xs text-gray-500">
                  {videos.length} video(s) selected
                </p>
              </div>

            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-[#16A36A] py-3.5 font-semibold text-white transition hover:bg-[#128653]"
          >
            Submit Material Listing →
          </button>

        </form>
      </main>
    </div>
  );
}

export default SellMaterials;
