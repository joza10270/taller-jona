import { useState } from "react";
import SubprojectList from "./SubprojectList";

const ProjectItem = ({ project }) => {
  const [showSubprojects, setShowSubprojects] = useState(false);

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{project.title}</h5>
        <p className="card-text">{project.description}</p>
        <p className="card-text">
          <small className="text-muted">
            Tipo: {project.type} | Responsable: {project.responsible} | {project.startDate} - {project.endDate}
          </small>
        </p>
        <button className="btn btn-sm btn-primary" onClick={() => setShowSubprojects(!showSubprojects)}>
          {showSubprojects ? "Ocultar Subproyectos" : "Ver Subproyectos"}
        </button>

        {showSubprojects && <SubprojectList subprojects={project.subprojects} />}
      </div>
    </div>
  );
};

export default ProjectItem;
