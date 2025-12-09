import { useState, useContext } from "react";
import { UserContext } from "./UserContext";

const Login = ({ onSwitch }) => {
    // Llamo al UserContext y cojo el login
    const { login } = useContext(UserContext);
    
    // Formulario de login
    const [form, setForm] = useState({
        name:"",
        password:""
    });

    // El error semuestra si hay algu error
    const [error, setError] = useState("");

    // Cada vez que se escribe en un input actualizo el form
    const handleChange = e => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev, 
            [name]: value
        }));
    };

    // Enviar el formulario
    const handleSubmit = async e => {
        e.preventDefault();
        setError("");

        try {
            // Busco en /users el usuario por nombre
            const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users?name=${form.name}`);
            const users = await res.json();

            // Si no existe o la contraseña no coincide ERROR
            if (users.length === 0 || users[0].password !== form.password) {
                setError("Usuario o contraseña incorrectos");
            } else {
                // Si es correcto hago login
                login(users[0]);
            }

        } catch (err) {
            console.error(err);
            setError("Error encontrado con la API");
        }
    };

    return (
        <div className="container mt-5">
            <h2>Login</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Usuario" 
                    value={form.name} 
                    onChange={handleChange} 
                    className="form-control mb-2" 
                    required
                />

                <input 
                    type="password" 
                    name="password" 
                    placeholder="Contraseña" 
                    value={form.password} 
                    onChange={handleChange} 
                    className="form-control mb-2" 
                    required
                />

                <button className="btn btn-primary">Entrar</button>

                <button 
                    type="button" 
                    className="btn btn-link" 
                    onClick={onSwitch}
                >
                    Registrar
                </button>
            </form>
        </div>
    );
};

export default Login;
