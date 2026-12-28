import Secao from './Secao';
import { Github } from 'lucide-react';

const projetos = [
    {
        nome: 'App de café', status: 'Em desenvolvimento',
        texto: 'Um caderno de café para guardar o que você toma, anotar o preparo e aprender sobre café brasileiro. React, TypeScript, Tailwind e Supabase.',
    },
    { nome: 'App Capitólio', status: 'Em breve', texto: 'Mais informações em breve.' },
    { nome: 'Espion', status: 'Projeto privado', texto: 'Detalhes em breve.' },
    {
        nome: 'Projeto com banco vetorial', status: 'Em desenvolvimento',
        texto: 'Iniciação Científica no Inatel. O código não é público por restrições do projeto.',
    },
    {
        nome: 'Site de vendas de queijos', status: 'Em uso por clientes',
        texto: 'Catálogo e pedidos online, feito com React, JavaScript e Vitest.',
        link: 'https://github.com/andre14dev/site_queijo',
    },
    {
        nome: 'Protótipo App Engremec', status: 'Freelancer',
        texto: 'Site de gestão de IoT para linha de produção, entregue em 5 dias para um TCC.',
    },
];

// completa até 10 espaços com "Em breve"
const TOTAL = 10;
const cards = [
    ...projetos,
    ...Array.from({ length: TOTAL - projetos.length }, () => ({ nome: 'Novo projeto', status: 'Em breve', texto: 'Em breve.' })),
];

function Card({ projeto, copia }) {
    return (
        <article
            aria-hidden={copia || undefined}
            className={`${copia ? 'copia ' : ''}mr-6 flex w-72 min-h-[16rem] shrink-0 flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-[#2563EB]`}
        >
            <p className="text-sm text-blue-500">{projeto.status}</p>
            <h3 className="font-semibold text-lg">{projeto.nome}</h3>
            <p className="text-gray-400 leading-relaxed">{projeto.texto}</p>
            {projeto.link && (
                <a href={projeto.link} target="_blank" rel="noopener noreferrer" tabIndex={copia ? -1 : undefined}
                    className="mt-auto flex items-center gap-2 transition-colors hover:text-blue-500">
                    <Github className="w-5 h-5" /> Ver código
                </a>
            )}
        </article>
    );
}

export default function Projetos() {
    return (
        <Secao id="projetos" conceito="Poiesis · o ato de criar" titulo="Projetos">
            <div data-aos="fade-up" className="esteira">
                {/* a lista aparece duas vezes para o movimento não ter emenda */}
                <div className="esteira-trilho">
                    {cards.map((p, i) => <Card key={i} projeto={p} />)}
                    {cards.map((p, i) => <Card key={`copia-${i}`} projeto={p} copia />)}
                </div>
            </div>
        </Secao>
    );
}
