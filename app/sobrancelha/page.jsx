import ServicoPage from '../ServicoPage'
import Micropigmentacao from './Micropigmentacao'
import BrowLamination from './BrowLamination'

const descricao = 'Design de sobrancelha e micropigmentação na Lapa, Vila Romana. Conheça o procedimento, veja resultados reais e agende sua avaliação no Romana Hair Studio.'

export const metadata = {
  title: 'Design e Micropigmentação de Sobrancelhas na Lapa, Vila Romana | Romana Hair Studio',
  description: descricao,
  alternates: { canonical: '/sobrancelha' },
  openGraph: { title: 'Design e Micropigmentação de Sobrancelhas na Lapa, Vila Romana | Romana Hair Studio', description: descricao },
}

const url = 'https://www.romanahairstudio.com.br/sobrancelha'
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': url + '#service',
  name: 'Design e micropigmentação de sobrancelhas',
  description: descricao,
  url,
  provider: { '@id': 'https://www.romanahairstudio.com.br/#business' },
  areaServed: { '@type': 'Place', name: 'Vila Romana, São Paulo - SP' },
  serviceType: ['Micropigmentação de sobrancelhas', 'Design de sobrancelha', 'Design de sobrancelha com henna ou coloração', 'Brow lamination'],
  offers: [
    { '@type': 'Offer', name: 'Micropigmentação de sobrancelhas', price: 850, priceCurrency: 'BRL', url },
    { '@type': 'Offer', name: 'Design de sobrancelha', price: 65, priceCurrency: 'BRL', url },
    { '@type': 'Offer', name: 'Design de sobrancelha com henna ou coloração', price: 105, priceCurrency: 'BRL', url },
    { '@type': 'Offer', name: 'Brow lamination', price: 100, priceCurrency: 'BRL', url },
  ],
}

const whatsapp = 'https://wa.me/5511961990862?text=' + encodeURIComponent('Olá! Vim pela página de sobrancelha do Romana e gostaria de agendar um horário.')

export default function SobrancelhaPage() {
  return <ServicoPage
    schema={schema}
    whatsapp={whatsapp}
    eyebrow="Romana Hair Studio · Lapa, Vila Romana"
    titulo="Design e micropigmentação de sobrancelhas"
    destaque="na Lapa, Vila Romana."
    intro="Sobrancelhas desenhadas de acordo com o formato do seu rosto, com design e micropigmentação personalizada. Design por R$ 65, com henna ou coloração por R$ 105 e brow lamination por R$ 100, na Rua Roma, 236, Lapa, Vila Romana."
    capa={{ src: '/images/sobrancelha-resultado-03.webp', alt: 'Antes e depois de design de sobrancelha com coloração no Romana Hair Studio' }}
    servicos={[
      ['Micropigmentação de sobrancelhas', 'Implantação de pigmentos na pele para preencher falhas e valorizar o desenho, com planejamento individual.', 'R$ 850,00'],
      ['Design de sobrancelha', 'Limpeza e desenho dos fios respeitando o formato natural das sobrancelhas e o equilíbrio do rosto.', 'R$ 65'],
      ['Design com henna ou coloração', 'Design com aplicação de henna ou coloração para preencher falhas e destacar o desenho.', 'R$ 105'],
      ['Brow lamination', 'Técnica que alinha e disciplina os fios, deixando as sobrancelhas com aspecto mais cheio e penteado.', 'R$ 100'],
    ]}
    resultadosTitulo="Sobrancelhas feitas no Romana"
    resultados={[
      { src: '/images/sobrancelha-resultado-03.webp', alt: 'Antes e depois de design de sobrancelha com coloração' },
      { src: '/images/sobrancelha-resultado-02.webp', alt: 'Antes e depois de design de sobrancelha com desenho mais definido' },
      { src: '/images/sobrancelha-resultado-04.webp', alt: 'Antes e depois de design de sobrancelha arqueada' },
      { src: '/images/sobrancelha-resultado-01.webp', alt: 'Antes e depois de design de sobrancelha em sobrancelhas grossas' },
      { src: '/images/sobrancelha-resultado-05.webp', alt: 'Antes e depois de design de sobrancelha com henna' },
    ]}
    precos={[
      ['Micropigmentação de sobrancelhas', 'R$ 850,00'],
      ['Design de sobrancelha', 'R$ 65,00'],
      ['Design de sobrancelha com henna ou coloração', 'R$ 105,00'],
      ['Brow lamination', 'R$ 100,00'],
    ]}
    observacao="A técnica indicada é definida com a profissional no atendimento."
    relacionado={{ titulo: 'Cílios também', texto: 'Complete o olhar com alongamento de cílios ou lash lifting.', href: '/cilios', link: 'Ver cílios' }}
  >
    <BrowLamination />
    <Micropigmentacao />
  </ServicoPage>
}
