import { Link } from 'react-router-dom';

export default function Links() {

    const estiloLG = 'text-base tracking-wide transition-colors hover:text-yellow-500';

    const botoes = [
        { nome: 'Prazer André', link: '#' },
        { nome: 'Conhecimentos', link: '#' },
        { nome: 'Trabalhos', link: '#' },
        { nome: 'Projetos', link: '#' },
        { nome: 'Extras', link: '#' },
    ];
    
    return (
        <div>
            {botoes.map((botao ) => (
                <Link key={botao.path} className={estiloBase} to={botao.path}>
                    {botao.nome}
                </Link>
            ))}
        </div>
    );
}



