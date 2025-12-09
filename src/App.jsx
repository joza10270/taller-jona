import { useContext, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { UserContext } from "./components/UserContext";


import About from "./components/About"
import Header from "./components/Header"
import Footer from "./components/Footer"
import LiveList from "./components/LiveList"
// import AddEvent from "./components/AddEvent"
import Inici from "./components/Inici"

import Login from "./components/Login";
import Register from "./components/Register";

import ProjectList from "./components/ProjectList";

function App() {

    const { token, user, logout } = useContext(UserContext);
    const [showRegister, setShowRegister] = useState(false);

    if (!token){
      return showRegister ? 
        <Register onSwitch={() => setShowRegister(false)} /> :
        <Login onSwitch={() => setShowRegister(true)} />;
    }
    
  return (
    <>
      <Header />
      <div className="container mt-3">
        <p>Bienvenido, {user.name} <button className="btn btn-sm btn-danger" onClick={logout}>Logout</button></p>
      </div>

      <Routes>
        <Route path="/" element={<Inici />} />
        <Route path="/events" element={<LiveList />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<ProjectList />} />
      </Routes>

      <Footer />
    </>
  );
}
export default App