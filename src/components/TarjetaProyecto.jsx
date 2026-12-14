export default function tarjetaProyecto({ proyecto }) {
    return (
        <article className="tarjeta">
            <h3>{proyecto.titulo}</h3>
            <a href={proyecto.enlace} target="_blank" style={{ textDecoration: "none" }}>Ver proyecto</a>
        </article>
    )
}