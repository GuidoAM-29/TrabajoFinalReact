import React, { useState } from "react";
import "../styles/Login.css";
import { getData } from "../services/fetch";
import { useNavigate } from "react-router-dom";

function Login() {
  const [correoUsuario, setCorreoUsuario] = useState("");
  const [claveUsuario, setClaveUsuario] = useState("");
  const navigate = useNavigate();

  async function validarUsuario() {
    const usuariosRegistrados = await getData("usuarios");

    const usuarioValido = usuariosRegistrados.find(
      (usuario) =>
        usuario.correo === correoUsuario && usuario.contraseña === claveUsuario
    );

    if (usuarioValido) {
      console.log("Usuario Valido. Te damos la bienvenida!");
      navigate("/main"); 
      return true;
    } else {
      console.log("Usuario no válido. Verifica tu info e inténtalo de nuevo");
      return false;
    }
  }

  return (
    <div className="login-page">
      <div>
        <header className="encabezado">
          <h2>¡Bienvenido de Vuelta!</h2>
        </header>
        <input
          className="correo"
          type="email"
          name="correo"
          placeholder="Correo Electronico"
          required
          onChange={(e) => setCorreoUsuario(e.target.value)}
        />
        <input
          className="Password"
          type="password"
          name="contraseña"
          placeholder="Contraseña"
          required
          onChange={(e) => setClaveUsuario(e.target.value)}
        />
        <button type="button" onClick={validarUsuario}>
          Iniciar Sesión
        </button>
        <button type="button" onClick={() => navigate("/registro")}>
          ¿No tienes una cuenta? ¡Click aqui para crearla!
        </button>
      </div>
    </div>
  );
}

export default Login;
