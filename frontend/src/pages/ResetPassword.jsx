import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ResetPasswordForm from "../components/ResetPasswordForm";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  return (
    <div className="bg-[#F0F8FF] flex items-center justify-center h-screen">
      <div className="flex flex-col items-center justify-center rounded bg-white pt-4 px-20 pb-20 shadow-lg">
        <h1 className="text-2xl mb-6">Reset Password</h1>
        <ResetPasswordForm 
          token={token} 
          onSuccess={() => navigate("/")} // go back to login after success
        />
      </div>
    </div>
  );
};

export default ResetPassword;