import './globals.css'
import './natal.css'

const siteUrl = 'https://www.romanahairstudio.com.br'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Salão de Beleza na Lapa, Vila Romana | Romana Hair Studio',
  description: 'Salão de beleza na Lapa, Vila Romana, São Paulo. Cabelo, Mega Hair, unhas, maquiagem, estética, podologia e bronzeamento. Conheça o Romana Hair Studio.',
  openGraph: {
    title: 'Salão de Beleza na Lapa, Vila Romana | Romana Hair Studio',
    description: 'Cabelo, Mega Hair, unhas, estética e mais na Lapa, Vila Romana, São Paulo.',
    siteName: 'Romana Hair Studio',
    locale: 'pt_BR',
    type: 'website',
  },
}

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  '@id': siteUrl + '/#business',
  name: 'Romana Hair Studio',
  url: siteUrl,
  telephone: '+55 11 96199-0862',
  image: [siteUrl + '/images/home/fachada-romana-letreiro.webp', siteUrl + '/opengraph-image.jpg'],
  logo: siteUrl + '/icon.png',
  priceRange: '$$',
  hasMap: 'https://maps.app.goo.gl/PTYUY4BER2vXNS6g9',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Roma, 236',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    postalCode: '05050-090',
    addressCountry: 'BR',
  },
  areaServed: ['Vila Romana', 'Lapa', 'Perdizes', 'Pinheiros', 'Alto de Pinheiros'],
  sameAs: ['https://www.instagram.com/romanahairstudio/'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '19:00',
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17233082756"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-17233082756');
          gtag('config', 'G-6JC8Y63VLR');
        ` }} />
        <script dangerouslySetInnerHTML={{ __html: `
          // Registra cliques em links de WhatsApp e de agendamento online (Avec),
          // inclusive quando o clique ocorre em elementos internos do botão.
          document.addEventListener('click', function (event) {
            var target = event.target;
            if (!(target instanceof Element)) return;
            var whatsapp = target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com/"], a[href*="whatsapp.com/send"]');
            var agendamento = whatsapp ? null : target.closest('a[href*="agendamento.avec.beauty"]');
            if (!whatsapp && !agendamento) return;
            // A fila dataLayer recebe o evento mesmo enquanto a biblioteca gtag.js carrega.
            window.dataLayer = window.dataLayer || [];
            var send = function () { window.dataLayer.push(arguments); };
            if (whatsapp) {
              send('event', 'conversion', {
                send_to: 'AW-17233082756/RwwlCPTz8pQdEITzr5lA',
                value: 1.0,
                currency: 'BRL'
              });
              send('event', 'clique_whatsapp', {
                send_to: 'G-6JC8Y63VLR',
                link_url: whatsapp.href,
                page_path: window.location.pathname
              });
              return;
            }
            send('event', 'conversion', {
              send_to: 'AW-17233082756/PbqWCPisqL8dEITzr5lA',
              value: 1.0,
              currency: 'BRL'
            });
            send('event', 'agendar_online', {
              send_to: 'G-6JC8Y63VLR',
              link_url: agendamento.href,
              page_path: window.location.pathname
            });
          }, true);
        ` }} />
      </head>
      <body className="natal">{children}</body>
    </html>
  )
}
