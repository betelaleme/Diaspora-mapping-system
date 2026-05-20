import React from "react";
import { Link } from "react-router-dom";

const CheckEmail = () => {
  return (
    <div className="bg-[#F0F8FF] flex items-center justify-center h-screen">
      <div className="flex flex-col items-center justify-center rounded bg-white p-10 shadow-lg">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Check your email</h1>
        <p className="text-gray-600 text-center max-w-md mb-6">
          We've sent you a verification link. Please check your inbox (and spam folder). 
          Once you verify your email, you can log in to your account.
        </p>
        <Link
          to="/"
          className="bg-primary text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default CheckEmail;
