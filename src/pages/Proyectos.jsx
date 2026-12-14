import TarjetaProyecto from "../components/TarjetaProyecto";
import { useState } from "react";

export default function Proyectos() {
    const [busqueda, setBusqueda] = useState("");
    const [opcion, setOpcion] = useState("");
    const [orden, setOrden] = useState("menor");
    const proyectos = [
        {
            id: 1,
            titulo: "Primer portafolio",
            descripcion: "Proyecto 2º Integgración Gráfica",
            tecnologias: "HTML, CSS",
            enlace: "https://jpa01-2912.github.io/CV_Jairo_Prats_Albal/"
        },
        {
            id: 2,
            titulo: "Portafolio personal",
            descripcion: "Web en React con navegación entre páginas, publicada en Netlify.",
            tecnologias: "React, JavaScript, CSS",
            enlace: "https://github.com/jpa01-2912/portafoli"
        }
    ]
    const proyectosFiltrados = proyectos.filter(proyecto => proyecto.titulo.toLowerCase().includes(busqueda.toLowerCase()));
    const proyectosOrdenados = proyectosFiltrados.filter(proyecto => opcion === "" || proyecto.id === parseInt(opcion));
    const proyectosFinales = proyectosOrdenados.sort((a, b) => {
        if (orden === "menor") {
            return a.id - b.id;
        } else {
            return b.id - a.id;
        }
    });

    return (
        <div>
            <input type="text" className="buscador" placeholder="buscar proyectos..." onChange={(e) => setBusqueda(e.target.value)} value={busqueda}></input>
            <button onClick={() => setBusqueda("")} style={{ marginLeft: "10px" }}>Limpiar</button>
            <select onChange={(e) => setOpcion(e.target.value)} value={opcion} style={{ marginLeft: "10px" }}>
                <option value="">Todos los proyectos</option>
                <option value="1">Primer proyecto</option>
                <option value="2">Segundo proyecto</option>
            </select>
            <select onChange={(e) => setOrden(e.target.value)} style={{ marginLeft: "10px" }}>
                <option value="menor">Ordenado de menor a mayor</option>
                <option value="mayor">Ordenado de mayor a menor</option>
            </select>
            <br />
            <br />
            {proyectosFinales.length === 0 && <p>No se encontraron proyectos con esos criterios.</p>}
            {proyectosFinales.map(proyecto => (
                <TarjetaProyecto key={proyecto.id} proyecto={proyecto} />
            ))}
        </div>
    )
}