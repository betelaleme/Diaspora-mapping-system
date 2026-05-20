import React from "react";

const ProjectCard = ({ project, onApprove, onReject }) => {
  return (
    <div className="p-4 border rounded shadow">
      <h4 className="font-semibold">{project.title}</h4>
      <p>{project.description}</p>
      <p className="text-sm text-gray-500">
        Posted by: {project.postedBy?.name || "Unknown"}
      </p>
      <p className="text-sm text-gray-500">
        Status: {project.approved ? "Approved" : "Pending"}
      </p>
      {!project.approved && (
        <div className="mt-2 flex gap-2">
          <button
            onClick={() => onApprove(project._id)}
            className="px-3 py-1 bg-green-600 text-white rounded"
          >
            Approve
          </button>
          <button
            onClick={() => onReject(project._id)}
            className="px-3 py-1 bg-red-600 text-white rounded"
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;