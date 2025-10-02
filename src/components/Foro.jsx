import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../styles/Foro.css";
import { getData, postData } from '../services/fetch';
import Navbar from './Navbar';

function Foro() {
  const [posts, setPosts] = useState([]);
  const [categoria, setCategoria] = useState('Todos');
  const [showForm, setShowForm] = useState(false);
  const [nuevoPost, setNuevoPost] = useState({
    titulo: '',
    contenido: '',
    categoria: 'Tips', 
  });
  const categorias = ['Todos', 'Tips', 'Preguntas', 'Experiencias', 'Recetas'];

  useEffect(() => {
    async function cargarPosts() {
      const data = await getData('posts');
      if (data) {
        setPosts(data);
      }
    }
    cargarPosts();
  }, []);

  const handleCategoriaClick = (cat) => {
    setCategoria(cat);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNuevoPost(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nuevoPost.titulo || !nuevoPost.contenido || !nuevoPost.categoria) {
      alert('Por favor completa todos los campos');
      return;
    }
    const postAgregado = await postData('posts', nuevoPost);
    if (postAgregado) {
      setPosts(prev => [...prev, postAgregado]);
      setNuevoPost({ titulo: '', contenido: '', categoria: 'Tips' }); // Reiniciar con valor por defecto
      setShowForm(false);
    } else {
      alert('Error al agregar el post');
    }
  };

  const postsFiltrados = categoria === 'Todos' ? posts : posts.filter(post => post.categoria === categoria);

  return (
    <div className='Foro'>
      <header>
        <Navbar />
      </header>

      <main>
        <section className="foro">
          <div className="foro-header">
            <h1>Foro Comunitario</h1>
            <button className="nuevo-post" onClick={() => setShowForm(!showForm)}>+ Nuevo Post</button>
          </div>
          <div className="categorias">
            {categorias.map(cat => (
              <button
                key={cat}
                className={`categoria ${categoria === cat ? 'active' : ''}`}
                onClick={() => handleCategoriaClick(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {showForm && (
            <form className="form-nuevo-post" onSubmit={handleSubmit}>
              <input
                type="text"
                name="titulo"
                placeholder="Título"
                value={nuevoPost.titulo}
                onChange={handleInputChange}
                required
              />
              <textarea
                name="contenido"
                placeholder="Contenido"
                value={nuevoPost.contenido}
                onChange={handleInputChange}
                required
              />
              <select name="categoria" value={nuevoPost.categoria} onChange={handleInputChange}>
                {categorias.filter(c => c !== 'Todos').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button type="submit">Agregar Post</button>
            </form>
          )}

          <div className="posts-list">
            {postsFiltrados.length === 0 ? (
              <p>No hay posts para mostrar.</p>
            ) : (
              postsFiltrados.map(post => (
                <article key={post.id} className="post">
                  <h3>{post.titulo}</h3>
                  <p>{post.contenido}</p>
                  <span className="categoria-post">{post.categoria}</span>
                </article>
              ))
            )}
          </div>

          {/* Nueva sección de navegación adicional */}
          <nav className="foro-navegacion-adicional">
            <h2>Ir a otras páginas:</h2>
            <div className="botones-navegacion">
              <Link to="/" className="btn-navegacion">Inicio</Link>
              <Link to="/centros" className="btn-navegacion">Centros</Link>
              <Link to="/solicitud" className="btn-navegacion">Recolección</Link>
              <Link to="/mapa" className="btn-navegacion">Mapa</Link>
            </div>
          </nav>
        </section>
      </main>
    </div>
  );
}

export default Foro;
