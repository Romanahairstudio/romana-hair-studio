'use client'

import { useEffect, useState } from 'react'

// Faixa do Laser Day; some sozinha depois de 19/12/2026 (horário de Brasília).
const ultimoDia = '2026-12-19'

export default function LaserDayFaixa() {
  const [ativa, setAtiva] = useState(true)

  useEffect(() => {
    const hoje = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' }).format(new Date())
    setAtiva(hoje <= ultimoDia)
  }, [])

  if (!ativa) return null

  return (
    <div className="natal-faixa">
      <span aria-hidden="true">✦</span>
      <p>Laser Day 19/12: buço R$ 49 e axila R$ 79, com cortesia de axila ou buço. <a href="/depilacao-a-laser">Ver condições ↗</a></p>
      <span aria-hidden="true">✦</span>
    </div>
  )
}
