import { useState, useContext } from "react";
import { UserContext } from "./UserContext";

const Register = ({ onSwitch }) => {
  const { login } = useContext(UserContext);
  const [form, setForm] = useState({ name: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users?name=${form.name}`);
      const users = await res.json();

      if (users.length > 0) {
        setError("El usuario ya existe");
        return;
      }

      // Crear nuevo usuario
      const createRes = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const newUser = await createRes.json();
      setSuccess("Usuario creado correctamente!");
      login(newUser);
    } catch (err) {
      console.error(err);
      setError("Error conectando con la API");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Registro</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" name="name" placeholder="Usuario" 
          value={form.name} onChange={handleChange} className="form-control mb-2" required
        />
        <input 
          type="password" name="password" placeholder="Contraseña" 
          value={form.password} onChange={handleChange} className="form-control mb-2" required
        />
        <button className="btn btn-primary">Registrar</button>
        <button type="button" className="btn btn-link" onClick={onSwitch}>Login</button>
      </form>
    </div>
  );
};


export default Register;
