import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getData } from "../services/fetch";
import "../styles/Main.css";

function Main() {
  const [kgCompostados, setKgCompostados] = useState(0);
  const [miembrosComunidad, setMiembrosComunidad] = useState(0);
  const [recolecciones, setRecolecciones] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const usuarios = await getData("usuarios");
        const solicitudes = await getData("solicitudes");

        setMiembrosComunidad(usuarios.length);
        setRecolecciones(solicitudes.length);

        // Sumar la cantidad de kg compostados de las solicitudes
        const totalKg = solicitudes.reduce((acc, solicitud) => {
          return acc + (parseFloat(solicitud.cantidad) || 0);
        }, 0);
        setKgCompostados(totalKg.toFixed(1));
      } catch (error) {
        console.error("Error al obtener datos:", error);
      }
    }
    fetchData();
  }, []);

  function handleSolicitarClick() {
    navigate("/solicitud");
  }

  return (
    <div className="main-container">
      <h1>¡Bienvenido a EcoCompost!</h1>
      <p>Gestiona tus residuos orgánicos de manera sostenible</p>

      <div className="stats-container">
        <div className="stat-card green">
          <div className="icon">♻️</div>
          <div className="stat-info">
            <p>Kg Compostados</p>
            <h2>{kgCompostados}</h2>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="icon">🚚</div>
          <div className="stat-info">
            <p>Recolecciones</p>
            <h2>{recolecciones}</h2>
          </div>
        </div>
        <div className="stat-card yellow">
          <div className="icon">🍃</div>
          <div className="stat-info">
            <p>CO₂ Ahorrado</p>
            <h2>{(kgCompostados * 0.5).toFixed(1)} kg</h2>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="icon">👥</div>
          <div className="stat-info">
            <p>Comunidad</p>
            <h2>{miembrosComunidad.toLocaleString()}</h2>
          </div>
        </div>
      </div>

      <div className="actions-container">
        <button className="btn-solicitar" onClick={handleSolicitarClick}>
          + Solicitar Recolección
        </button>
      </div>
    </div>
  );
}

export default Main;
