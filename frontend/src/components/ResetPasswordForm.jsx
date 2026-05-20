import React, { useState } from "react";
import api from "../services/api";
import { toast, ToastContainer } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const ResetPasswordForm = () => {
  const { userId, token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const res = await api.post(
        `/auth/reset-password/${userId}/${token}`,
        { password },
        { withCredentials: true }
      );

      toast.success(res.data.message);
      setTimeout(() => navigate("/"), 2000); // redirect to login
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Unable to reset password");
      }
    }
  };

  return (
    <div className="flex flex-col gap-4 w-64">
      <ToastContainer autoClose={2000} />
      <input
        type="password"
        placeholder="New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="outline-none border border-black py-1 px-2"
      />
      <input
        type="password"
        placeholder="Confirm New Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        className="outline-none border border-black py-1 px-2"
      />
      <button
        onClick={handleSubmit}
        className="bg-primary p-2 text-white text-lg font-semibold"
      >
        Reset Password
      </button>
    </div>
  );
};

export default ResetPasswordForm;