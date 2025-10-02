import React, { useState } from 'react'
import "../styles/Mapa.css"

function Mapa() {
  const [activeFilter, setActiveFilter] = useState('Todos')

  const handleFilterClick = (filter) => {
    setActiveFilter(filter)
  }

  return (
    <div className='mapa-container'>
      <header className='mapa-header'>
        <h1>Mapa de Centros</h1>
        <div className="filtros">
          <button 
            className={activeFilter === 'Todos' ? 'active' : ''}
            onClick={() => handleFilterClick('Todos')}
          >
            Todos
          </button>
          <button 
            className={activeFilter === 'Abiertos' ? 'active' : ''}
            onClick={() => handleFilterClick('Abiertos')}
          >
            Abiertos
          </button>
          <button 
            className={activeFilter === 'Cercanos' ? 'active' : ''}
            onClick={() => handleFilterClick('Cercanos')}
          >
            Cercanos
          </button>
        </div>
        <div className="search-container">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
          </svg>
          <input type="text" placeholder="Buscar ubicación..." />
        </div>
      </header>

      <main className='mapa-main'>
        <iframe
          title="Mapa de Centros"
          src="https://earth.google.com/web/@0,-0.65439974,0a,22251752.77375655d,35y,0h,0t,0r/data=CgRCAggBOgMKATBCAggBSg0I____________ARAA" 
          width="100%" 
          height="400" 
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </main>
    </div>
  )
}

export default Mapa
