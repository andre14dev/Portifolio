// lista única do menu, usada no computador e no celular
const secoes = [
    { nome: 'Prazer André', id: 'sobre' },
    { nome: 'Conhecimentos', id: 'conhecimentos' },
    { nome: 'Experiência', id: 'experiencia' },
    { nome: 'Projetos', id: 'projetos' },
];

export default function Links({ animado = false, aoClicar }) {
    return secoes.map((secao, i) => (
        <a
            key={secao.id}
            href={`#${secao.id}`}
            onClick={aoClicar}
            className="text-base tracking-wide transition-colors hover:text-blue-500"
            {...(animado && {
                'data-aos': 'fade-down',
                'data-aos-easing': 'linear',
                'data-aos-duration': 1000 + i * 500,
            })}
        >
            {secao.nome}
        </a>
    ));
}
