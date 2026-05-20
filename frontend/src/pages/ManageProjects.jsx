import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import api from "../services/api";
import ProjectList from "../components/ProjectList";
import { useNavigate } from "react-router-dom";

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [filterStatus, setFilterStatus] = useState("all"); // all | pending | approved
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in by calling /me endpoint
    const checkLogin = async () => {
      try {
        const res = await api.get("/auth/me"); // cookie will be sent automatically
        if (!res.data.user) throw new Error("Not logged in");
        fetchProjects();
      } catch (err) {
        toast.error("Please login first");
        navigate("/auth-page");
      }
    };

    checkLogin();
  }, [navigate]);

  const fetchProjects = async () => {
    try {
      const { data } = await api.get("/investments"); // cookie sent automatically
      setProjects(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch investments");
    }
  };

  const approveProject = async (id) => {
    try {
      await api.patch(`/investments/${id}/approve`); // cookie sent automatically
      toast.success("Project approved!");
      fetchProjects();
    } catch (err) {
      console.error(err);
      toast.error("Failed to approve project");
    }
  };

  const rejectProject = async (id) => {
    try {
      await api.patch(`/investments/${id}/reject`); // cookie sent automatically
      toast.success("Project rejected");
      fetchProjects();
    } catch (err) {
      console.error(err);
      toast.error("Failed to reject project");
    }
  };

  // Filter projects based on selected status
  const filteredProjects = projects.filter((proj) => {
    if (filterStatus === "all") return true;
    if (filterStatus === "pending") return !proj.approved;
    if (filterStatus === "approved") return proj.approved;
    return true;
  });

  return (
    <div className="p-6">
      <ToastContainer />
      <h2 className="text-2xl font-bold mb-4">Manage Projects</h2>

      {/* Status Filter Dropdown */}
      <div className="mb-4">
        <label className="mr-2 font-semibold">Filter by Status:</label>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
        </select>
      </div>

      <ProjectList
        projects={filteredProjects}
        onApprove={approveProject}
        onReject={rejectProject}
      />
    </div>
  );
};

export default ManageProjects;