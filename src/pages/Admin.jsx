import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [items, setItems] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("admin_token") || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) fetchList();
  }, [token]);

  const fetchList = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE}/api/v1/admin/list`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setItems(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch. Please login again.");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE}/api/v1/admin/login`,
        { username, password }
      );
      localStorage.setItem("admin_token", res.data.token);
      setToken(res.data.token);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE}/api/v1/admin/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchList();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto p-6">
        <h2 className="text-xl font-bold mb-4">Admin Login</h2>
        <form onSubmit={handleLogin} className="space-y-3">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Admin — All Shortened URLs</h1>
        <button
          onClick={() => {
            localStorage.removeItem("admin_token");
            setToken("");
          }}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Logout
        </button>
      </div>

      <table className="w-full mt-4 table-auto border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Short</th>
            <th className="border p-2">Long URL</th>
            <th className="border p-2">Visits</th>
            <th className="border p-2">Created</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it._id} className="border-t">
              <td className="p-2">
                <a
                  href={`${import.meta.env.VITE_FRONTEND_BASE}/${it.shortCode}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600"
                >
                  {it.shortCode}
                </a>
              </td>
              <td className="break-all p-2">{it.longUrl}</td>
              <td className="p-2 text-center">{it.visits}</td>
              <td className="p-2">
                {new Date(it.createdAt).toLocaleString()}
              </td>
              <td className="p-2 text-center">
                <button
                  onClick={() => handleDelete(it._id)}
                  className="px-2 py-1 border rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
