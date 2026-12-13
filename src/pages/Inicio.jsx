import { useState} from "react";

export default function Inicio() {
    const [nombre, setNombre] = useState("Jairo");

    return (
        <section className="inicio">
            <h1>{nombre} Prats Albal</h1>
            <p>Joven técnico en sistemas microinformáticos y redes, proactivo y comprometido, 
                con experiencia en soporte técnico y eventos deportivos. Capacidad 
                para trabajar en equipo, resolver problemas técnicos y aprender rápidamente.
                Busco seguir creciendo profesionalmente y aportar valor desde el primer día.
            </p>
            <button onClick={() => setNombre( nombre === "Jairo" ? "Jairito" : "Jairo" )}>Cambiar nombre</button>
        </section>
    )
}