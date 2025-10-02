# TODO: Implementar Sistema de Calificaciones con Estrellas en Tarjetas de Centros

Basado en el plan aprobado:

- [x] 1. Editar src/services/db.json: Agregar "ratings": [] y "averageRating": 0 a cada objeto en el array "centros" para inicializar el sistema de calificaciones.
- [x] 2. Editar src/services/fetch.js: Agregar una función `updateData` para realizar PUT requests y actualizar centros en el backend (json-server).
- [x] 3. Crear src/components/StarRating.jsx: Nuevo componente reutilizable para mostrar y manejar calificaciones con 5 estrellas (usando emojis o spans estilizados).
- [x] 4. Editar src/components/CompCentros.jsx: 
  - Cambiar carga de datos a dinámica con `getData('centros')`.
  - Agregar `<StarRating>` en cada tarjeta.
  - Implementar `handleRate` para agregar/actualizar calificaciones, recalcular promedio y actualizar via PUT.
- [x] 5. Editar src/styles/Centros.css: Agregar estilos para las estrellas (e.g., flexbox para alinear).
- [ ] 6. Testing: Ejecutar `npm run dev`, navegar a la página de centros, verificar display de estrellas (inicial 0), calificar y confirmar persistencia en db.json y UI. Asegurar que json-server esté corriendo en puerto 3001 (si no, instalar con `npm install -g json-server` y correr `npx json-server --watch src/services/db.json --port 3001`).

Actualizaré este archivo marcando [x] al completar cada paso.

---

# TODO: Agregar Caja de Comentarios Debajo de las Estrellas en Tarjetas de Centros

Basado en el plan aprobado para agregar textarea de comentarios:

- [ ] 1. Editar src/services/db.json: Agregar "comments": [] a cada objeto en el array "centros" para inicializar el sistema de comentarios.
- [x] 2. Editar src/components/CompCentros.jsx: 
  - Agregar estado local para input de comentario por centro (e.g., useState para commentText).
  - Implementar función `handleComment` similar a `handleRate`: agregar {userId, comment, date} al array comments, actualizar estado local y backend via updateData.
  - En el JSX de cada tarjeta, después de <StarRating />, agregar <textarea> controlado y botón submit onClick={handleComment}.
  - Inicializar comments: [] si ausente en datos fetched.
- [x] 3. Editar src/styles/Centros.css: Agregar estilos para .comments-section, .comments-input (textarea), .submit-comment-btn.
- [ ] 4. Testing: Ejecutar `npm run dev`, navegar a centros, agregar comentario en una tarjeta, verificar que se agregue a comments en db.json, se actualice UI (opcional display), y persista. Asegurar json-server corriendo.

Actualizaré este archivo marcando [x] al completar cada paso.
