import { useState } from "react"
import { postData } from "../services/fetch"
import "../styles/AggCentros.css"

const FormAddCentro = () => {
    const [nombreCentro,setNombreCentro] = useState("")
    const [horario,setHorario] = useState("")
    const [ubicacion,setUbicacion] = useState("")
    const [aceptaMateriales,setAceptaMateriales] = useState("")

    async function agregarCentro() {
        const objCentro = {
            nombreCentro,
            horario,
            ubicacion,
            aceptaMateriales
        }
        await postData("centros",objCentro)
    }
  return (
    <div className="form-container">
        <div className="form-card">
            <div>
                <input type="text" placeholder="Nombre" onChange={(e)=>setNombreCentro(e.target.value)}/>
                <input type="text" placeholder="Horario" onChange={(e)=>setHorario(e.target.value)} />
                <input type="text" placeholder="Ubicacion"  onChange={(e)=>setUbicacion(e.target.value)}/>
                <select name="" id="" onChange={(e)=>setAceptaMateriales(e.target.value)}>
                    <option value="todo">Todo</option>
                    <option value="plastico">plastico</option>
                    <option value="papel">papel</option>
                    <option value="latas">latas</option>
                </select>
            </div>
            <button onClick={agregarCentro}>Agregar Centro</button>
        </div>
    </div>
  )
}


export default FormAddCentro
