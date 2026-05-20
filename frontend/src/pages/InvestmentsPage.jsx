import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Header from "../components/Header";
import api from "../services/api";

const InvestmentsPage = () => {
  const [investments, setInvestments] = useState([]);

  useEffect(() => {
    fetchInvestments();
  }, []);

  const fetchInvestments = async () => {
    try {
      const { data } = await api.get("/investments", {
        withCredentials: true, // automatically sends cookie
      });
      setInvestments(data.investments || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch investments");
    }
  };

  const addToMyInvestments = async (id) => {
    try {
      await api.post(`investments/${id}/add`, {}, {
        withCredentials: true, // automatically sends cookie
      });
      toast.success("Added to My Investments");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add investment");
    }
  };

  return (
    <div>
      <Header />
      <div className="p-6 mt-12">
        <h2 className="text-2xl font-bold mb-4">Investments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {investments.map((inv) => (
            <div key={inv._id} className="p-4 border rounded shadow">
              <h3 className="font-semibold">{inv.title}</h3>
              <p>{inv.description}</p>
              <p className="text-sm text-gray-500">Posted by: {inv.postedBy?.name}</p>
              <button
                onClick={() => addToMyInvestments(inv._id)}
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Add to My Investments
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InvestmentsPage;
