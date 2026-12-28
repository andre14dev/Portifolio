import Secao from './Secao';

const grupos = [
    { nome: 'Linguagens', itens: ['Java 7 e 21', 'Python', 'C++', 'SQL', 'JavaScript (noções)', 'TypeScript (noções)'] },
    { nome: 'Frameworks', itens: ['Spring Boot', 'React', 'NestJS (noções)'] },
    { nome: 'Dados', itens: ['PostgreSQL', 'MySQL', 'Banco vetorial'] },
    { nome: 'Ferramentas', itens: ['Docker', 'Git', 'GitHub', 'JIRA', 'Confluence', 'Figma'] },
];

export default function Conhecimentos() {
    return (
        <Secao id="conhecimentos" conceito="Logos · razão e linguagem" titulo="Conhecimentos">
            <div className="grid gap-6 sm:grid-cols-2">
                {grupos.map((grupo) => (
                    <div key={grupo.nome} data-aos="fade-up" className="rounded-2xl border border-white/10 bg-black/60 backdrop-blur-sm p-6 transition-colors hover:border-[#2563EB]">
                        <h3 className="font-semibold mb-5">{grupo.nome}</h3>
                        <ul className="flex flex-wrap gap-3">
                            {grupo.itens.map((item) => (
                                <li key={item} className="cursor-default rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-none hover:bg-white hover:text-[#2563EB]">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Secao>
    );
}
