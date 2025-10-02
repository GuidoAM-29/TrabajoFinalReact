import React, { useState } from "react";
import { postData } from "../services/fetch";
import "../styles/Solicitar.css"

function Soliciar({id}) {
  const [direccion,setDireccion] = useState("")
  const [horario,setHorario] = useState("")
  const [cantidad,setCantidad] = useState("")
  const [notas,setNotas] = useState("")
  const [residuos,setResiduos] = useState("")

   function handleCheckboxChange(e) {
    const { name, checked } = e.target;
    if (checked) {
      setResiduos([...residuos, name]);
    } else {
      setResiduos(residuos.filter((item) => item !== name));
    }
  }

  async function agregarSolicitud(e) {
      e.preventDefault();
      const objSolicitud  = {
      direccion,
      horario,
      cantidad,
      notas,
      residuos,
      "idUsuario": id
       }
      try { 
         await postData("solicitudes", objSolicitud); 
        console.log(objSolicitud);
        
      await postData("solicitudes", objSolicitud);
      alert("Solicitud enviada correctamente");
    } catch (error) {
      console.error("Error al enviar solicitud:", error);332
      alert("Hubo un problema al enviar la solicitud");
    }
  }

  return (
    <div className="solicitud">
      <header>
        <nav className="navbar">
          <div className="logo">EcoCompost</div>
          <ul className="nav-links">
            <li>
              <a href="#">Dashboard</a>
            </li>
            <li>
              <a href="#">Centros</a>
            </li>
            <li>
              <a href="#">Recolección</a>
            </li>
            <li>
              <a href="#">Mapa</a>
            </li>
            <li>
              <a href="#">Foro</a>
            </li>
          </ul>
          <div className="user-icon">👤</div>
        </nav>
      </header>
      <h1>Solicitar Recolección</h1>
      <form>
        <label>Dirección de Recolección</label>
        <input
          type="text"
          id="direccion"
          onChange={(e)=>setDireccion(e.target.value)}
          name="direccion"
          placeholder="Ej. Calle 123, San José"
        ></input>
        <label >Horario</label>
        <input type="text" />
        <select onChange={(e)=>setHorario(e.target.value)}>
          <option>Mañana (8:00-12:00)</option>
          <option>Tarde (13:00-17:00)</option>
          
        </select>

        <fieldset  onChange={(e)=>setResiduos(e.target.value)}>
          <legend>Tipo de residuos</legend>
          <input type="checkbox" name="Frutas" id="frutas" /> frutas
          <input type="checkbox" name="verduras" id="verduras" />verduras
          <input type="checkbox" name="hojas" id="hojas" />hojas
          <input type="checkbox" name="residuos" id="residuos" />residuos
         
        </fieldset>

        <label >Cantidad Estimada (kg)</label>
        <input
          type="number"
          id="cantidad"
          name="cantidad"
          min="0"
          onChange={(e)=>setCantidad(e.target.value)}
          
        ></input>

        <label>Notas Adicionales</label>
        <textarea
          id="notas"
          name="notas"
          rows="3"
          placeholder="Escribe aquí..."
          onChange={(e)=>setNotas(e.target.value)}
        ></textarea>
        <button type="button" onClick={agregarSolicitud}>Enviar Solicitud</button>

    
      </form>
    </div>
  );
}

export default Soliciar;
