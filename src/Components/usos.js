// onde cada conhecimento foi usado (o nome precisa ser igual ao da pílula)
const druid = 'DRUID';
const dotadot = 'DotaDot';
const huawei = 'INATEL / Huawei';
const cafe = 'App de café';
const queijos = 'Site de vendas de queijos';
const ic = 'Projeto com banco vetorial (Iniciação Científica)';
const portfolio = 'Este portfólio';

const usos = {
    'C++': ['Inatel: disciplinas do curso'],
    'Linux': ['Projetos pessoais com hardware antigo', 'Uso pessoal no dia a dia'],
    'Metodologias ágeis': ['Inatel', `Em todos os trabalhos: ${druid}, ${huawei} e ${dotadot}`],
    'Spring Boot': ['Projeto pessoal a caminho'],
    'NestJS (noções)': ['Projeto pessoal a caminho'],
    'Java 7 e 21': [`${druid}: scripts Java 7 em produção para hardwares de telecom`],
    'Python': [`${druid}: Portal FTTP`, `${dotadot}: automação de processos internos`],
    'SQL': [`${dotadot}: back-end com MySQL`],
    'HTML': [portfolio],
    'CSS': [portfolio],
    'JavaScript (noções)': [queijos, portfolio],
    'TypeScript (noções)': [cafe],
    'APIs REST': [`${dotadot}: integrações`],
    'HTTP': [`${dotadot}: integrações com APIs REST`],
    'Testes funcionais': [`${druid}: validação de funcionalidades`, `${dotadot}: manutenção de sistemas`],
    'RAG': [ic],
    'Bancos de dados vetoriais': [ic],
    'React': [queijos, cafe, portfolio],
    'Tailwind CSS': [cafe, portfolio],
    'PostgreSQL': [`${cafe}: banco com Supabase`],
    'MySQL': [`${dotadot}: automação de processos internos`],
    'Máquinas virtuais': [`${druid}: testes e gestão de máquinas virtuais`],
    'Docker': [druid],
    'Programação Orientada a Objetos': [`${druid}: Python no Portal FTTP`],
    'Versionamento': [portfolio, queijos],
    'Arquitetura de software (foco em 2027)': ['Meu foco de estudo em 2027'],
    'Git': [portfolio, queijos],
    'GitHub': [portfolio, queijos],
    'JIRA': [`${huawei}: gestão de projetos`],
    'Confluence': [`${huawei}: gestão de projetos`],
    'Figma': [`${dotadot}: protótipos de interfaces`],
};

export default usos;
