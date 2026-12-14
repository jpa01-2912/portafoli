import './App.css'
import { useState, useEffect } from "react";
import Inicio from './pages/Inicio'
import Contacto from './pages/Contacto'
import NewsLetter from './pages/NewsLetter'
import Proyectos from './pages/Proyectos'
import Footer from './components/Footer'

export default function App() {
  const [oscuro, setOscuro] = useState(localStorage.getItem("modoOscuro") === "true");
  const [pagina, setPagina] = useState("inicio");

  useEffect(() => {
    localStorage.setItem("modoOscuro", oscuro);
  }, [oscuro]);

  return (
    <div className={oscuro ? "app oscuro" : "app"}>
      <nav>
        <button className="boton-modo" onClick={() => setOscuro(!oscuro)}>
          <i className={oscuro ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
          {oscuro ? " Modo claro" : " Modo oscuro"}
        </button>
        <button onClick={() => setPagina("inicio")}>Inicio</button>
        <button onClick={() => setPagina("contacto")}>Contacto</button>
        <button onClick={() => setPagina("newsletter")}>Newsletter</button>
        <button onClick={() => setPagina("proyectos")}>Proyectos</button> 
      </nav>
      <main>
        {pagina === "inicio" && <Inicio setPagina={setPagina}/>}
        {pagina === "contacto" && <Contacto />}
        {pagina === "newsletter" && <NewsLetter />}
        {pagina === "proyectos" && <Proyectos />}
      </main>
      <br />
      <Footer />
    </div>
  );
};