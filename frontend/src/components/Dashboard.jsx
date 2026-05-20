import React from "react";
import { Link } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import AddIcon from "@mui/icons-material/Add";
import TableViewIcon from "@mui/icons-material/TableView";
import BookIcon from "@mui/icons-material/Book";
import PersonIcon from "@mui/icons-material/Person";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import { useAuth } from "../contexts/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  if (!user) return null; // or redirect to login

  const menuItems = [
    { label: "Monitor Profile", icon: <AssignmentIndIcon />, to: "profile" },
    { label: "Organization", icon: <AddIcon />, to: "organization" },
    { label: "Manage Project", icon: <TableViewIcon />, to: "manage-projects" },
    { label: "Participation", icon: <BookIcon />, to: "" },
    { label: "Account", icon: <PersonIcon />, to: "accounts" },
  ];

  // Add map link only for admins and super-admins
  if (["admin", "super-admin"].includes(user.role)) {
    menuItems.push({
      label: "Diaspora Map",
      icon: <TableViewIcon />,
      to: "/map",
    });
  }

  return (
    <div className="flex flex-col justify-between bg-primary h-screen w-52 text-white">
      <div>
        <div className="flex items-center justify-center p-5 bg-primary">
          <h1 className="font-bold text-2xl">
            <Link to="/">{/* Logo */}DMS</Link>
          </h1>
        </div>

        <div className="flex flex-col p-4 gap-1 text-lg">
          {menuItems.map((item, idx) => (
            <h1 key={idx} className="hover:bg-white hover:text-text p-2">
              <Link to={item.to}>
                {item.icon} {item.label}
              </Link>
            </h1>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center mb-5">
        <span>{user.name}</span>
        <button onClick={logout} className="hover:bg-white hover:text-text px-3 mt-2">
          <LogoutIcon />
        </button>
      </div>
    </div>
  );
};

export default Dashboard;