import { useEffect, useRef, useState } from 'react';
import Secao from './Secao';

const link = 'font-semibold text-blue-500 hover:underline';

export default function Estatua() {
    const fim = useRef(null);
    const [noFinal, setNoFinal] = useState(false);

    // a estátua fica parada e só gira quando o fim da seção aparece na tela
    useEffect(() => {
        const observador = new IntersectionObserver(([item]) => setNoFinal(item.isIntersecting));
        observador.observe(fim.current);
        return () => observador.disconnect();
    }, []);

    // carrega o visualizador 3D separado do resto do site
    useEffect(() => {
        import('@google/model-viewer').then(({ ModelViewerElement }) => {
            // mantém a resolução cheia, sem reduzir para ganhar desempenho
            ModelViewerElement.minimumRenderScale = 1;
        });
    }, []);

    return (
        <Secao id="inspiracao" conceito="Empeiria · aprender pela experiência" titulo="Inspiração">
            <div data-aos="fade-up" className="max-w-2xl flex flex-col gap-4 text-gray-400 leading-relaxed">
                <p>Assim como Bernardino Telesio defendia compreender a natureza a partir da experiência, acredito que o conhecimento se fortalece quando colocado em prática.</p>
                <p>É essa a filosofia que procuro levar comigo: aprender continuamente, explorar novas possibilidades e transformar o que estudo em algo concreto.</p>
                <p className="border-l-2 border-[#2563EB] pl-4 text-white">Afinal, é na união entre conhecimento e experiência que surgem novas ideias, soluções e oportunidades de evolução.</p>
            </div>
            <model-viewer
                src="/bernardino.glb"
                alt="Estátua de Bernardino Telesio sentado sobre um pedestal"
                camera-controls=""
                auto-rotate={noFinal ? '' : undefined}
                auto-rotate-delay="0"
                interaction-prompt="none"
                camera-orbit="0deg 82deg 77%"
                min-camera-orbit="auto auto 35%"
                touch-action="pan-y"
                loading="lazy"
                style={{ width: '100%', height: '110vh', minHeight: '28rem' }}
            />
            <p ref={fim} className="mt-3 text-sm text-gray-500">
                Modelo:{' '}
                <a href="https://sketchfab.com/3d-models/bernardino-telesio-piazza-xv-marzo-cosenza-8f78e74d4c004d30918525b533e718e6" target="_blank" rel="noopener noreferrer" className={link}>Bernardino Telesio Piazza XV Marzo - Cosenza</a>
                {' '}por{' '}
                <a href="https://sketchfab.com/Diego.De.Benedittis" target="_blank" rel="noopener noreferrer" className={link}>Diego.De.Benedittis</a>,
                {' '}
                <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className={link}>CC BY 4.0</a>, comprimido para a web.
            </p>
        </Secao>
    );
}
