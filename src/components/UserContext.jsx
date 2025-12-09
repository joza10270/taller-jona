import { createContext, useState, useEffect } from "react";

// Creo el contexto vacio y lo llamo UserContext
export const UserContext = createContext();

export const UserProvider = ({ children }) => {

    const [user, setUser] = useState(null); 
    const [token, setToken] = useState(null);


    // TODO ESTO PERMITE RECORDAR EL USUARIO ANQUE SE RECARGUE
    useEffect(() => {
        // Miramos si el usuario esta guardado en el navegador
        const savedUser= localStorage.getItem("user");
        const savedToken= localStorage.getItem("token");

        // Si hay es true se pasa saved USER Y TOKEN a user y token
        if (savedUser && savedToken) {
            setUser(JSON.parse(savedUser));
            setToken(savedToken);
        }
    }, []);

    // Cuando hago login desde el login se guarda en en user y token
    // y el name es el token y en user todo el objeto es user
    const login = (userData) => {
        setUser(userData);
        setToken(userData.name);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", userData.name);

    };

    // Elimino en react el user y token y localstorage igual
    const logout = () => {
        setUser(null)
        setToken(null)
        localStorage.removeItem("user")
        localStorage.removeItem("token")
    };

    return (
        <UserContext.Provider value={{ user, token, login, logout }}>
            {children}
        </UserContext.Provider>
    );

}