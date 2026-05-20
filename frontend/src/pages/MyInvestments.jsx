// src/pages/MyInvestments.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Header from "../components/Header";
import { HiArrowNarrowRight } from "react-icons/hi";
import api from "../services/api";

const MyInvestments = () => {
  const [myInvestments, setMyInvestments] = useState([]);
  const [latestInvestments, setLatestInvestments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyInvestments();
    fetchLatestInvestments();
  }, []);

  // Fetch logged-in user's investments
  const fetchMyInvestments = async () => {
    try {
      const res = await api.get("/auth/me", { withCredentials: true });
      setMyInvestments(res.data.user.myInvestments || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch your investments");
      setMyInvestments([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch latest investments from backend
  const fetchLatestInvestments = async () => {
    try {
      const res = await api.get("/investments"); // create this endpoint
      setLatestInvestments(res.data.investments);
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <div>
      <Header />
      <div className="p-6 mt-16">
        <h2 className="text-2xl font-bold mb-4">My Investments</h2>

        {loading ? (
          <p>Loading...</p>
        ) : myInvestments.length === 0 ? (
          <p>
            You haven't added any investments yet.{" "}
            <a href="/investments" className="text-blue-600 underline">
              Explore Investments
            </a>
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myInvestments.map((inv) => (
              <div key={inv._id} className="p-4 border rounded shadow">
                <h3 className="font-semibold text-lg mb-1">{inv.title}</h3>
                <p className="text-gray-700 mb-1">{inv.description}</p>
                <p className="text-sm text-gray-500">
                  Posted by: {inv.postedBy?.name || "Unknown"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Latest Investments Section */}
      <section className="py-12 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-8">Latest Investments</h2>
        {latestInvestments.length === 0 ? (
          <p className="text-center">No latest investments available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestInvestments.map((inv) => (
              <div
                key={inv._id}
                className="bg-white shadow rounded-lg p-6 transform transition-all duration-300 hover:-translate-y-3 hover:bg-orange-400 hover:text-white cursor-pointer"
              >
                <h3 className="font-bold text-xl mb-2">{inv.title}</h3>
                <p className="text-gray-600">{inv.description}</p>
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-start mt-8">
          <a
            href="/investments"
            className="flex items-center gap-2 bg-orange-400 text-white font-semibold px-4 py-3 rounded-lg shadow hover:bg-[#f97416d2] transition-all duration-300"
          >
            <span>Explore</span>
            <HiArrowNarrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default MyInvestments;
