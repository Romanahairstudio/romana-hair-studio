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
      'Olá! Vim pelo site do Romana e gostaria de consultar os horários da depilação a laser de ' + dateLabel + '.'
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
        <h2 id="agenda-laser">Próxima agenda de depilação a laser</h2>
        <p>{hasUpcomingDate ? dateFormat.format(appointment) : 'Fale com a recepção para saber a próxima data.'}</p>
      </div>
      <a className={styles.cta} href={bookingUrl} target="_blank" rel="noreferrer">
        {hasUpcomingDate ? 'Consultar horários no WhatsApp' : 'Consultar próximas datas no WhatsApp'}
      </a>
    </section>
  )
}
