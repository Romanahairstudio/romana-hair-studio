import HeaderBooking from './HeaderBooking'
import LaserDayFaixa from './LaserDayFaixa'
import OnlineBooking from './OnlineBooking'

export const metadata = {
  title: 'Salão de Beleza na Lapa, Vila Romana | Romana Hair Studio',
  description: 'Salão de beleza na Lapa, Vila Romana: cabeleireiro, manicure, Mega Hair e estética na Rua Roma, 236, com estacionamento grátis. Agende pelo WhatsApp.',
  openGraph: { title: 'Salão de Beleza na Lapa, Vila Romana | Romana Hair Studio', description: 'Salão de beleza na Lapa, Vila Romana: cabeleireiro, manicure, Mega Hair e estética na Rua Roma, 236, com estacionamento grátis. Agende pelo WhatsApp.' },
  alternates: { canonical: '/' },
}

import Image from 'next/image'
import styles from './home.module.css'

export default function RomanaHairLandingPage() {
  const whatsapp = 'https://wa.me/5511961990862?text=Ol%C3%A1%2C%20vim%20pelo%20site%20do%20Romana%20e%20gostaria%20de%20mais%20informações%20sobre%20os%20serviços%20do%20Salão.'
  const whatsappFestas = 'https://wa.me/5511961990862?text=' + encodeURIComponent('Olá! Vim pelo site do Romana e gostaria de agendar um horário para as festas de fim de ano.')

  const services = [
    { title: 'Cabelo', text: 'Cortes, coloração, mechas, tratamentos e muito mais para realçar sua beleza.', icon: '✂', img: '/images/home/card-cabelo-novo.webp', alt: 'Cabelo loiro com camadas e finalização', fit: 'contain', href: '/cabeleireiro', linkText: 'Conheça os serviços de cabelo' },
    { title: 'Penteados', text: 'Produções personalizadas para celebrar cada ocasião com o seu estilo.', icon: '✦', img: '/images/home/card-penteados-novo.webp', alt: 'Coque baixo com acessório floral e mechas soltas', fit: 'contain', href: '/penteados', linkText: 'Resultados de Penteados, confira!' },
    { title: 'Mega Hair', text: 'Venda de cabelo, aplicação e manutenção de Mega Hair, com avaliação personalizada.', icon: '◖', img: '/images/home/card-mega-romana.webp', alt: 'Mega Hair castanho longo com pontas modeladas', fit: 'contain', href: '/mega-hair' },
    { title: 'Estética Facial', text: 'Limpeza de pele, peeling, microagulhamento, hidratação, revitalização e dermaplaning.', icon: '♕', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=700&auto=format&fit=crop', href: '/estetica-facial', linkText: 'Conheça os procedimentos' },
    { title: 'Estética Corporal', text: 'Drenagem linfática, massagens, criolipólise de placa e outros cuidados corporais.', icon: '♕', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=700&auto=format&fit=crop', alt: 'Massagem corporal relaxante em ambiente de spa', href: '/estetica-corporal', linkText: 'Conheça os procedimentos' },
    { title: 'Massagens e Bem-estar', text: 'Reflexologia, ventosaterapia, shiatsu, massagens e auriculoterapia. Confira valores e duração das sessões.', icon: '♡', img: '/images/home/massagens-bem-estar-romana.webp', alt: 'Massagens e Bem-estar no Romana Hair Studio', fit: 'contain', href: '/massagens-e-bem-estar', linkText: 'Conheça as sessões' },
    { title: 'Unhas', text: 'Manicure, pedicure, esmaltação em gel e acabamento impecável.', icon: '◈', img: '/images/home/card-unhas-esmalte-vermelho.webp', alt: 'Unhas com esmalte vermelho brilhante e laço dourado', fit: 'contain', href: '/unhas', linkText: 'Resultados de Unhas, Veja!' },
    { title: 'Sobrancelha e Cílios', text: 'Design de sobrancelha, micropigmentação, henna, brow lamination, alongamento de cílios e lash lifting.', icon: '✧', img: '/images/home/card-sobrancelha-cilios.webp', alt: 'Antes e depois de design de sobrancelha no Romana Hair Studio', fit: 'contain', href: '/sobrancelha', linkText: 'Veja o antes e depois' },
    { title: 'Maquiagem', text: 'Produções para valorizar sua beleza em cada ocasião.', icon: '✧', img: '/images/home/maquiagem-card.webp', alt: 'Maquiagem com olhos iluminados e acabamento delicado', fit: 'contain', href: '/maquiagem', linkText: 'Maquiagem para festas e valores' },
    { title: 'Podologia', text: 'Cuidados especializados para seus pés, com remoção de calosidades, cuidado com as unhas e atendimento personalizado.', icon: '♧', img: '/images/home/podologia-1.webp', alt: 'Procedimento de podologia com cuidado da planta do pé', href: '/podologia', linkText: 'Conheça o atendimento' },
    { title: 'Bronzeamento Artificial', text: 'Pele bronzeada com segurança, beleza e naturalidade.', icon: '☼', img: '/images/home/card-bronze-romana.webp', alt: 'Imagem de ambiente de bronzeamento com máquina horizontal e letreiro Romana', fit: 'contain', href: '/bronzeamento' },
    { title: 'Depilação a laser e a cera', text: 'Escolha a opção que combina com a sua rotina. O laser reduz os pelos progressivamente ao longo das sessões. A cera remove os pelos pela raiz e deixa a pele lisinha logo após o atendimento.', icon: '◇', img: '/images/home/card-depilacao-laser-e-cera.webp', alt: 'Aplicador de laser e recipiente com cera depilatória e espátula', fit: 'contain', href: '/depilacao-a-laser', linkText: 'Conheça as opções de depilação' },
    { title: 'Cabelo e Barba', text: 'Corte moderno, acabamento impecável e barba alinhada.', icon: '✦', img: '/images/home/cbm.webp'}
  ]

  const benefits = [
    { title: 'Atendimento Exclusivo', text: 'Você única, sempre especial', icon: '♛' },
    { title: 'Profissionais Especializados', text: 'Experiência e atualização constante', icon: '◇' },
    { title: 'Produtos Premium', text: 'Qualidade que você sente no resultado', icon: '☆' },
    { title: 'Ambiente Acolhedor', text: 'Conforto e bem-estar em cada detalhe', icon: '♡' }
  ]


  return (
    <main className={styles.home}>
      <a className={styles.skip} href="#conteudo">Ir para o conteúdo</a>
      <header className={styles.header}>
        <a href="#inicio" className={styles.logo} aria-label="Romana Hair Studio — início">Romana<span>Hair Studio</span></a>
        <nav aria-label="Navegação principal" className={styles.nav}>
          <a href="#servicos">Serviços</a><a href="#sobre">O Romana</a><a href="#transformacoes">Resultados</a><a href="#contato">Contato</a>
        </nav>
        <HeaderBooking whatsapp={whatsapp} />
      </header>

      <div className="natal-faixa">
        <span aria-hidden="true">✦</span>
        <p>Natal e Réveillon: garanta seu horário para as festas. <a href={whatsappFestas} target="_blank" rel="noreferrer">Agendar pelo WhatsApp ↗</a></p>
        <span aria-hidden="true">✦</span>
      </div>
      <LaserDayFaixa />

      <section id="inicio" className={styles.hero}>
        <div id="conteudo" className={styles.heroText}>
          <h1 className={styles.eyebrow}>SALÃO DE BELEZA NA LAPA, VILA ROMANA</h1>
          <p className={styles.heroTitle}>Sua beleza.<br />Seu estilo.<br /><em>Seu momento.</em></p>
          <p className={styles.intro}>Um espaço para cuidar de você na Lapa, Vila Romana. Conheça nossos serviços de cabelo, unhas e estética e encontre seu próximo momento de beleza.</p>
          <div className={styles.actions}>
            <a className={styles.button} href={whatsapp} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
            <OnlineBooking />
            <a className={styles.textLink} href="#servicos">Explore nossos serviços ↓</a>
          </div>
          <p className={styles.heroNote}>Cabelo, unhas e bem-estar. Tudo pertinho de você.</p>
        </div>
        <div className={styles.heroVisual}>
          <Image className={styles.heroImage} src="/images/home/fachada-romana-letreiro.webp" alt="Fachada e entrada do Romana Hair Studio na Rua Roma, 236, Lapa, Vila Romana, São Paulo" width={762} height={1020} sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 620px" priority />
          <span className={styles.photoCaption}>CUIDADO EM CADA DETALHE</span>
        </div>
      </section>

      <section aria-label="Nosso cuidado" className={styles.benefits}>
        {benefits.map((b) => <div key={b.title}><span aria-hidden="true">{b.icon}</span><div><p className={styles.benefitTitle}>{b.title}</p><p>{b.text}</p></div></div>)}
      </section>

      <section id="servicos" className={styles.section}>
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>BELEZA E BEM-ESTAR</p><h2>Um cuidado para<br /><em>cada parte de você.</em></h2></div><p>Do novo corte ao seu momento de pausa, encontre o cuidado que combina com você.</p></div>
        <div className={styles.services}>
          {services.map((service) => <article className={styles.card} key={service.title}>
            <div className={styles.cardImage}>{service.img.startsWith('https://') ? (
              <img src={service.img} alt={service.alt || service.title} loading="lazy" className={service.fit === 'contain' ? styles.contain : undefined} />
            ) : (
              <Image src={service.img} alt={service.alt || service.title} width={800} height={900} sizes="(max-width: 700px) calc((100vw - 56px) / 2), (max-width: 1440px) calc((90vw - 52px) / 3), 410px" className={service.fit === 'contain' ? styles.contain : undefined} />
            )}</div>
            <div className={styles.cardBody}><h3>{service.title}</h3><p>{service.text}</p><a className={styles.textLink} href={service.href || whatsapp} target={service.href ? undefined : '_blank'} rel={service.href ? undefined : 'noreferrer'}>{service.title === 'Podologia' ? 'Conheça o atendimento' : (service.linkText || (service.href ? 'Conheça os resultados' : 'Saiba mais pelo WhatsApp'))} <span aria-hidden="true">↗</span></a></div>
          </article>)}
        </div>
      </section>

      <section id="sobre" className={styles.about}>
        <Image src="/images/home/fundo.webp" alt="Ambiente do Romana Hair Studio" width={1514} height={559} sizes="(max-width: 768px) 90vw, 45vw" />
        <div><p className={styles.eyebrow}>PRAZER, ROMANA</p><h2>Entre, sinta-se bem.<br /><em>O momento é seu.</em></h2><p>Mais que um salão, somos um espaço de autoestima, cuidado e transformação. Aqui, você encontra atendimento humanizado, profissionais apaixonados e resultados que fazem a diferença.</p>
          <ul>{['Ambiente moderno e aconchegante', 'Técnicas atualizadas', 'Atendimento personalizado', 'Foco na sua satisfação'].map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
          <a className={styles.textLink} href={whatsapp} target="_blank" rel="noreferrer">Venha conhecer o Romana ↗</a>
        </div>
      </section>

      <section id="transformacoes" className={styles.section}>
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>FEITO NO ROMANA</p><h2>Resultados reais.<br /><em>Beleza do seu jeito.</em></h2></div><a className={styles.textLink} href="/resultados-cortes">Veja todos os resultados ↗</a></div>
        <div className={styles.results} style={{ gridTemplateColumns: 'minmax(0, 420px)' }}><a href="/resultados-cortes"><Image src="/images/home/j3.webp" alt="Cabelo em camadas com movimento, resultado do Romana Hair Studio" width={840} height={1493} sizes="(max-width: 480px) 90vw, 420px" /><span><span>Ver todos os resultados</span><span aria-hidden="true">↗</span></span></a></div>
      </section>

      <section id="depoimentos" className={styles.testimonials}>
        <p className={styles.eyebrow}>QUEM VEM, CONTA</p><h2>Carinho que <em>volta.</em></h2><p>Trechos de avaliações de clientes no Google.</p>
        <div>{[["Desde a recepção,todos os funcionários,higiene e quem cortou meu cabelo. Com certeza ganhou uma cliente.","Giorgya Queiroz Lara"],["Todas as atendentes são muito simpáticas e educadas 😊 O ambiente é leve e tranquilo, gostei muito da minha primeira experiência e pretendo voltar sempre! Recomendo!","Ana Tomasevicius"],["Simplesmente amei!!! Fui atendida pelo profissional Vitor mãos de anjo! Com certeza irei voltar 🥰","Isabel Vieira"],["Ótimo atendimento. Local agradável, limpo e funcionários gentis. Preços super justos!","Tatyane Larrubia"]].map(([text,name]) => <figure key={name}><span aria-label="5 estrelas">★★★★★</span><blockquote>“{text}”</blockquote><figcaption>{name}</figcaption></figure>)}</div>
      </section>

      <section id="contato" className={styles.contact}>
        <div><p className={styles.eyebrow}>PERTINHO DE VOCÊ</p><h2>Seu próximo momento<br /><em>de cuidado começa aqui.</em></h2><p>Rua Roma, 236 · Lapa, Vila Romana · São Paulo/SP<br />CEP 05050-090</p><p>Terça a sexta, 10h às 19h<br />Sábado, 9h às 19h</p><div className={styles.actions}><a className={styles.button} href={whatsapp} target="_blank" rel="noreferrer">Agendar pelo WhatsApp ↗</a><OnlineBooking /><a className={styles.textLink} href="https://maps.app.goo.gl/PTYUY4BER2vXNS6g9" target="_blank" rel="noreferrer">Como chegar ↗</a></div></div>
        <iframe title="Mapa Romana Hair Studio" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.2736842771437!2d-46.70158538835646!3d-23.52265687873811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef86ffd3a9b3d%3A0xa83cce0dd5e05669!2sRomana%20Hair%20Studio!5e0!3m2!1spt-BR!2sus!4v1793401486434!5m2!1spt-BR!2sus" />
      </section>
      <footer className={styles.footer}><a href="#inicio" className={styles.logo}>Romana<span>Hair Studio</span></a><p>Beleza, cuidado e bem-estar na Lapa, Vila Romana.</p><div><a href={whatsapp} target="_blank" rel="noreferrer">(11) 96199-0862</a><a href="https://www.instagram.com/romanahairstudio/" target="_blank" rel="noreferrer">@romanahairstudio ↗</a></div></footer>
      <a className={styles.mobileBooking} href={whatsapp} target="_blank" rel="noreferrer">Agende seu momento pelo WhatsApp ↗</a>
    </main>
  )
}
