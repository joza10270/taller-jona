import React, { useState } from "react";
import EditEvent from "./EditEvent";

const Live = ({ event, onDelete, onUpdate }) => {
  // Estado para expandir la vista de detalles
  const [isExpanded, setIsExpanded] = useState(false);

  // Estado para mostrar el formulario de edición
  const [isEditing, setIsEditing] = useState(false);

  // Método intermedio que cierra el formulario y llama al padre
  const onUpdate2 = (updatedData) => {
    setIsEditing(false);           // Cerramos el formulario
    onUpdate && onUpdate(updatedData); // Llamamos a LiveList para actualizar
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        {/* Información básica */}
        <p><strong>Título: </strong>{event.title}</p>
        <p><strong>Ciudad: </strong>{event.city} - {event.date}</p>

        {/* Botones de acción */}
        <div className="mb-2">
          <button 
            className="btn btn-info me-2"
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Cerrar' : 'Ver ficha'}
          </button>

          <button 
            className="btn btn-warning me-2"
            type="button"
            onClick={() => setIsEditing(true)}
          >
            Editar
          </button>

          <button 
            className="btn btn-danger"
            type="button"
            onClick={() => onDelete && onDelete(event.id)}
          >
            Eliminar
          </button>
        </div>

        {/* Detalles del evento */}
        {isExpanded && (
          <div className="card mt-2">
            {event.image && (
              <img 
                src={event.image} 
                alt={event.title} 
                className="card-img-top" 
                style={{ maxHeight: '300px', objectFit: 'cover' }} 
              />
            )}
            <div className="card-body">
              <h5 className="card-title">{event.title}</h5>
              <h6 className="card-subtitle mb-2 text-muted">{event.city}</h6>
              <p className="card-text">
                <strong>Fecha:</strong> {event.date} <br />
                <strong>Recinto:</strong> {event.venue} <br />
                {event.description && (
                  <>
                    <strong>Descripción:</strong> {event.description}
                  </>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Formulario de edición  es los props que le mando */}
        {isEditing && (
          <EditEvent
            event={event}
            onCancel={() => setIsEditing(false)}
            onUpdate={onUpdate2}
          />
        )}
      </div>
    </div>
  );
};

export default Live;
