import { useEffect, useRef, useState } from 'react';
import Secao from './Secao';
import usos from './usos';

const grupos = [
    { nome: 'Linguagens', itens: ['Java 7 e 21', 'Python', 'C++', 'SQL', 'HTML', 'CSS', 'JavaScript (noções)', 'TypeScript (noções)'] },
    { nome: 'Back-end', itens: ['APIs REST', 'HTTP', 'Testes funcionais'] },
    { nome: 'Inteligência Artificial', nota: 'Pesquisa de Iniciação Científica no Inatel', itens: ['RAG', 'Bancos de dados vetoriais'] },
    { nome: 'Frameworks', itens: ['Spring Boot', 'React', 'Tailwind CSS', 'NestJS (noções)'] },
    { nome: 'Dados', itens: ['PostgreSQL', 'MySQL'] },
    { nome: 'Infraestrutura', itens: ['Linux', 'Máquinas virtuais', 'Docker'] },
    { nome: 'Conceitos', itens: ['Programação Orientada a Objetos', 'Versionamento', 'Metodologias ágeis', 'Arquitetura de software (foco em 2027)'] },
    { nome: 'Ferramentas', itens: ['Git', 'GitHub', 'JIRA', 'Confluence', 'Figma'] },
    { nome: 'Idiomas', itens: ['Português (nativo)', 'Inglês (básico)'] },
];

const pilula = 'rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-all duration-300';
const clicavel = 'cursor-pointer hover:shadow-lg hover:scale-105 hover:bg-none hover:bg-white hover:text-[#2563EB]';

export default function Conhecimentos() {
    const [skill, setSkill] = useState(null);
    const popup = useRef(null);

    useEffect(() => {
        if (skill) popup.current.showModal();
    }, [skill]);

    return (
        <Secao id="conhecimentos" conceito="Logos · razão e linguagem" titulo="Conhecimentos">
            <div className="grid gap-6 sm:grid-cols-2">
                {grupos.map((grupo) => (
                    <div key={grupo.nome} data-aos="fade-up" className="sm:last:col-span-2 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-sm p-6 transition-colors hover:border-[#2563EB]">
                        <h3 className="font-semibold mb-5">{grupo.nome}</h3>
                        {grupo.nota && <p className="-mt-3 mb-5 text-sm text-gray-500">{grupo.nota}</p>}
                        <ul className="flex flex-wrap gap-3">
                            {grupo.itens.map((item) => (
                                <li key={item}>
                                    {grupo.nome === 'Idiomas' ? (
                                        <span className={`inline-block ${pilula}`}>{item}</span>
                                    ) : (
                                        <button type="button" aria-haspopup="dialog" onClick={() => setSkill(item)} className={`${pilula} ${clicavel}`}>
                                            {item}
                                        </button>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            {/* pop-up: fecha no botão, no Esc ou clicando fora */}
            <dialog
                ref={popup}
                onClose={() => setSkill(null)}
                onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
                aria-labelledby="titulo-popup"
                className="m-auto w-[min(90vw,26rem)] rounded-2xl border border-[#2563EB] bg-[#0b1220] p-0 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
            >
                <div className="p-6">
                    <p className="font-serif italic text-sm text-blue-500">Onde usei</p>
                    <h3 id="titulo-popup" className="mt-1 text-xl font-semibold">{skill}</h3>
                    {usos[skill] ? (
                        <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-gray-300 marker:text-blue-500">
                            {usos[skill].map((uso) => <li key={uso}>{uso}</li>)}
                        </ul>
                    ) : (
                        <p className="mt-4 text-gray-400">Em breve.</p>
                    )}
                    <form method="dialog" className="mt-6 text-right">
                        <button className="rounded-lg border border-white/10 px-4 py-2 text-sm transition-colors hover:border-[#2563EB]">Fechar</button>
                    </form>
                </div>
            </dialog>
        </Secao>
    );
}
