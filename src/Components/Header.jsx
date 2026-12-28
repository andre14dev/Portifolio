import { Grip  } from 'lucide-react';
import { useState, useEffect } from "react";
import Links from "./Links";


const Header = () => {
    const [menuAberto, setMenuAberto] = useState(false);
    const fecharMenu = () => setMenuAberto(false);

    const [mostrarBotao, setMostrarBotao] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
        setMostrarBotao(true);
        }, 3200);

        return () => clearTimeout(timer);
    }, []);

  return (
    <header className="max-w-6xl mx-auto flex justify-between items-center py-6 px-6 lg:px-20">
        
        <h1 data-aos="fade-down" data-aos-easing="linear" data-aos-duration="500" className="text-3xl md:text-4xl lg:text-5xl font-light m-0">Portfolio</h1>

        {/* PC Navegação */}

        <nav className="hidden lg:flex items-center gap-10">
            <Links animado />
        </nav>

        
        <div>
            {mostrarBotao && (
            <a data-aos="fade-left" href="/Curriculo_Andre.pdf" download="Curriculo_Andre_Mota.pdf"  className="hidden lg:block bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-3 px-8 rounded-full border-none
      font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-none hover:bg-white hover:text-[#2563EB] cursor-pointer z-50 text-center">
                Curriculo PDF
            </a>)}
        </div>    


        {/* Mobile Navegação */}
        
        <button
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label="Abrir ou fechar o menu"
            aria-expanded={menuAberto}
            className="relative lg:hidden text-3xl p-2 z-50"
        >
            <Grip />
        </button>

        {/* Mobile Barra */}

        {menuAberto && (
            <div className="fixed inset-0 p-5 z-40 bg-black/80 backdrop-blur-md">
                <nav className='flex flex-col gap-6 items-center mt-[45px]'>
                    <Links aoClicar={fecharMenu} />
                    <a href="/Curriculo_Andre.pdf" download="Curriculo_Andre_Mota.pdf" onClick={fecharMenu}
                        className="bg-[#2563EB] text-white py-3 px-8 rounded-full font-medium">
                        Curriculo PDF
                    </a>
                </nav>
            </div>
        )}


    </header>
  )
}

export default Header;
