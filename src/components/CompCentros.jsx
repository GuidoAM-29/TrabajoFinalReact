import React, { useState, useEffect } from "react";
import "../styles/Centros.css";
import { Link, useNavigate } from "react-router-dom";
import { getData, updateData } from "../services/fetch.js";
import StarRating from "./StarRating";



function CompCentros() {
  const navigate = useNavigate();
  const [centros, setCentros] = useState([]);
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    const fetchCentros = async () => {
      const data = await getData('centros');
      setCentros((data || []).map(c => ({...c, comments: c.comments || []})));
    };
    fetchCentros();
  }, []);

  const handleRate = async (centroId, stars) => {
    const userId = localStorage.getItem('userId') || 'guest'; 
    const centrosUpdated = centros.map(centro => {
      if (centro.id === centroId) {
        let ratings = [...(centro.ratings || [])];
        const existingRatingIndex = ratings.findIndex(r => r.userId === userId);
        if (existingRatingIndex !== -1) {
          ratings[existingRatingIndex].stars = stars;
        } else {
          ratings.push({ userId, stars });
        }
        const averageRating = ratings.length > 0 ? ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length : 0;
        const updatedCentro = { ...centro, ratings, averageRating };
        // Actualizar en backend
        updateData('centros', centroId, updatedCentro);
        return updatedCentro;
      }
      return centro;
    });
    setCentros(centrosUpdated);
  };

  const handleComment = async (centroId) => {
    const commentText = commentInputs[centroId] || '';
    if (!commentText.trim()) return;

    const userId = localStorage.getItem('userId') || 'guest';
    const centrosUpdated = centros.map(centro => {
      if (centro.id === centroId) {
        let comments = [...(centro.comments || [])];
        comments.push({
          userId,
          comment: commentText,
          date: new Date().toISOString()
        });
        const updatedCentro = { ...centro, comments };
       
        updateData('centros', centroId, updatedCentro);
        return updatedCentro;
      }
      return centro;
    });
    setCentros(centrosUpdated);
    
    setCommentInputs(prev => ({ ...prev, [centroId]: '' }));
  };

  const getStatus = (horario) => {
    if (!horario) return { text: "Cerrado", color: "cerrado" };

    if (horario.toLowerCase().includes("l-v") || horario.toLowerCase().includes("lun-vie")) {
      return { text: "Abierto", color: "abierto" };
    }
    return { text: "Cerrado", color: "cerrado" };
  };

  return (
    <div className="Centros">
      <header>
        <nav className="navbar">
          <div className="logo">
            <span className="leaf-icon" role="img" aria-label="leaf">🍃</span> EcoCompost
          </div>
          <ul className="nav-links">
            <li><Link to={"/main"}>Dashboard</Link></li>
            <li><Link to={"/centros"}>Centros</Link></li>
            <li><Link to={"/solicitud"}>Recolección</Link></li>
            <li><Link to={"/mapa"}>Mapa</Link></li>
            <li><Link to={"/foro"}>Foro</Link></li>
          </ul>
          <div className="bell-icon-container">
            <span className="bell-icon" role="img" aria-label="bell">🔔</span>
            <span className="notification-badge">3</span>
          </div>
        </nav>
      </header>

      <main>
        <div className="title-bar">
          <h1>Centros de Compostaje</h1>
          <button onClick={() => navigate("/aggCentro")} className="registrar-btn">
            + Registrar Centro
          </button>
        </div>

        <div className="filtros">
          <input type="text" placeholder="Buscar por nombre o ubica" />
          <select>
            <option>Todos los horarios</option>
            <option>Lun-Vie</option>
            <option>Sáb-Dom</option>
          </select>
          <select>
            <option>Distancia</option>
            <option>Menos de 5 kilometros</option>
            <option>Más de 5 kilometros</option>
          </select>
        </div>

        <section className="centros-seccion">
          {centros.map((centro) => {
            const status = getStatus(centro.horario);
            return (
              <div key={centro.id} className="centro-card">
                <div className="centro-header">
                  <h2>{centro.nombreCentro}</h2>
                  <span className={`status-badge ${status.color}`}>{status.text}</span>
                </div>
                <p className="direccion">{centro.ubicacion}</p>
                <p className="horario">
                  <span role="img" aria-label="clock">🕒</span> {centro.horario || "Horario no disponible"}
                </p>
                <p className="acepta">
                  <span role="img" aria-label="leaf">🍃</span> Acepta: {centro.aceptaMateriales || "No especificado"}
                </p>
                <p className="distancia">
                  <span role="img" aria-label="location">📍</span> 2.3 km de distancia
                </p>
                <StarRating rating={centro.averageRating} onRate={(stars) => handleRate(centro.id, stars)} />
                <div className="comments-section">
                  <textarea
                    value={commentInputs[centro.id] || ''}
                    onChange={(e) => setCommentInputs(prev => ({ ...prev, [centro.id]: e.target.value }))}
                    placeholder="Deja tu opinión aquí..."
                    className="comments-input"
                    rows={3}
                  />
                  <button
                    onClick={() => handleComment(centro.id)}
                    className="submit-comment-btn"
                  >
                    Enviar Comentario
                  </button>
                  {centro.comments && centro.comments.length > 0 && (
                    <div className="comments-list">
                      {centro.comments.map((c, idx) => (
                        <div key={idx} className="comment-item">
                          <p><strong>{c.userId}:</strong> {c.comment}</p>
                          <small>{new Date(c.date).toLocaleDateString()}</small>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="card-buttons">
                  <button onClick={()=>{
                    navigate("/centroIndividual")
                    localStorage.setItem("centroId", JSON.stringify(centro));
                  }} className="ver-detalles-btn">Ver Detalles</button>
                  <button className="icon-btn" aria-label="icon button">
                    ➔
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default CompCentros;
