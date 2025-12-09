const SubprojectItem = ({ subproject }) => {
  return (
    <div className="card mb-2">
      <div className="card-body">
        <h6>{subproject.title}</h6>
        <p>Fechas: {subproject.startDate} - {subproject.endDate}</p>
        <p>Estado: {subproject.status}</p>
        <p>Responsable: {subproject.responsible}</p>
      </div>
    </div>
  );
};

export default SubprojectItem;
