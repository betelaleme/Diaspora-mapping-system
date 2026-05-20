import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const VerifyEmail = () => {
  const { id, token } = useParams();
  const [message, setMessage] = useState("Verifying...");
  const navigate = useNavigate();
  console.log("VerifyEmail params:", id, token);


  useEffect(() => {
    if (!id || !token) return;

    const verify = async () => {
      try {
        const res = await api.get(
          `/auth/verify-email/${id}/${encodeURIComponent(token)}`,
          { withCredentials: true }
        );
        console.log("API response:", res);
        // Show success message
        setMessage(res.data.message);

        // Redirect to fill-form page after short delay
        setTimeout(() => {
          navigate(`/fill-form/${id}/${token}`);
        }, 2000); // 2 seconds so user can see message
      } catch (error) {
        console.error("API error:", error);
        if (error.response) {
          console.log("Error data:", error.response.data);
          setMessage(error.response.data.message);
        } else {
          setMessage("Something went wrong. Please try again.");
        }
      }
    };

    verify();
  }, [id, token]);


  return (
    <div className="bg-[#F0F8FF] flex items-center justify-center h-screen">
      <div className="bg-white p-10 rounded shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-4">{message}</h1>
        <Link
          to="/"
          className="bg-primary text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition"
        >
          Go to Home page
        </Link>
      </div>
    </div>
  );
};

export default VerifyEmail;
