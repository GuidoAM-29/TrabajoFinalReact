import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Inicio from "../pages/Inicio";
import Registro from "../pages/Registro";
import Principal from "../pages/Principal";
import AgregarCentro from "../pages/AgregarCentro";
import Centros from "../pages/Centros";
import Foro from "../components/Foro";
import Solicitud from "../pages/Solicitud";
import PagIndividual from "../pages/PagIndividual";
import Mapa from "../components/Mapa";

function Routing() {
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Inicio/>}/>
                <Route path="/registro"  element={<Registro/>}/>
                <Route path="/main"  element={<Principal/>}/>
                <Route path="/aggCentro"  element={<AgregarCentro/>}/>
                <Route path="/centros"  element={<Centros/>}/>
                <Route path="/foro"  element={<Foro/>}/>
                <Route path="/solicitud"  element={<Solicitud/>}/>
                <Route path="/centroIndividual"  element={<PagIndividual/>}/>
                <Route path="/mapa"  element={<Mapa/>}/>
                

            </Routes>
        </Router>
    )
}
export default Routing