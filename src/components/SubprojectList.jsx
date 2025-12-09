import SubprojectItem from "./SubprojectItem";

const SubprojectList = ({ subprojects }) => {
  if (!subprojects || subprojects.length === 0) {
    return <p className="mt-2">No hay subproyectos</p>;
  }

  return (
    <div className="mt-2 ms-3">
      {subprojects.map(sp => (
        <SubprojectItem key={sp.id} subproject={sp} />
      ))}
    </div>
  );
};

export default SubprojectList;
