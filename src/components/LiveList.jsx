import React, { useState, useEffect } from 'react';
import Live from './Live';
import AddEvent from './AddEvent';

const LiveList = () => {

    // Estado que guarda todos los eventos actuales
    const [events, setEvents] = useState([]); // Inicial vacío, lo cargamos desde la API
    const [loading, setLoading] = useState(true); // Estado para mostrar loading

    // -------------------------------
    // useEffect para cargar datos desde la API al montar
    // -------------------------------
    useEffect(() => {
        const loadEvents = async () => {
            setLoading(true); // Iniciamos loading
            try {
                // Fetch a la API
                const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/events`);
                const data = await res.json(); // Convertimos a JSON
                setEvents(data); // Actualizamos el estado con los eventos
            } catch (error) {
                console.error("Error cargando los eventos", error);
            }
            setLoading(false); // Terminamos loading
        };
        loadEvents();
    }, []); // [] → solo se ejecuta al montar el componente



    // -------------------------------
    // Función para borrar un evento
    // -------------------------------
    const handleDelete = (id) => {
      try {
        fetch(`${import.meta.env.VITE_API_BASE_URL}/events/${id}`, {
          method: "DELETE",
        });
        // Filtra todos los eventos excepto el que tenga el id pasado
        setEvents(events.filter(event => event.id !== id));

      } catch (error){
        console.error("Error cargando eventos")
      }
        
    };



    // -------------------------------
    // Función para añadir un evento nuevo
    // -------------------------------
    const handleAdd = async (newEvent) => {

      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/events`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(newEvent)
        });

        const createdEvent = await res.json();
        setEvents([...events, createdEvent]); 

      } catch (error) {
        console.error("Error al crear evento")
      }
    };

    // -------------------------------
    // Función para actualizar un evento existente
    // -------------------------------
    const handleUpdate = async (updatedData) => {

        try {
          const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/events/${updatedData.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
          body: JSON.stringify(updatedData)
          });

          const saveEvent = await res.json();
          setEvents(prev =>
              prev.map(event =>
                  event.id === saveEvent.id ? saveEvent : event
              )
          );

        } catch (error) {
          console.error("Error en la actualizacion")
        }


    };

    return (
        <div>
            <h2>Esdeveniments en Viu</h2>

            {/* Formulario para añadir nuevos eventos */}
            <AddEvent onAdd={handleAdd} />

            <div>
                {/* Muestra un mensaje mientras se cargan los datos */}
                {loading ? (
                    <p>Cargando eventos...</p>
                ) : (
                    // Mapea todos los eventos actuales y los muestra con <Live />
                    events.map(event => (
                        <Live 
                            key={event.id}         // React necesita un key único para cada elemento
                            event={event}          // Pasamos los datos del evento
                            onDelete={handleDelete} // Pasamos la función de borrado
                            onUpdate={handleUpdate} 
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default LiveList;
