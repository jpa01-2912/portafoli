import TarjetaProyecto from "../components/TarjetaProyecto";
import TarjetaVentana from "../components/TarjetaVentana";
import { useState, useEffect } from "react";

export default function Proyectos() {
    const [proyectos, setProyectos] = useState([]);
    useEffect(() => {
            fetch("data/proyectos.json")
                .then(res => res.json())
                .then(data => setProyectos(data));
    }, []);

    const [busqueda, setBusqueda] = useState("");
    const [opcion, setOpcion] = useState("");
    const [orden, setOrden] = useState("menor");
    const proyectosFiltrados = proyectos.filter(proyecto => proyecto.titulo.toLowerCase().includes(busqueda.toLowerCase()));
    const proyectosOrdenados = proyectosFiltrados.filter(proyecto => opcion === "" || proyecto.id === parseInt(opcion));
    const proyectosFinales = [...proyectosOrdenados].sort((a, b) => {
        if (orden === "menor") {
            return a.id - b.id;
        } else if (orden === "mayor") {
            return b.id - a.id;
        } else if (orden === "az") {
            return a.titulo.localeCompare(b.titulo);
        } else if (orden === "za") {
            return b.titulo.localeCompare(a.titulo);
        }
    });
    const [seleccionado, setSeleccionado] = useState(null);
    const [vista, setVista] = useState("grid-1");

    function handleClose() {
        setSeleccionado(null);
    };
    function handleBusqueda(e) {
        setBusqueda(e.target.value);
    }

    function handleLimpiarBusqueda() {
        setBusqueda("");
    }
    function handleOpcion(e) {
        setOpcion(e.target.value);
    }
    function handleOrden(e) {
        setOrden(e.target.value);
    }
    function handleVista(nuevaVista) {
        setVista(nuevaVista);
    }
    function handleSeleccionado(proyecto) {
        setSeleccionado(proyecto);
    }

    return (
        <div>
            <input type="text" className="buscador" placeholder="buscar proyectos..." onChange={handleBusqueda} value={busqueda}></input>
            <button onClick={handleLimpiarBusqueda} style={{ marginLeft: "10px" }}>Limpiar</button>
            <select onChange={handleOpcion} value={opcion} style={{ marginLeft: "10px" }}>
                <option value="">Todos los proyectos</option>
                <option value="1">Primer proyecto</option>
                <option value="2">Segundo proyecto</option>
            </select>
            <select onChange={handleOrden} value={orden} style={{ marginLeft: "10px" }}>
                <option value="menor">Ordenado de menor a mayor</option>
                <option value="mayor">Ordenado de mayor a menor</option>
                <option value="az">Título (A-Z)</option>
                <option value="za">Título (Z-A)</option>
            </select>
            <button onClick={() => handleVista("grid-1")} value="grid-1" title="1 columna" style={{ marginLeft: "10px" }}>
                <i className="fa-solid fa-square"></i>
            </button>
            <button onClick={() => handleVista("grid-2")} value="grid-2" title="2 columnas" style={{ marginLeft: "10px" }}>
                <i className="fa-solid fa-table-columns"></i>
            </button>
            <br />
            <br />
            <div className={vista}>
                {proyectosFinales.length === 0 && <p>No se encontraron proyectos con esos criterios.</p>}
                {proyectosFinales.map(proyecto => (
                    <div key={proyecto.id}>
                        <TarjetaProyecto proyecto={proyecto} />
                        <button onClick={() => handleSeleccionado(proyecto)} style={{ marginBottom: "10px" }}>Ver detalles</button>
                    </div>
                ))}
            </div>

            {seleccionado && (
                <TarjetaVentana proyecto={seleccionado} onClose={handleClose} />
            )}
        </div>
    )
}