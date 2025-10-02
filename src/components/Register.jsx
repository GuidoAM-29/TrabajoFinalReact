import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../styles/Register.css"
import { postData } from '../services/fetch.js'
function Register() {
  const [nombreUsuario,setNombreUsuario] = useState("")
  const [correoUsuario,setCorreoUsuario] = useState("")
  const [contraseñaUsuario,setContraseñaUsuario] = useState("")
  const [repetidaUsuario,setRepetidaUsuario] = useState("")

  const navigate = useNavigate()

  async function agregarUsuario() {
    if (contraseñaUsuario !== repetidaUsuario) {
    alert("Las contraseñas no coinciden");
    return;
  }

  const nuevoUsuario = {
    nombre: nombreUsuario,
    correo: correoUsuario,
    contraseña: contraseñaUsuario
  };
   try {
    const respuesta = await postData('usuarios', nuevoUsuario);
    console.log("Usuario registrado:", respuesta);
    alert("Registro exitoso");
    navigate("/main")
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    alert("Hubo un problema al registrar el usuario");
  }
  
    /*

      

      Este obj lo enviamos al postData
    */
  }

  return (
    <div className='registro'>
       <div>
        <header>
        <h2>Registrate</h2>
       </header>
       <input type="text" name='nombre' placeholder='Nombre Completo' required onChange={(e)=>setNombreUsuario(e.target.value)}/>
       <input type="email" name='correo' placeholder='Su Correo' required onChange={(e)=>setCorreoUsuario(e.target.value)}/>
       <input type="password" name='contraseña' placeholder='Su Contraseña' required onChange={(e)=>setContraseñaUsuario(e.target.value)}/>
       <input type="password" name='contraseña2' placeholder='Repita su contraseña' required onChange={(e)=>setRepetidaUsuario(e.target.value)} />
        <button type="button" onClick={agregarUsuario}>Terminar Registro</button>
       </div>

      
    </div>
  )
}

export default Register
