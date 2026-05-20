import api from "../services/api";
import React, { useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import ForgotPasswordForm from "../components/ForgotPasswordForm";

const LoginForm = ({ onSwitch }) => {
  const [users, setUsers] = useState({ email: "", password: "" });
  const [passVisible, setPassVisible] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const navigate = useNavigate();

  // Clear any previous session/cookies
  const clearPreviousSession = async () => {
    try {
      await api.post("/auth/logout", {}, { withCredentials: true });
      sessionStorage.removeItem("name");
      sessionStorage.removeItem("role");
    } catch (error) {
      console.log("No previous session or server error:", error);
    }
  };

  const handleChange = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await clearPreviousSession();

    try {
      const res = await api.post("/auth/login", users, {
        withCredentials: true,
      });

      if (res.status === 200 || res.status === 201) {
        const { role: userRole, name: userName } = res.data.user;

        sessionStorage.setItem("role", userRole);
        sessionStorage.setItem("name", userName);

        toast.success(res.data.message);

        // Redirect

        setTimeout(() => {
          const role = res.data.user.role;
          if (role === "superadmin") {
            navigate("/super-admin");
          } else if (role === "admin") {
            navigate("/admin");
          } else {
            navigate("/"); // homepage for normal users
          }
        }, 2000);
      }
    } catch (error) {
      if (error.response) {
        const { status, data } = error.response;
        if ([400, 401, 403].includes(status)) {
          toast.warning(data.message);
        } else if (status === 500) {
          toast.error(data.message || "Internal Server Error");
        }
      } else {
        toast.error("Unable to login");
      }
    }
  };

  return (
    <div className="w-full max-w-md">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">Welcome Back</h1>
      <p className="text-gray-600 mb-6 text-center">
        Access your Diaspora Mapping System account and explore your network effortlessly.
      </p>
    <div className="bg-[#F0F8FF] flex items-center justify-center h-screen">
      <div className="flex flex-col items-center justify-center rounded bg-white pt-4 px-20 pb-20 shadow-lg">
        <ToastContainer autoClose={2000} />
        <h1 className="text-3xl mb-4">Login</h1>

        {!showForgotPassword ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-8 w-64">
            <input
              className="outline-none border border-black py-1 px-2"
              onChange={handleChange}
              name="email"
              value={users.email}
              type="email"
              placeholder="Email"
            />
            <div className="relative">
              <input
                className="outline-none border border-black py-1 px-2 w-full"
                onChange={handleChange}
                name="password"
                value={users.password}
                type={passVisible ? "text" : "password"}
                placeholder="Password"
              />
              <button
                className="absolute right-1 top-1"
                onClick={(e) => {
                  e.preventDefault();
                  setPassVisible(!passVisible);
                }}
                type="button"
              >
                {passVisible ? (
                  <VisibilityOffIcon fontSize="small" />
                ) : (
                  <VisibilityIcon fontSize="small" />
                )}
              </button>
            </div>

            <button
              type="submit"
              className="bg-primary p-2 text-white text-lg font-semibold"
            >
              Login
            </button>
            {/* Forgot Password toggle */}
            <div
              className="text-left text-sm cursor-pointer text-blue-500 hover:underline"
              onClick={() => setShowForgotPassword(true)}
            >
              Forgot my password?
            </div>
            <div className="px-4 text-center">
              <p className="mt-6 text-center text-gray-700">
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={onSwitch}
                  className="text-orange-600 font-semibold hover:underline"
                >
                  Sign up
                </button>
              </p>
            </div>
          </form>
        ) : (
          // Show ForgotPasswordForm inline
          <div className="pt-8 w-64">
            <ForgotPasswordForm onSuccess={() => setShowForgotPassword(false)} />
            <div
              className="text-center text-sm mt-2 cursor-pointer text-blue-500 hover:underline"
              onClick={() => setShowForgotPassword(false)}
            >
              Back to Login
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default LoginForm;