import Secao from './Secao';
import LinhaDoTempo from './LinhaDoTempo';

const experiencias = [
    {
        etiqueta: 'Mar/2026 – Atual', titulo: 'Estagiário de Desenvolvimento', destaque: 'DRUID',
        topicos: [
            'Implementação de cadastros junto às operadoras, acompanhando o processo',
            'Testes em diferentes ambientes e validação de funcionalidades',
            'Apoio à equipe na identificação e resolução de dúvidas',
            'Antes: manutenção de scripts Java 7 em produção para hardwares embarcados de telecom',
            'Antes: desenvolvimento em Python com orientação a objetos no Portal FTTP',
            'Testes e gestão de máquinas virtuais, com validação da integridade dos serviços',
            'Parada e subida de clusters de banco de dados em ordem, respeitando o quórum',
        ],
        tecnologias: 'Java · Python · Docker · POO · Máquinas virtuais · Banco de dados',
    },
    {
        etiqueta: 'Ago/2025 – Dez/2025', titulo: 'Estagiário em Projetos de Telecomunicações', destaque: 'INATEL / Huawei',
        topicos: [
            'Validação de projetos e de requisitos',
            'Alinhamento técnico entre equipes internas',
            'Gestão de projetos com JIRA e Confluence',
            'Condução de treinamentos para novos estagiários',
        ],
        tecnologias: 'JIRA · Confluence · Redes (Ethernet, SDH/OTN)',
    },
    {
        etiqueta: 'Nov/2024 – Jun/2025', titulo: 'Desenvolvedor Jr / Estagiário', destaque: 'DotaDot',
        topicos: [
            'Back-end com Python e MySQL para automação de processos internos',
            'Integrações com APIs REST',
            'Testes funcionais e manutenção de sistemas',
            'Prototipagem de interfaces no Figma',
        ],
        tecnologias: 'Python · MySQL · APIs REST · Figma',
    },
    {
        etiqueta: 'Ago/2023 – Nov/2024', titulo: 'Estagiário em Projetos de Telecomunicações', destaque: 'INATEL / Huawei',
        topicos: [
            'Elaboração de projetos e plantas baixas em AutoCAD para sites 5G',
            'Documentação técnica dos projetos',
        ],
        tecnologias: 'AutoCAD · 5G',
    },
];

export default function Experiencia() {
    return (
        <Secao id="experiencia" conceito="Práxis · a teoria posta em ação" titulo="Experiência">
            <LinhaDoTempo itens={experiencias} />
        </Secao>
    );
}
