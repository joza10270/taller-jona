import { useState } from "react";

const AddEvent = ({ onAdd }) => {
    // Estado que guarda los valores de todos los campos del formulario
    const [formData, setFormData] = useState({
        title:'',       // Título del evento
        city:'',        // Ciudad del evento
        date:'',        // Fecha del evento
        venue:'',       // Sala o lugar del evento
        description:''  // Descripción del evento
    });

    // Función que se ejecuta cada vez que cambias un input
    const handleChange = (e) => {
        const { name, value } = e.target; // Extraemos el name y value del input que cambió

        // Actualizamos solo el campo que cambió dentro del objeto formData
        setFormData(prev => ({
            ...prev,        // Copiamos todos los valores anteriores
            [name]: value   // Actualizamos solo el campo que cambió
        }));
    };

    // Función que se ejecuta al hacer submit en el formulario
    const handleSubmit = (e) => {
        e.preventDefault(); // Evita que la página se recargue
        onAdd(formData);    // Llama a la función del padre enviando los datos actuales
        setFormData({       // Resetea el formulario a vacío después de enviar
            title:'',
            city:'',
            date:'',
            venue:'',
            description:''
        });
    };

    return (
        <div className="card p-4 mb-4 shadow-sm">
            <h4 className="mb-3">Añadir Nuevo Evento</h4>
            <form onSubmit={handleSubmit}>
                {/* Campo Título */}
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Título:</label>
                    <input 
                        type="text"
                        id="title"
                        name="title" 
                        value={formData.title} 
                        onChange={handleChange} 
                        placeholder="Título del evento"
                        className="form-control"
                        required
                    />
                </div>

                {/* Campo Ciudad */}
                <div className="mb-3">
                    <label htmlFor="city" className="form-label">Ciudad:</label>
                    <input 
                        type="text"
                        id="city"
                        name="city" 
                        value={formData.city} 
                        onChange={handleChange} 
                        placeholder="Ciudad"
                        className="form-control"
                        required
                    />
                </div>

                {/* Campo Fecha */}
                <div className="mb-3">
                    <label htmlFor="date" className="form-label">Fecha:</label>
                    <input 
                        type="date"
                        id="date"
                        name="date" 
                        value={formData.date} 
                        onChange={handleChange} 
                        className="form-control"
                        required
                    />
                </div>

                {/* Campo Sala */}
                <div className="mb-3">
                    <label htmlFor="venue" className="form-label">Sala / Recinto:</label>
                    <input 
                        type="text"
                        id="venue"
                        name="venue" 
                        value={formData.venue} 
                        onChange={handleChange} 
                        placeholder="Sala o recinto"
                        className="form-control"
                        required
                    />
                </div>

                {/* Campo Descripción */}
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Descripción:</label>
                    <textarea 
                        id="description"
                        name="description" 
                        value={formData.description} 
                        onChange={handleChange} 
                        placeholder="Descripción del evento"
                        className="form-control"
                        rows="3"
                    ></textarea>
                </div>

                {/* Botón para enviar el formulario */}
                <button 
                    type="submit"
                    className="btn btn-primary"
                >
                    Añadir Evento
                </button>
            </form>
        </div>
    )
}

export default AddEvent;
