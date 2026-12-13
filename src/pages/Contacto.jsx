import { useState } from "react";

export default function Contacto() {
    const [nombre, setNombre] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [email, setEmail] = useState("");
    const [enviado, setEnviado] = useState(false);

    function enviar(e) {
        e.preventDefault()
        setEnviado(true);
    }

    return (
        <section className="contacto">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
            <h1>Contacto</h1>
            {!enviado ? (
                <form onSubmit={enviar}>
                    <label htmlFor="nombre"> Nombre </label>
                    <input type="text" id="nombre" value={nombre} required onChange={(e) => setNombre(e.target.value)} placeholder="Nombre Apellidos" />
                    <br /> <br />
                    <label htmlFor="email">Email </label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@email.com" required />
                    <br /> <br />
                    <label htmlFor="mensaje">Mensaje </label>
                    <textarea id="mensaje" value={mensaje} required onChange={(e) => setMensaje(e.target.value)} />
                    <br />
                    <button type="submit">Enviar</button>
                </form>
            ) : (
                <p>Formulario completado por {nombre}.</p>
            )}
            <br /> <br />
            <p><i className="fas fa-envelope"></i> jpa01@iesemilidarder.com</p>
            <p><i className="fas fa-phone"></i> Teléfono: +34 123 456 789</p>
        </section>
    )
}