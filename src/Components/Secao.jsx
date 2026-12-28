// moldura comum das seções: palavra grega, título e conteúdo
export default function Secao({ id, conceito, titulo, children }) {
    return (
        <section id={id} className="scroll-mt-8 max-w-6xl mx-auto px-6 lg:px-20 py-20">
            <div data-aos="fade-up">
                <p className="font-serif italic text-blue-500 tracking-wide">{conceito}</p>
                <h2 className="text-3xl md:text-4xl font-semibold tracking-wider mt-2">{titulo}</h2>
                <div className="h-px w-24 bg-gradient-to-r from-[#2563EB] to-transparent mt-4 mb-10" />
            </div>
            {children}
        </section>
    );
}
