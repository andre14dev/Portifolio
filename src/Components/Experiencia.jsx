import Secao from './Secao';

const experiencias = [
    {
        cargo: 'Estagiário de Desenvolvimento', empresa: 'DRUID', periodo: 'Mar/2026 – Atual',
        topicos: [
            'Implementação de cadastros junto às operadoras',
            'Testes em diferentes ambientes e validação de funcionalidades',
            'Antes: manutenção de scripts em Java',
            'Antes: desenvolvimento em Python',
        ],
    },
    {
        cargo: 'Estagiário em Projetos de Telecomunicações', empresa: 'INATEL / Huawei', periodo: 'Ago/2025 – Dez/2025',
        topicos: [
            'Validação de projetos',
            'Alinhamento técnico entre equipes',
            'Gestão com JIRA e Confluence',
            'Treinamento de novos estagiários',
        ],
    },
    {
        cargo: 'Desenvolvedor Jr / Estagiário', empresa: 'DotaDot', periodo: 'Nov/2024 – Jun/2025',
        topicos: [
            'Back-end com Python e MySQL',
            'Integrações com APIs REST',
            'Testes funcionais',
            'Protótipos no Figma',
        ],
    },
    {
        cargo: 'Estagiário em Projetos de Telecomunicações', empresa: 'INATEL / Huawei', periodo: 'Ago/2023 – Nov/2024',
        topicos: [
            'Projetos e plantas baixas em AutoCAD para sites 5G',
            'Documentação técnica',
        ],
    },
];

export default function Experiencia() {
    return (
        <Secao id="experiencia" conceito="Práxis · a teoria posta em ação" titulo="Experiência">
            <ol className="border-l border-white/10">
                {experiencias.map((e) => (
                    <li key={e.periodo} data-aos="fade-up" className="relative pl-8 pb-16 last:pb-0">
                        <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-[#2563EB]" />
                        <p className="text-sm text-gray-500 mb-2">{e.periodo}</p>
                        <h3 className="font-semibold text-lg leading-relaxed">{e.cargo} <span className="text-blue-500">· {e.empresa}</span></h3>
                        <ul className="mt-5 flex flex-col gap-3 list-disc pl-5 marker:text-blue-500 text-gray-400 leading-relaxed">
                            {e.topicos.map((topico) => (
                                <li key={topico}>{topico}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
        </Secao>
    );
}
