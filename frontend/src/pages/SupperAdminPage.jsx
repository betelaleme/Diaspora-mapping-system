import React from "react";
import { Outlet } from "react-router-dom";
import Dashboard from "../components/Dashboard";


const SupperAdminPage = () => {  
  return (
    <div className="flex flex-row h-screen justify-start">
      <div className="w-52">
        <Dashboard />
      </div>
      <div className=" w-full p-6 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default SupperAdminPage;
