import React from "react";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, onApprove, onReject }) => {
  if (!projects || projects.length === 0) {
    return <p>No projects available</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map((proj) => (
        <ProjectCard
          key={proj._id}
          project={proj}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </div>
  );
};

export default ProjectList;