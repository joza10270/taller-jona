import React, { useState } from "react";

const EditEvent = ({ event, onCancel, onUpdate }) => {
  // Estado local para editar el evento
  const [form, setForm] = useState({
    title: event.title,
    city: event.city,
    date: event.date,
    venue: event.venue,
    description: event.description,
    id: event.id, // Necesario para identificar el evento al actualizar
  });

  // Maneja cambios en inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Maneja submit del formulario
  const handleSubmit = (e) => {
    e.preventDefault();          // Evitamos recarga
    onUpdate && onUpdate(form);  // Enviamos datos al componente padre Live y del live al listlive
  };

  return (
    <form onSubmit={handleSubmit} className="border p-3 mt-3 bg-light">
      <h5>Editar Evento</h5>

      <div className="mb-2">
        <label>Título</label>
        <input 
          name="title" 
          value={form.title} 
          onChange={handleChange} 
          className="form-control" 
        />
      </div>

      <div className="mb-2">
        <label>Ciudad</label>
        <input 
          name="city" 
          value={form.city} 
          onChange={handleChange} 
          className="form-control" 
        />
      </div>

      <div className="mb-2">
        <label>Fecha</label>
        <input 
          name="date" 
          value={form.date} 
          onChange={handleChange} 
          className="form-control" 
        />
      </div>

      <div className="mb-2">
        <label>Sala</label>
        <input 
          name="venue" 
          value={form.venue} 
          onChange={handleChange} 
          className="form-control" 
        />
      </div>

      <div className="mb-2">
        <label>Descripción</label>
        <textarea 
          name="description" 
          value={form.description} 
          onChange={handleChange} 
          className="form-control" 
        />
      </div>

      <div className="mt-2">
        <button className="btn btn-success me-2" type="submit">Guardar</button>
        <button className="btn btn-secondary" type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
};

export default EditEvent;
