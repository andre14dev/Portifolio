// lista em linha do tempo, usada em Experiência e Projetos
export default function LinhaDoTempo({ itens }) {
    return (
        <ol className="border-l border-white/10">
            {itens.map((item, i) => (
                <li key={i} data-aos="fade-up" className="relative pl-8 pb-16 last:pb-0">
                    <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-[#2563EB]" />
                    <p className="text-sm text-gray-500 mb-2">{item.etiqueta}</p>
                    <h3 className="font-semibold text-lg leading-relaxed">
                        {item.titulo}
                        {item.destaque && <span className="text-blue-500"> · {item.destaque}</span>}
                    </h3>
                    {item.topicos && (
                        <ul className="mt-5 flex max-w-3xl flex-col gap-3 list-disc pl-5 marker:text-blue-500 text-gray-400 leading-relaxed">
                            {item.topicos.map((topico) => (
                                <li key={topico}>{topico}</li>
                            ))}
                        </ul>
                    )}
                    {item.tecnologias && <p className="mt-4 text-sm text-gray-500">{item.tecnologias}</p>}
                    {(item.site || item.link) && (
                        <div className="mt-4 flex gap-6">
                            {[['Ver site', item.site], ['Ver código', item.link]].map(([texto, url]) => url && (
                                <a key={texto} href={url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                    {texto}
                                </a>
                            ))}
                        </div>
                    )}
                </li>
            ))}
        </ol>
    );
}
