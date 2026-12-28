const whatsapp = 'https://wa.me/5511961990862?text=' + encodeURIComponent('Olá! Gostaria de saber mais sobre a micropigmentação de sobrancelhas de R$ 850,00 e agendar uma avaliação.')

const etapas = [
  ['Avaliação e planejamento', 'A profissional conversa sobre suas expectativas e avalia a pele, os fios existentes e o formato das sobrancelhas. A indicação e a técnica são definidas individualmente.'],
  ['Desenho e escolha da cor', 'O desenho é planejado para respeitar as proporções do rosto. Formato e tonalidade são combinados com você antes da aplicação.'],
  ['Aplicação do pigmento', 'Com instrumento específico e agulhas próprias para o procedimento, a profissional implanta pigmentos na pele, seguindo o desenho aprovado.'],
  ['Orientações e acompanhamento', 'Ao final, você recebe orientações de cuidados e acompanhamento. A necessidade de retoque é avaliada após a cicatrização.'],
]
const perguntas = [
  ['É igual à henna?', 'Não. A henna colore temporariamente a superfície da pele e os fios. Na micropigmentação, o pigmento é implantado na pele e o efeito tem maior duração.'],
  ['Quanto tempo dura?', 'A duração varia conforme o tipo de pele, a técnica, os cuidados e a exposição ao sol. A profissional explica a expectativa para o seu caso durante a avaliação.'],
  ['O resultado muda durante a cicatrização?', 'Sim. A cor pode parecer mais intensa no início e mudar durante a cicatrização. O resultado deve ser avaliado depois desse processo, no prazo orientado pela profissional.'],
  ['Como funcionam os cuidados e o retoque?', 'Siga as orientações individuais de higiene, proteção e uso de produtos. Evite manipular ou remover as casquinhas. A necessidade, o prazo e as condições de eventual retoque são confirmados com a profissional.'],
]

export default function Micropigmentacao() {
  return <section id="micropigmentacao" aria-labelledby="micropigmentacao-titulo" className="px-5 lg:px-10 py-16 scroll-mt-6">
    <div className="max-w-[1260px] mx-auto">
      <p className="text-[#465947] uppercase tracking-[0.3em] text-sm font-bold mb-4">Seu olhar em destaque</p>
      <h2 id="micropigmentacao-titulo" className="font-serif text-4xl lg:text-5xl mb-5">Micropigmentação de sobrancelhas</h2>
      <p className="text-[#62594f] text-lg leading-relaxed max-w-3xl mb-5">A micropigmentação é um procedimento estético que implanta pigmentos na pele para preencher falhas e valorizar o desenho das sobrancelhas. O planejamento considera suas características e preferências, buscando um acabamento que combine com o seu rosto.</p>
      <p className="font-serif text-3xl text-[#465947] mb-8">R$ 850,00</p>
      <h3 className="font-serif text-3xl mb-6">Como é feito o procedimento?</h3>
      <ol className="grid md:grid-cols-2 gap-5 mb-12">
        {etapas.map(([titulo, texto], i) => <li key={titulo} className="rounded-3xl bg-[#fffdf9] border border-[#352e2a]/10 p-7"><p className="text-[#465947] text-sm font-bold mb-3">ETAPA {i + 1}</p><h4 className="font-serif text-2xl mb-3">{titulo}</h4><p className="text-[#62594f] leading-relaxed">{texto}</p></li>)}
      </ol>
      <h3 className="font-serif text-3xl mb-4">Resultados de micropigmentação no Romana</h3>
      <p className="text-[#62594f] leading-relaxed mb-8">Confira os resultados de antes e depois. Os resultados variam de pessoa para pessoa; a aparência e a cor podem mudar durante a cicatrização.</p>
      <div className="grid sm:grid-cols-2 gap-5 mb-12">
        {[1, 2, 4].map((i, indice) => <figure key={i} className="rounded-[26px] overflow-hidden bg-[#fffdf9] border border-[#352e2a]/15"><img src={i === 4 ? '/images/micropigmentacao-resultado-04-atualizado.webp' : `/images/micropigmentacao-resultado-0${i}.webp`} alt={`Comparativo de antes e depois de micropigmentação de sobrancelhas no Romana Hair Studio — resultado ${indice + 1}`} width={i === 4 ? 1254 : 1536} height={i === 1 ? 1523 : i === 2 ? 1471 : 1254} loading="lazy" className="w-full h-auto" /><figcaption className="px-5 py-3 text-sm text-[#62594f]">Micropigmentação · antes e depois {indice + 1}</figcaption></figure>)}
      </div>
      <h3 className="font-serif text-3xl mb-6">Dúvidas frequentes</h3>
      <div className="space-y-4 mb-8">{perguntas.map(([pergunta, resposta]) => <details key={pergunta} className="rounded-2xl border border-[#352e2a]/15 bg-[#fffdf9] p-5"><summary className="cursor-pointer font-bold text-[#465947]">{pergunta}</summary><p className="mt-4 text-[#62594f] leading-relaxed">{resposta}</p></details>)}</div>
      <p className="text-[#62594f] leading-relaxed mb-6">Antes de agendar, informe à profissional suas condições de saúde, medicamentos em uso e procedimentos anteriores na região, para avaliar a indicação e os cuidados necessários.</p>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center rounded-2xl bg-[#465947] px-8 py-4 text-white font-extrabold transition hover:-translate-y-1">Agendar avaliação de micropigmentação ↗</a>
    </div>
  </section>
}
