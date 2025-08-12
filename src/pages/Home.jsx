import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!longUrl) return;
    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE}/api/v1/url/shorten`,
        { longUrl }
      );
      setResult(res.data);
    } catch (err) {
      alert("Error creating short URL");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-8 h-8"
            />
            <span className="font-bold text-lg text-blue-600">ShortLinker</span>
          </div>
          <Link to="/about"
           
            className="text-blue-600 font-medium hover:text-blue-800 transition"
          >
            About
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-xl mx-auto mt-16 p-6 bg-white shadow-lg rounded-2xl">
        <h1 className="text-3xl font-bold mb-4 text-center text-gray-800">
          Shorten Your Links
        </h1>
        <p className="text-gray-500 text-center mb-6">
          Paste your long URL below and get a short, shareable link instantly.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="url"
            placeholder="Enter long URL (include https://)"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
          <button
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
            disabled={loading}
          >
            {loading ? "Shortening..." : "Create Short URL"}
          </button>
        </form>

        {result && (
          <div className="mt-6 p-4 border rounded-lg bg-blue-50">
            <p className="font-medium text-gray-700 mb-2">Your Short URL:</p>
            <div className="flex items-center justify-between">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 font-semibold break-all"
              >
                {result.shortUrl}
              </a>
              <button
                onClick={() =>
                  navigator.clipboard.writeText(result.shortUrl)
                }
                className="px-3 py-1 text-sm bg-white border rounded-lg hover:bg-gray-100 transition"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
