const FilterProject = ({ projects, onFilter }) => {
  const types = ["Todos", ...new Set(projects.map(p => p.type))];
  const responsibles = ["Todos", ...new Set(projects.map(p => p.responsible))];

  const handleChange = e => {
    const { name, value } = e.target;
    onFilter({ [name]: value });
  };

  return (
    <div className="mb-3 d-flex gap-2">
      <select name="type" className="form-select" onChange={handleChange}>
        {types.map(type => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      <select name="responsible" className="form-select" onChange={handleChange}>
        {responsibles.map(res => (
          <option key={res} value={res}>{res}</option>
        ))}
      </select>
    </div>
  );
};

export default FilterProject;
