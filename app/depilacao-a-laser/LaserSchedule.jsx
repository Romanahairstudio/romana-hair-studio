'use client'

import { useEffect, useState } from 'react'
import styles from './schedule.module.css'

const scheduleDate = '2026-12-19'
const dateFormat = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'full',
  timeZone: 'America/Sao_Paulo',
})
const shortDateFormat = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  timeZone: 'America/Sao_Paulo',
})

export default function LaserSchedule({ whatsappDatas }) {
  const [hasUpcomingDate, setHasUpcomingDate] = useState(true)
  const appointment = new Date(scheduleDate + 'T12:00:00-03:00')
  const dateLabel = shortDateFormat.format(appointment)

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'America/Sao_Paulo',
    })
    function updateAvailability() {
      setHasUpcomingDate(formatter.format(new Date()) <= scheduleDate)
    }
    updateAvailability()
    window.addEventListener('focus', updateAvailability)
    return () => window.removeEventListener('focus', updateAvailability)
  }, [])

  const bookingUrl = hasUpcomingDate
    ? 'https://wa.me/5511961990862?text=' + encodeURIComponent(
      'Olá! Vim pelo site do Romana e gostaria de agendar no Laser Day de ' + dateLabel + ' (buço R$ 49 / axila R$ 79).'
    )
    : whatsappDatas

  return (
    <section className={styles.banner} aria-labelledby="agenda-laser">
      {hasUpcomingDate && (
        <time className={styles.date} dateTime={scheduleDate} aria-label={dateFormat.format(appointment)}>
          {dateLabel}
        </time>
      )}
      <div className={styles.copy}>
        <h2 id="agenda-laser">{hasUpcomingDate ? 'Laser Day: depilação a laser em ' + dateLabel : 'Próxima agenda de depilação a laser'}</h2>
        <p>{hasUpcomingDate ? dateFormat.format(appointment) : 'Fale com a recepção para saber a próxima data.'}</p>
        {hasUpcomingDate && (
          <>
            <ul className={styles.promo}>
              <li><span>Buço</span><strong>R$ 49</strong></li>
              <li><span>Axila</span><strong>R$ 79</strong></li>
            </ul>
            <p className={styles.gift}><strong>Cortesia:</strong> faça outra área pelo valor normal e ganhe axila ou buço.</p>
            <p className={styles.terms}>Condições válidas somente para atendimentos em {dateLabel}, para o público feminino e masculino, enquanto houver horários disponíveis. Os valores promocionais são por sessão avulsa e não valem para pacotes. A cortesia é de uma área por cliente, axila ou buço, e a área cortesia deve ser menor que a área paga.</p>
          </>
        )}
      </div>
      {hasUpcomingDate && (
        <img className={styles.flyer} src="/images/laser-day-19-12.webp" alt={'Laser Day Romana Hair Studio em ' + dateLabel + ': buço R$ 49, axila R$ 79 e cortesia de axila ou buço ao fazer outra área pelo valor normal'} width="1024" height="1536" loading="lazy" />
      )}
      <a className={styles.cta} href={bookingUrl} target="_blank" rel="noreferrer">
        {hasUpcomingDate ? 'Consultar horários no WhatsApp' : 'Consultar próximas datas no WhatsApp'}
      </a>
    </section>
  )
}
