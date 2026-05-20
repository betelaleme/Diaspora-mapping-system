import React, { useState } from "react";
import api from "../services/api";
import { toast, ToastContainer } from "react-toastify";

const ForgotPasswordForm = ({ onSuccess }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(
        "/auth/forgot-password",
        { email },
        { withCredentials: true }
      );
      toast.success(res.data.message);
      if (onSuccess) onSuccess(); // optional callback after success
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Unable to send reset email");
      }
    }
  };

  return (
    <div className="flex flex-col gap-4 w-64">
      <ToastContainer autoClose={2000} />
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="outline-none border border-black py-1 px-2"
      />
      <button
        onClick={handleSubmit}
        className="bg-primary p-2 text-white text-sm font-semibold"
      >
        Send Reset Link
      </button>
    </div>
  );
};

export default ForgotPasswordForm;