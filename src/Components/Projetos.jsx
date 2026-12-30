import Secao from './Secao';
import LinhaDoTempo from './LinhaDoTempo';

const projetos = [
    {
        etiqueta: 'Em desenvolvimento', titulo: 'App de café',
        topicos: [
            'Caderno para guardar os cafés tomados e anotar o preparo',
            'Aprendizado diário sobre café brasileiro',
            'Pensado primeiro para celular, com modo receita no tablet',
            'Leitura do rótulo por IA',
        ],
        tecnologias: 'React · TypeScript · Tailwind · Supabase',
    },
    { etiqueta: 'Em breve', titulo: 'App Capitólio' },
    { etiqueta: 'Projeto privado', titulo: 'Espion' },
    {
        etiqueta: 'Em desenvolvimento', titulo: 'Projeto com banco vetorial', destaque: 'Inatel',
        topicos: ['Desenvolvido na Iniciação Científica', 'Código não público por restrições do projeto'],
    },
    {
        etiqueta: 'Em uso por clientes', titulo: 'Site de vendas de queijos',
        topicos: ['Catálogo de produtos', 'Pedidos online'],
        tecnologias: 'React · JavaScript · Vitest',
        site: 'https://produtoscapitolio.netlify.app/',
        link: 'https://github.com/andre14dev/site_queijo',
    },
    {
        etiqueta: 'Freelancer', titulo: 'Protótipo App Engremec',
        topicos: ['Site de gestão de IoT para linha de produção', 'Entregue em 5 dias para apresentação de um TCC'],
    },
];

// completa até 10 espaços com "Em breve"
const TOTAL = 10;
const porNome = (nome) => projetos.find((p) => p.titulo === nome);

const grupos = [
    { nome: 'Entregues', itens: ['Site de vendas de queijos', 'Protótipo App Engremec'].map(porNome) },
    { nome: 'Em desenvolvimento', itens: ['App de café', 'Projeto com banco vetorial'].map(porNome) },
];

const emBreve = [
    porNome('App Capitólio'),
    porNome('Espion'),
    ...Array.from({ length: TOTAL - projetos.length }, () => ({ etiqueta: 'Em breve', titulo: 'Novo projeto' })),
];

const subtitulo = 'mb-6 text-sm uppercase tracking-widest text-blue-500';

export default function Projetos() {
    return (
        <Secao id="projetos" conceito="Poiesis · o ato de criar" titulo="Projetos">
            <div className="flex flex-col gap-16">
                {grupos.map((grupo) => (
                    <div key={grupo.nome}>
                        <h3 className={subtitulo}>{grupo.nome}</h3>
                        <LinhaDoTempo itens={grupo.itens} />
                    </div>
                ))}
                <div data-aos="fade-up">
                    <h3 className={subtitulo}>Em breve</h3>
                    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {emBreve.map((p, i) => (
                            <li key={i} className="rounded-xl border border-dashed border-white/10 p-4">
                                <p className="font-semibold">{p.titulo}</p>
                                <p className="mt-1 text-sm text-gray-500">{p.etiqueta}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Secao>
    );
}
