import { Laptop, Github, Linkedin } from 'lucide-react';
//import { Links } from 'react-router-dom';


const Hero = () => {
  return (
    <main id="sobre" className="max-w-6xl mx-auto px-6 lg:px-20 flex lg:mt-6 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">
      
        <img  className="absolute left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0 top-0 -z-10 opacity-35 " src="/fundo.webp" />

        <div data-aos="fade-right" data-aos-easing="ease-in-sine" className="w-full max-w-2xl z-10 mt-[18vh] lg:mt-0">   
            <div className='bg-gradient-to-r w-fit from-[#1E3A8A] to-[#2563EB] text-white h-9 px-6 py-3 
            rounded-full font-medium hover:opacity-90 transition-opacity duration-300 flex items-center'> 
               <div className="rounded-full flex items-center whitespace-nowrap px-5">
                    <Laptop  className="w-7 h-7 mr-2" />
                    <span className="text-slate-100 font-medium relative -top-0.5">Desenvolvedor de software</span>
                </div>
             </div>
        
        {/* Corpo */}

        <p className="font-serif italic text-blue-500 tracking-wide mt-5">Gnōthi seauton · conhece-te a ti mesmo</p>
        <h1 className=' text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider mt-1 mb-3' >    
            André Luiz <br /> 
        </h1>
        <div className="h-px w-24 bg-gradient-to-r from-[#2563EB] to-transparent mb-5" />

        <div className='flex flex-col gap-4'>

        <p className='text-lg leading-relaxed text-gray-300'>
            Olá, me chamo André Luiz. Gosto de entender o porquê antes do como: a filosofia me ensina a fazer
            boas perguntas, e a tecnologia me dá um jeito de testar as respostas.
        </p>

        <p className='text-lg leading-relaxed text-gray-300'>
            Curso Engenharia de Software no Inatel e trabalho com desenvolvimento na DRUID, com foco em back-end
            em Java e Python e em arquitetura de software. Venho construindo minha base com dedicação e projetos reais.
        </p>

        <div className='flex flex-wrap gap-4 mt-1'>
            <a href='https://github.com/andre14dev' target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r w-fit from-[#1E3A8A] to-[#2563EB] text-white
             px-6 py-3 rounded-full font-medium flex items-center transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-none hover:bg-white hover:text-[#2563EB]">
                <Github className="w-5 h-5 mr-2 stroke-current" /> GitHub
            </a>

            <a href='https://www.linkedin.com/in/andreluiz04/' target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white
             px-6 py-3 rounded-full font-medium flex items-center transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-none hover:bg-white hover:text-[#2563EB]">
                <Linkedin className="w-5 h-5 mr-2 stroke-current" /> LinkedIn
            </a>

        </div>
        </div>
        </div>
        
        


    </main>
  


)
}

export default Hero



