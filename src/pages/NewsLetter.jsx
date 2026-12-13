import { useState} from "react";

export default function NewsLetter() {
    const [email, setEmail] = useState("");
    const [suscripcion, setsuscripcion] = useState("email");
    const noticias = [
        {
            id: 1,
            titulo: "¡Bienvenido a mi newsletter!",
            contenido: "En esta primera edición, quiero compartir con ustedes mi entusiasmo por el mundo del desarrollo web y las últimas tendencias en tecnología. ¡Espero que disfruten de este viaje tanto como yo!"
        },
        {
            id: 2,
            titulo: "Novedades en React",
            contenido: "React 19 ha sido lanzado con nuevas características emocionantes, incluyendo la capacidad de renderizado concurrente y mejoras en el rendimiento. ¡Es un gran momento para explorar estas nuevas funcionalidades!"
        },
        {
            id: 3,
            titulo: "Consejos para mejorar tus habilidades de programación",
            contenido: "Practicar regularmente, leer documentación oficial, contribuir a proyectos de código abierto y participar en comunidades de desarrolladores son excelentes maneras de mejorar tus habilidades de programación."
        }
    ]

    function suscribirse(e) {
        e.preventDefault();
        setsuscripcion("suscrito");
    }

    return (
        <section className="newsletter">
            <h1>Bienvenido a la newsletter de DigitalEvolution</h1>
            <p>¡Suscríbete para recibir las últimas novedades!</p>
            {noticias.map(noticia => (
                <article key={noticia.id}>
                    <h2>{noticia.titulo}</h2>
                    <p>{noticia.contenido}</p>
                </article>
            ))}
            <br />
            {suscripcion === "email" ? (
                <form onSubmit={suscribirse}>
                    <label>Suscríbete a nuestra newsletter: </label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Tu email" required />
                    <button type="submit">Suscribirse</button>
                </form>
            ) : (
                <p>Suscripcion simulada para {email}</p>
            )}

        </section>
    )
}