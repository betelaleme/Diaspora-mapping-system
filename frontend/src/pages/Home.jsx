import React from "react";
import Header from "../components/Header";
import aboutImage from "../assets/about.jpg";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { HiArrowNarrowRight } from "react-icons/hi";

const Home = () => {
  return (
    <div className="bg-background min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="text-center pt-32 pb-16 hero-bg-image text-white">
        <h1 className="text-4xl font-bold mb-4">Welcome to DMS</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Manage your investments, track your progress, and grow your portfolio with ease.
        </p>
        <button className="mt-6 bg-orange-400 text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#f97416d2]">
          Get Started
        </button>
      </section>

      {/* Quick Stats Section */}
      <section className="py-12 px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-2xl font-bold">1200+</h2>
          <p className="text-gray-600">Users</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-2xl font-bold">$85,000</h2>
          <p className="text-gray-600">Investments</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-2xl font-bold">15%</h2>
          <p className="text-gray-600">Growth Rate</p>
        </div>
      </section>

      {/* Latest Investments Section */}
      <section className="py-12 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-8">Latest Investments</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-lg p-6 transform transition-all duration-300 hover:-translate-y-3 hover:bg-orange-400 hover:text-white cursor-pointer">
            <h3 className="font-bold text-xl mb-2">Real Estate Fund</h3>
            <p className="text-gray-600">Invest in premium real estate projects with great ROI.</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 transform transition-all duration-300 hover:-translate-y-3 hover:bg-orange-400 hover:text-white cursor-pointer">
            <h3 className="font-bold text-xl mb-2">Tech Startups</h3>
            <p className="text-gray-600">Support innovative tech companies and grow with them.</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 transform transition-all duration-300 hover:-translate-y-3 hover:bg-orange-400 hover:text-white cursor-pointer">
            <h3 className="font-bold text-xl mb-2">Renewable Energy</h3>
            <p className="text-gray-600">Invest in sustainable energy projects for a greener future.</p>
          </div>
        </div>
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


      {/* About DMS Section */}
      <section className="py-12 px-6 md:px-20 bg-white">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Left: Text */}
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-4">About DMS</h2>
            <p className="text-gray-700 mb-4">
              DMS (Diaspora Mapping System) is dedicated to helping users manage their investments efficiently. 
              Our platform provides easy tracking, insightful analytics, and seamless access to global investment opportunities.
            </p>
            <p className="text-gray-700">
              Our mission is to empower individuals and families to grow their wealth securely and transparently.
            </p>
          </div>

          {/* Right: Image */}
          <div className="md:w-1/2">
            <img src={aboutImage} alt="About DMS" className="rounded-lg shadow-lg w-full" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-6 md:px-20 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <p>Email: info@dms.com</p>
          <p>Phone: +251 91 234 5678</p>
          <p>Address: 12 Abadir Street, Dire Dawa, Ethiopia</p>

          {/* Social Media Icons */}
          <div className="flex justify-center gap-6 mt-4 text-2xl text-[#02182F]">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400"
            >
              <FaTwitter />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#02182F] text-white text-center py-6">
        <p>&copy; {new Date().getFullYear()} DMS. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;