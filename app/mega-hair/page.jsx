import HeaderBooking from '../HeaderBooking'

export const metadata = {
  title: 'Mega Hair na Vila Romana e Lapa | Aplicação com Cabelo do Sul',
  description: 'Aplicação de Mega Hair com cabelo brasileiro do Sul e outros tipos de cabelo na Vila Romana, Lapa. Fita adesiva, microlink, nanocápsulas, ponto americano e queratina. A partir de R$ 2.500, em até 12x.',
  openGraph: { title: 'Mega Hair na Vila Romana e Lapa | Aplicação com Cabelo do Sul', description: 'Aplicação de Mega Hair com cabelo brasileiro do Sul e outros tipos de cabelo na Vila Romana, Lapa. Fita adesiva, microlink, nanocápsulas, ponto americano e queratina. A partir de R$ 2.500, em até 12x.' },
  alternates: { canonical: '/mega-hair' },
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.romanahairstudio.com.br/mega-hair#service",
  "name": "Venda de cabelo, aplicação e manutenção de Mega Hair",
  "description": "Venda de cabelo brasileiro do Sul, aplicação e manutenção de Mega Hair na Vila Romana, Lapa, São Paulo, com avaliação personalizada.",
  "url": "https://www.romanahairstudio.com.br/mega-hair",
  "provider": {
    "@id": "https://www.romanahairstudio.com.br/#business"
  },
  "areaServed": [
    { "@type": "Place", "name": "Vila Romana, São Paulo - SP" },
    { "@type": "Place", "name": "Lapa, São Paulo - SP" }
  ],
  "serviceType": [
    "Mega Hair com queratina",
    "Mega Hair com fita adesiva",
    "Mega Hair com ponto americano",
    "Mega Hair com microlink",
    "Mega Hair com nanocápsulas",
    "Manutenção de Mega Hair"
  ]
}

const whatsapp = 'https://wa.me/5511961990862?text=Ol%C3%A1%21%20Vim%20pela%20p%C3%A1gina%20de%20Mega%20Hair%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.'

const whatsappManutencao = 'https://wa.me/5511961990862?text=' + encodeURIComponent('Olá! Gostaria de avaliar meu Mega Hair para manutenção.')
const whatsappCompra = 'https://wa.me/5511961990862?text=' + encodeURIComponent('Olá! Gostaria de consultar os cabelos disponíveis para Mega Hair e os valores.')

const results = [
  { src: '/images/Cintia2-1.webp', alt: 'Resultado de Mega Hair com acabamento natural' },
  { src: '/images/IMG_3811.webp', alt: 'Resultado de Mega Hair realizado no Romana Hair Studio' },
  { src: '/images/h2.webp', alt: 'Cabelo longo após aplicação de Mega Hair' },
  { src: '/images/depois-paloma.webp', alt: 'Transformação com Mega Hair na Vila Romana' },
  { src: '/images/Mega (2).webp', alt: 'Mega Hair com comprimento e acabamento natural' },
  { src: '/images/Mega (4).webp', alt: 'Resultado de alongamento capilar na Vila Romana' },
  { src: '/images/Mega (6).webp', alt: 'Resultado de Mega Hair com volume e movimento' },
  { src: '/images/Mega (7).webp', alt: 'Cabelo longo após transformação com Mega Hair' },
  { src: '/images/IMG_3916.webp', alt: 'Aplicação de Mega Hair cacheado com acabamento natural' },
  { src: '/images/Mega (10).webp', alt: 'Transformação real de Mega Hair no Romana Hair Studio' },
  { src: '/images/IMG_1200.webp', alt: 'Resultado real de Mega Hair no Romana Hair Studio' },
  { src: '/images/IMG_4374.webp', alt: 'Mega cacheado no Romana Hair Studio' },
]

const techniques = [
  ['Fita adesiva', 'Faixas finas e planas, rentes à raiz. Ficam discretas e são indicadas para quem quer volume com acabamento leve.'],
  ['Microlink', 'Pequenos anéis prendem as mechas sem cola nem calor. Uma opção prática para alongar e dar volume.'],
  ['Nanocápsulas', 'Pontos de fixação bem pequenos e discretos, que favorecem um acabamento delicado.'],
  ['Ponto americano', 'Mechas fixadas em pequenos pontos. Técnica versátil; na avaliação vemos se ela atende também cabelos mais curtos.'],
  ['Queratina', 'Mechas fixadas em pequenas cápsulas de queratina, distribuídas conforme a densidade e o objetivo de cada cliente.'],
]

const pricing = [
  ['Mega Hair com cabelo', 'a partir de R$\u00a02.500'],
  ['Manutenção', 'a partir de R$\u00a0350'],
  ['Pagamento', 'em até 12x sem juros'],
]

const care = [
  ['Higienização cuidadosa', 'Orientamos a lavagem e a secagem adequadas para preservar os fios e os pontos de aplicação.'],
  ['Manutenção programada', 'Fazemos manutenção de Mega Hair na Vila Romana, Lapa. Em geral, o intervalo é de 60 a 90 dias, variando conforme o crescimento do cabelo, a técnica e os cuidados de cada cliente.'],
  ['Rotina personalizada', 'Cada cabelo recebe recomendações próprias de escovação, produtos e cuidados em casa.'],
]

const faqs = [
  ['Vocês vendem cabelo para Mega Hair?', 'Sim. Nosso foco é o cabelo brasileiro do Sul, de alta qualidade, e também trabalhamos com outros tipos de cabelo. Entre em contato para consultar disponibilidade, comprimento, textura, quantidade e valores. Nossa equipe orienta a escolha conforme o resultado desejado.'],
  ['Fazem manutenção de Mega Hair colocado em outro salão?', 'Sim, atendemos clientes que fizeram o alongamento em outros salões, mediante avaliação do cabelo, da técnica e das condições dos pontos de aplicação. O orçamento é definido após essa avaliação.'],
  ['Quais técnicas vocês oferecem?', 'Trabalhamos com queratina, fita adesiva, ponto americano, microlink e nanocápsulas. A indicação é definida após avaliarmos o cabelo, o objetivo e a rotina da cliente.'],
  ['Quais opções de cabelo estão disponíveis?', 'Nosso destaque é o cabelo brasileiro do Sul, de alta qualidade. Também trabalhamos com outros tipos de cabelo. A cliente participa da escolha da opção mais adequada ao resultado desejado.'],
  ['O resultado pode ficar natural?', 'Sim. Cor, textura, quantidade de cabelo e distribuição dos fios são planejadas para buscar integração e movimento natural.'],
  ['Quando devo fazer a manutenção?', 'O intervalo varia de cliente para cliente, mas normalmente consideramos um período de 60 a 90 dias. A orientação final depende da técnica, do crescimento e dos cuidados com os fios.'],
  ['Posso escolher comprimento e volume?', 'Durante a avaliação, alinhamos suas referências e indicamos uma composição compatível com o seu cabelo e com o resultado que você deseja.'],
  ['Como recebo um orçamento?', 'Podemos conversar sobre uma estimativa inicial, mas o orçamento mais assertivo é apresentado após a avaliação presencial do cabelo e do resultado pretendido.'],
  ['Quais são as formas de pagamento?', 'O procedimento pode ser parcelado em até 12 vezes sem juros.'],
]

export default function MegaHairPage() {
  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#352e2a] selection:bg-[#dce5da] selection:text-[#352e2a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <header className="sticky top-0 z-50 bg-[#faf7f2] backdrop-blur-xl border-b border-[#352e2a]/15">
        <div className="max-w-[1260px] mx-auto px-5 lg:px-10 min-h-20 py-4 flex flex-wrap gap-4 items-center justify-between">
          <a href="/" className="flex items-center gap-3" aria-label="Romana Hair Studio — voltar para a página inicial">
            <img
              src="/images/romana-hair-studio-logo-oficial.webp"
              alt="Logo Romana Hair Studio"
              width="64"
              height="64"
              className="h-16 w-16 rounded-2xl border border-[#465947]/35 shadow-sm"
            />
            <div className="leading-none">
              <div className="font-serif italic text-3xl tracking-wide">Romana</div>
              <div className="font-serif italic text-base text-[#62594f] ml-12 -mt-1">Hair Studio</div>
            </div>
          </a>
          <nav className="hidden xl:flex items-center gap-5 text-xs uppercase tracking-[0.12em] font-semibold text-[#62594f]">
            <a className="hover:text-[#465947] transition" href="#tecnicas">Técnicas</a>
            <a className="hover:text-[#465947] transition" href="#resultados">Resultados</a>
            <a className="hover:text-[#465947] transition" href="#avaliacao">Avaliação</a>
            <a className="hover:text-[#465947] transition" href="#cuidados">Cuidados</a>
            <a className="hover:text-[#465947] transition" href="#duvidas">Dúvidas</a>
          </nav>
          <HeaderBooking whatsapp={whatsapp} />
        </div>
      </header>

      <section className="relative z-10 pt-12 pb-20 lg:pt-20 lg:pb-28 px-5 lg:px-10 overflow-hidden">
        <div className="max-w-[1260px] mx-auto grid lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
          <div>
            <p className="text-[#465947] uppercase tracking-[0.3em] text-sm font-bold mb-5">Romana Hair Studio · São Paulo</p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[78px] leading-[0.96] tracking-[-0.035em] mb-7">
              Mega Hair na Vila Romana
              <span className="block italic text-[#465947]">Aplicação com cabelo brasileiro do Sul</span>
            </h1>
            <p className="max-w-xl text-[#62594f] text-lg lg:text-xl leading-relaxed mb-9">
              Alongamento e volume com resultado natural, feito por especialistas na Vila Romana, Lapa. Nosso destaque é o cabelo brasileiro do Sul, e também trabalhamos com outros tipos de cabelo. Técnicas: fita adesiva, microlink, nanocápsulas, ponto americano e queratina. A técnica é indicada na avaliação, conforme o seu cabelo e o resultado que você quer.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex justify-center rounded-2xl bg-[#465947] px-8 py-5 text-white font-extrabold uppercase tracking-wide shadow-sm hover:-translate-y-1 transition">
                Agendar avaliação de Mega Hair
              </a>
              <a href={whatsappManutencao} target="_blank" rel="noreferrer" className="inline-flex justify-center rounded-2xl border border-[#465947] px-8 py-5 font-extrabold uppercase tracking-wide hover:bg-[#465947] hover:text-white transition">
                Fazer manutenção
              </a>
            </div>
            <dl className="mt-9 grid sm:grid-cols-3 max-w-xl rounded-2xl border border-[#465947]/25 bg-[#fffdf9] divide-y sm:divide-y-0 sm:divide-x divide-[#465947]/15">
              {pricing.map(([label, value]) => (
                <div key={label} className="px-4 py-3 sm:p-4 flex sm:block items-baseline justify-between gap-3">
                  <dt className="text-[#62594f] text-xs uppercase tracking-[0.08em] font-bold sm:mb-1">{label}</dt>
                  <dd className="font-serif text-lg leading-tight text-[#352e2a] text-right sm:text-left">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-h-[520px] lg:min-h-[650px] rounded-[34px] overflow-hidden border border-[#352e2a]/15 shadow-sm">
            <img src="/images/h2.webp" alt="Resultado de Mega Hair no Romana Hair Studio" className="absolute inset-0 w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#faf7f2]/95 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-[#352e2a]/15 bg-[#faf7f2] backdrop-blur p-5">
              <p className="text-[#465947] uppercase tracking-[0.22em] text-xs font-bold mb-2">Atendimento personalizado</p>
              <p className="text-[#62594f]">Planejamento de cor, comprimento, volume e manutenção para o seu cabelo.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 lg:px-10 pb-16">
        <div className="max-w-[1260px] mx-auto">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="font-serif text-3xl lg:text-4xl">Resultados reais no Romana</h2>
            <a href="#resultados" className="text-sm font-bold text-[#465947] underline underline-offset-4 whitespace-nowrap">Ver mais</a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {results.filter((r) => r.src !== '/images/h2.webp').slice(0, 4).map((result) => (
              <img key={result.src} src={result.src} alt={result.alt} loading="lazy" className="w-full aspect-[3/4] object-cover object-top rounded-[20px] border border-[#352e2a]/15" />
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 lg:px-10 pb-16">
        <div className="max-w-[1260px] mx-auto grid md:grid-cols-3 gap-5">
          <article className="rounded-[26px] border border-[#465947]/25 bg-[#dce5da] p-8">
            <h2 className="font-serif text-3xl mb-4">Aplicação de Mega Hair</h2>
            <p className="text-[#62594f] leading-relaxed">Colocamos Mega Hair com cabelo brasileiro do Sul, de alta qualidade, e também com outros tipos de cabelo. Na avaliação, alinhamos comprimento, volume e cor, indicamos a técnica mais adequada ao seu cabelo e passamos o orçamento.</p>
            <p className="text-[#62594f] leading-relaxed mt-4">Aplicação com cabelo a partir de R$ 2.500, em até 12x sem juros.</p>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex mt-6 rounded-2xl bg-[#465947] px-6 py-4 text-white font-bold">Quero colocar Mega Hair</a>
          </article>
          <article className="rounded-[26px] border border-[#465947]/25 bg-[#dce5da] p-8">
            <h2 className="font-serif text-3xl mb-4">Manutenção de Mega Hair</h2>
            <p className="text-[#62594f] leading-relaxed">Fazemos manutenção de Mega Hair e atendemos também quem colocou o alongamento em outro salão. Na avaliação, verificamos a técnica, o estado do cabelo e a fixação para orientar o que precisa ser feito e passar o orçamento. Manutenção a partir de R$ 350.</p>
            <p className="text-[#62594f] leading-relaxed mt-4">Se você souber qual técnica usa, conte para a gente no WhatsApp. Se preferir, pode mandar fotos do seu Mega Hair para facilitar a conversa inicial.</p>
            <a href={whatsappManutencao} target="_blank" rel="noreferrer" className="inline-flex mt-6 rounded-2xl bg-[#465947] px-6 py-4 text-white font-bold">Quero avaliar meu Mega Hair</a>
          </article>
          <article className="rounded-[26px] border border-[#465947]/25 bg-[#fffdf9] p-8">
            <h2 className="font-serif text-3xl mb-4">Venda de cabelo para Mega Hair</h2>
            <p className="text-[#62594f] leading-relaxed">Se você quer comprar cabelo para colocar um Mega Hair, aumentar o volume ou renovar seu alongamento, fale com a nossa equipe. Nosso foco é o cabelo brasileiro do Sul, de alta qualidade, e também trabalhamos com outros tipos de cabelo. Conte qual cor, comprimento e textura você procura para consultarmos as opções disponíveis e os valores.</p>
            <p className="text-[#62594f] leading-relaxed mt-4">Se ainda estiver em dúvida, mande uma foto do seu cabelo e uma referência do resultado que gostaria de alcançar.</p>
            <a href={whatsappCompra} target="_blank" rel="noreferrer" className="inline-flex mt-6 rounded-2xl bg-[#465947] px-6 py-4 text-white font-bold">Quero consultar cabelos e valores</a>
          </article>
        </div>
      </section>

      <section className="relative z-10 px-5 lg:px-10 pb-24">
        <div className="max-w-[1260px] mx-auto grid md:grid-cols-3 gap-5">
          {[
            ['Resultado sob medida', 'A aplicação é planejada de acordo com sua base, objetivo e estilo.'],
            ['Integração e movimento', 'Buscamos harmonia entre os fios aplicados e o seu cabelo natural.'],
            ['Acompanhamento', 'Você recebe orientações para cuidar do resultado após o atendimento.'],
          ].map(([title, text]) => (
            <article key={title} className="rounded-[24px] border border-[#352e2a]/15 bg-[#fffdf9] p-7 lg:p-9">
              <div className="text-[#465947] text-2xl mb-4">✓</div>
              <h2 className="font-serif text-2xl mb-3">{title}</h2>
              <p className="text-[#62594f] leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="tecnicas" className="relative z-10 px-5 lg:px-10 py-24 bg-[#eadfd2]/45 scroll-mt-20">
        <div className="max-w-[1260px] mx-auto">
          <div className="grid lg:grid-cols-[0.78fr_1.22fr] gap-12 items-end mb-12">
            <div>
              <p className="text-[#465947] uppercase tracking-[0.3em] text-sm font-bold mb-4">Técnicas disponíveis</p>
              <h2 className="font-serif text-4xl lg:text-6xl leading-tight">Uma indicação para cada cabelo e objetivo</h2>
            </div>
            <p className="text-[#62594f] text-lg leading-relaxed max-w-2xl lg:ml-auto">
              Nosso foco é o cabelo brasileiro do Sul, de alta qualidade, e também trabalhamos com outros tipos de cabelo. A escolha da técnica é feita na avaliação presencial, considerando a base natural, a densidade dos fios, a rotina e o acabamento desejado.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
            {techniques.map(([title, text], index) => (
              <article key={title} className="rounded-[24px] border border-[#352e2a]/15 bg-[#fffdf9] p-7 hover:border-[#465947]/55 transition">
                <div className="text-[#465947] text-sm font-black tracking-[0.18em] mb-5">0{index + 1}</div>
                <h3 className="font-serif text-2xl mb-4">{title}</h3>
                <p className="text-[#62594f] text-sm leading-relaxed">{text}</p>
              </article>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <article className="rounded-[26px] border border-[#465947]/25 bg-[#dce5da] p-8">
              <p className="text-[#465947] uppercase tracking-[0.22em] text-xs font-bold mb-3">Orçamento e pagamento</p>
              <h3 className="font-serif text-3xl mb-4">Quanto custa o Mega Hair?</h3>
              <p className="text-[#62594f] leading-relaxed">A aplicação com cabelo começa em R$ 2.500 e a manutenção em R$ 350. O valor final depende do cabelo escolhido, da quantidade de fios e da técnica, e é confirmado na avaliação presencial. Pagamento em até 12x sem juros.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="resultados" className="relative z-10 px-5 lg:px-10 py-24 bg-[#eadfd2]/45 scroll-mt-20">
        <div className="max-w-[1260px] mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-[#465947] uppercase tracking-[0.3em] text-sm font-bold mb-4">Resultados reais</p>
            <h2 className="font-serif text-4xl lg:text-6xl mb-5">Transformações realizadas no Romana</h2>
            <p className="text-[#62594f] text-lg leading-relaxed">Referências de trabalhos do salão para você conhecer diferentes possibilidades de comprimento, volume e acabamento.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map((result) => (
              <div key={result.src} className="relative aspect-[4/5] rounded-[28px] overflow-hidden border border-[#352e2a]/15 bg-[#eadfd2] group">
                <img src={result.src} alt={result.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#faf7f2]/95 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 rounded-full bg-[#465947] text-white px-4 py-2 text-xs font-black uppercase tracking-wide">Resultado real</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="avaliacao" className="relative z-10 px-5 lg:px-10 py-24 bg-[#faf7f2] scroll-mt-20">
        <div className="max-w-[1160px] mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-14 items-start">
          <div>
            <p className="text-[#465947] uppercase tracking-[0.3em] text-sm font-bold mb-4">Avaliação personalizada</p>
            <h2 className="font-serif text-4xl lg:text-6xl leading-tight mb-6">O primeiro passo para um resultado bem planejado</h2>
            <p className="text-[#62594f] text-lg leading-relaxed">A avaliação nos permite entender as condições do cabelo e alinhar o que é possível fazer com segurança e naturalidade.</p>
          </div>
          <div className="space-y-4">
            {[
              ['01', 'Entendemos seu objetivo', 'Conversamos sobre comprimento, volume, cor, acabamento e referências.'],
              ['02', 'Avaliamos o cabelo', 'Observamos a base natural, a densidade dos fios e a rotina de cuidados.'],
              ['03', 'Planejamos a aplicação', 'Definimos uma proposta personalizada e explicamos os cuidados e a manutenção.'],
              ['04', 'Apresentamos o orçamento', 'O valor é calculado conforme a necessidade de cada transformação.'],
            ].map(([number, title, text]) => (
              <article key={number} className="grid grid-cols-[56px_1fr] gap-5 rounded-[22px] border border-[#352e2a]/15 bg-[#fffdf9] p-6">
                <div className="w-14 h-14 rounded-full bg-[#465947] text-white flex items-center justify-center font-black">{number}</div>
                <div><h3 className="font-serif text-2xl mb-2">{title}</h3><p className="text-[#62594f] leading-relaxed">{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cuidados" className="relative z-10 px-5 lg:px-10 py-24 bg-[#eadfd2]/45 scroll-mt-20">
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-[#465947] uppercase tracking-[0.3em] text-sm font-bold mb-4">Cuidados e manutenção</p>
            <h2 className="font-serif text-4xl lg:text-6xl mb-5">A beleza do resultado continua em casa</h2>
            <p className="text-[#62594f] text-lg">As orientações podem variar conforme o cabelo e a técnica indicada durante a avaliação.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {care.map(([title, text]) => (
              <article key={title} className="rounded-[26px] border border-[#352e2a]/15 bg-[#fffdf9] p-8">
                <div className="w-12 h-[2px] bg-[#465947] mb-6" />
                <h3 className="font-serif text-2xl mb-4">{title}</h3>
                <p className="text-[#62594f] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="duvidas" className="relative z-10 px-5 lg:px-10 py-24 bg-[#faf7f2] scroll-mt-20">
        <div className="max-w-[920px] mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#465947] uppercase tracking-[0.3em] text-sm font-bold mb-4">Dúvidas frequentes</p>
            <h2 className="font-serif text-4xl lg:text-6xl">Antes de agendar sua avaliação</h2>
          </div>
          <div className="space-y-4">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-[20px] border border-[#352e2a]/15 bg-[#fffdf9] p-6 open:border-[#465947]/60">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-6 font-bold text-lg">
                  {question}<span className="text-[#465947] text-2xl group-open:rotate-45 transition">+</span>
                </summary>
                <p className="text-[#62594f] leading-relaxed pt-4 pr-10">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 lg:px-10 pb-24 bg-[#faf7f2]">
        <div className="max-w-[1100px] mx-auto rounded-[34px] border border-[#465947]/35 bg-[#dce5da] p-8 lg:p-14 text-center">
          <p className="text-[#465947] uppercase tracking-[0.28em] text-sm font-bold mb-4">Romana Hair Studio</p>
          <h2 className="font-serif text-4xl lg:text-6xl mb-6">Onde estamos</h2>
          <p className="text-[#62594f] text-lg max-w-2xl mx-auto mb-9">O Romana Hair Studio fica na Rua Roma, 236, na Vila Romana, em São Paulo. Fale com a nossa equipe pelo WhatsApp para consultar valores, disponibilidade e horários.</p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex rounded-2xl bg-[#465947] px-9 py-5 text-white font-extrabold uppercase tracking-wide hover:scale-105 transition">Agendar minha avaliação</a>
          <p className="text-[#62594f] text-sm mt-7">Tel. (11) 3805-3149 — (11) 2609-3149 — (11) 96199-0862 — Estacionamento no local para clientes.</p>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#352e2a]/15 bg-[#eadfd2]/45 px-5 py-8">
        <div className="max-w-[1260px] mx-auto flex flex-col sm:flex-row gap-4 items-center justify-between text-sm text-[#62594f]">
          <p>Romana Hair Studio — Beleza, cuidado e transformação.</p>
          <a href="/" className="text-[#465947] font-bold hover:text-[#352e2a] transition">Voltar à página inicial</a>
        </div>
      </footer>
    </main>
  )
}
