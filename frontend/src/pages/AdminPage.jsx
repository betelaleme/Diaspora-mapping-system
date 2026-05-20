// src/pages AdminPage.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

const AdminPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [myInvestments, setMyInvestments] = useState([]);

  useEffect(() => {
    fetchMyInvestments();
  }, []);

  const fetchMyInvestments = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.get("/investments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Filter only investments posted by this admin
      const myPosts = data.filter((inv) => inv.postedBy?._id === JSON.parse(localStorage.getItem("user"))._id);
      setMyInvestments(myPosts);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch your investments");
    }
  };

  const postInvestment = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await api.post(
        "/investments",
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Investment posted, waiting for approval");
      setTitle("");
      setDescription("");
      fetchMyInvestments();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to post investment");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Organization Dashboard</h2>

      <form onSubmit={postInvestment} className="mb-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Investment Title"
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <button disabled={loading} type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          {loading ? "Posting..." : "Post Investment"}
        </button>
      </form>

      <h3 className="text-xl font-semibold mb-2">My Investments</h3>
      {myInvestments.length === 0 ? (
        <p>You haven't posted any investments yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myInvestments.map((inv) => (
            <div key={inv._id} className="p-4 border rounded shadow">
              <h4 className="font-semibold">{inv.title}</h4>
              <p>{inv.description}</p>
              <p className="text-sm text-gray-500">
                Status: {inv.approved ? "Approved" : "Pending Approval"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPage;
