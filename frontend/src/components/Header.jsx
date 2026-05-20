import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useAuth } from "../contexts/AuthContext";
import { toast, ToastContainer } from "react-toastify";

const Header = () => {
  const { user, logout } = useAuth();
  const [openMenu, setOpenMenu] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleMenu = () => setOpenMenu(!openMenu);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll >= document.body.scrollHeight - window.innerHeight) {
        setShowHeader(true);
      } else if (currentScroll < lastScrollY) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
      }
      setLastScrollY(currentScroll);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Common navigation links
  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Project", to: "/investments" },
    { label: "My Investment", to: "/my-investments" },
    { label: "Profile", to: "/profile" },
  ];

  // Add role-specific links
  if (user && ["admin", "super-admin"].includes(user.role)) {
    navLinks.push({ label: "Diaspora Map", to: "/map" });
  }

  return (
    <div
      className={`bg-primary text-white fixed w-full top-0 left-0 z-50 shadow-md transform transition-transform duration-500 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between py-5 px-6">
        <Link to="/">
          <h1 className="text-2xl font-bold">DMS</h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:gap-10">
          {navLinks.map((link, idx) => (
            <Link key={idx} to={link.to} className="hover:text-gray-300">
              {link.label}
            </Link>
          ))}

          {user ? (
            <div className="flex items-center gap-2">
              <AccountCircleIcon fontSize="large" />
              <span>{user.name}</span>
              <button onClick={logout} className="hover:text-gray-300">
                <LogoutIcon /> Logout
              </button>
            </div>
          ) : (
            <Link to="/auth-page" className="hover:text-gray-300">
              Join Us
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={handleMenu}>{openMenu ? <CloseIcon /> : <MenuIcon />}</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="flex flex-col items-center justify-center gap-6 py-10 bg-primary md:hidden text-white bg-opacity-90">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              to={link.to}
              className="text-xl hover:text-gray-300 w-full text-center border-b border-gray-400 pb-2"
              onClick={() => setOpenMenu(false)}
            >
              {link.label}
            </Link>
          ))}

          {user ? (
            <div className="flex flex-col items-center gap-2">
              <AccountCircleIcon fontSize="large" />
              <span>{user.name}</span>
              <button onClick={logout} className="text-base underline hover:text-gray-300">
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/auth-page"
              className="flex items-center gap-1 text-xl hover:text-gray-300"
              onClick={() => setOpenMenu(false)}
            >
              Join Us
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default Header;