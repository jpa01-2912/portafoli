import TarjetaProyecto from "../components/TarjetaProyecto";

export default function Proyectos() {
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
    return (
        <div>
            {proyectos.map(proyecto => (
                <TarjetaProyecto key={proyecto.id} proyecto={proyecto} />
            ))}
        </div>
    )
}