import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Conhecimentos from "./Components/Conhecimentos";
import Experiencia from "./Components/Experiencia";
import Projetos from "./Components/Projetos";
import Estatua from "./Components/Estatua";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";

export default function App() {

  useEffect(() => {
    AOS.init({
      duration: 1500, // Duração da animação em milissegundos
      once: true, // Animação ocorre apenas na primeira vez que o elemento entra na viewport
    })
  }, [])

  return (
    <main>
      {/* Gradient */}
      <img className="absolute top-0 right-0 opacity-60 -z-10" src="/gradient.png" alt="Gradient-img" />

      {/* blur effect */}
      <div className="h-0 w-[45rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#2563EB]
      -rotate-[30deg] -z-10" ></div>
    
      {/* Header */}
      <Header/>
      <Hero/>
      <Conhecimentos/>
      <Experiencia/>
      <Projetos/>
      <Estatua/>
    
    
    
    
    </main>
  )
}