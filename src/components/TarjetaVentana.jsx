export default function TarjetaVentana({ proyecto, onClose }) {
    return (
        <div className="ventana">
            <h2>{proyecto.titulo}</h2>
            <p>{proyecto.descripcion}</p>
            <p>{proyecto.tecnologias}</p>
            <button onClick={onClose}>Cerrar</button>
        </div>
    )
}