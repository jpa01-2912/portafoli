export default function tarjetaProyecto({ proyecto }) {
    return (
        <article className="tarjeta">
            <h3>{proyecto.titulo}</h3>
            <p>{proyecto.descripcion}</p>
            <p>{proyecto.tecnologias}</p>
            <a href={proyecto.enlace} target="_blank">Ver proyecto</a>
        </article>
    )
}