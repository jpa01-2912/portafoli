import { useState} from "react";

export default function Inicio({setPagina}) {
    const [nombre, setNombre] = useState("Jairo");
    const misTecnologias = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

    return (
        <section className="inicio">
            <h1>{nombre} Prats Albal</h1>
            <p>Joven técnico en sistemas microinformáticos y redes, proactivo y comprometido, 
                con experiencia en soporte técnico y eventos deportivos. Capacidad 
                para trabajar en equipo, resolver problemas técnicos y aprender rápidamente.
                Busco seguir creciendo profesionalmente y aportar valor desde el primer día.
            </p>
            <button onClick={() => setNombre( nombre === "Jairo" ? "Jairito" : "Jairo" )}>Cambiar nombre</button>
            <br />
            <h2>Full Stack en DigitalEvolution S.A.</h2>
            <ul className="tecnologias">
                {misTecnologias.map((tecnologia, index) => (
                    <li key={index}>{tecnologia}</li>
                ))}
            </ul>
            <br />
            <button onClick={() => setPagina("proyectos")}>Ver mis proyectos</button>
        </section>
    )
}