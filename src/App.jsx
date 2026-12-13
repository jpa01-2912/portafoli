import './App.css'
import { useState} from "react";
import Inicio from './pages/Inicio'
import Contacto from './pages/Contacto'
import NewsLetter from './pages/NewsLetter'
import Proyectos from './pages/Proyectos'
import Footer from './components/Footer'

export default function App() {
  const [pagina, setPagina] = useState("inicio");

  return (
    <div>
      <nav>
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
      <Footer />
    </div>
  );
};