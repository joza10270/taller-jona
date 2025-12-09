import { useEffect, useState } from "react";
import ProjectItem from "./ProjectItem";
import FilterProject from "./FilterProject";

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ type: "Todos", responsible: "Todos" });

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/projects`)
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setFiltered(data);
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    let temp = [...projects];

    if (filters.type !== "Todos") {
      temp = temp.filter(p => p.type === filters.type);
    }

    if (filters.responsible !== "Todos") {
      temp = temp.filter(p => p.responsible === filters.responsible);
    }

    setFiltered(temp);
  }, [filters, projects]);

  const handleFilter = newFilter => {
    setFilters(prev => ({ ...prev, ...newFilter }));
  };

  return (
    <div className="container mt-4">
      <h2>Proyectos</h2>
      <FilterProject projects={projects} onFilter={handleFilter} />
      {filtered.map(project => (
        <ProjectItem key={project.id} project={project} />
      ))}
      {filtered.length === 0 && <p>No se encontraron proyectos.</p>}
    </div>
  );
};

export default ProjectList;
