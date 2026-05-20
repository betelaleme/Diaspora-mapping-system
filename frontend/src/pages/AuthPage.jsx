import React, { useState } from "react";
import backgroundImg from "../assets/login-bg-image.jpg";
import SignupForm from "../components/SignupForm";
import LoginForm from "../components/LoginForm";
import Header from "../components/Header";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  // Left Panel Content
  const infoText = isLogin
    ? {
        heading: "Why DMS?",
        paragraphs: [
          "Track diaspora communities around the globe. Discover opportunities, connect with like-minded individuals, and grow your network effortlessly.",
          "DMS helps you make informed decisions, find support, and engage with your community like never before."
        ]
      }
    : {
        heading: "Join DMS Today!",
        paragraphs: [
          "Create your account and start exploring diaspora networks worldwide.",
          "Connect, contribute, and expand your reach with DMS."
        ]
      };

  return (
    <div>
      <Header />
      <div className="h-screen flex flex-col md:flex-row overflow-hidden">
        {/* Left Info Panel */}
        <div
          className="hidden md:flex relative w-1/2 h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImg})` }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-65"></div>

          {/* Text Content */}
          <div className="relative z-10 w-full h-full flex flex-col justify-center items-start px-12 md:px-20 text-gray-100">
            <h2 className="text-5xl font-extrabold mb-6 leading-tight">
              {infoText.heading}
            </h2>
            {infoText.paragraphs.map((p, i) => (
              <p
                key={i}
                className="mb-4 text-lg md:text-xl font-semibold leading-relaxed"
              >
                {p}
              </p>
            ))}
          </div>
        </div>


        {/* Right Form Panel */}
        <div className="w-full md:w-1/2 h-full flex flex-col justify-center items-center bg-white p-8 md:p-16">
          {isLogin ? (
            <LoginForm onSwitch={() => setIsLogin(false)} />
          ) : (
            <SignupForm onSwitch={() => setIsLogin(true)} />
          )}
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-[#02182F] text-white text-center py-6">
        <p>&copy; {new Date().getFullYear()} DMS. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AuthPage;