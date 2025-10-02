import { useState } from "react";
import CentroIndividual from "../components/CentroIndividual";
import Soliciar from "../components/Soliciar";
import Navbar from '../components/Navbar';

const PagIndividual = () => {
    const [datosCentro,setDatosCentro] = useState(JSON.parse(localStorage.getItem("centroId")) || []);
    const [mostrarFormulario,setMostrarFormulario] = useState(false);
    return (
        <>
            <Navbar />
            <main className="PagIndividual">
                <CentroIndividual nombreCentro={datosCentro.nombreCentro} key={datosCentro.id} horario={datosCentro.horario} distancia={datosCentro.ubicacion} aceptan={datosCentro.aceptaMateriales} />

                <button onClick={() => { setMostrarFormulario(!mostrarFormulario) }} className="solicitar-btn">Solicitar Compostaje</button>
                {mostrarFormulario && (
                    <Soliciar id={datosCentro.id} />
                )}
            </main>
        </>
    );
};

export default PagIndividual;
