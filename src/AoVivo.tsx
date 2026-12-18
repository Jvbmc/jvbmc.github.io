import { useEffect, useState } from 'react'
import { textos, type Idioma } from './conteudo'

type Push = { repo: string; quando: string }

/** Último push público, lido dos eventos do perfil. */
function useUltimoPush() {
  const [push, setPush] = useState<Push>()

  useEffect(() => {
    const controle = new AbortController()
    fetch('https://api.github.com/users/Jvbmc/events/public?per_page=30', { signal: controle.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((eventos: unknown) => {
        if (!Array.isArray(eventos)) return
        const e = eventos.find(e => e?.type === 'PushEvent')
        if (e) setPush({ repo: String(e.repo.name).split('/')[1], quando: e.created_at })
      })
      // Como a data dos projetos, é um extra: sem rede, a faixa mostra só a hora.
      .catch(() => {})
    return () => controle.abort()
  }, [])

  return push
}

function useAgora() {
  const [agora, setAgora] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setAgora(new Date()), 20_000)
    return () => clearInterval(id)
  }, [])
  return agora
}

/** "há 3 horas", "há 2 dias": a unidade maior que ainda dá pelo menos 1. */
export function haQuanto(de: Date, ate: Date, idioma: Idioma) {
  const segundos = (de.getTime() - ate.getTime()) / 1000
  const formato = new Intl.RelativeTimeFormat(idioma === 'pt' ? 'pt-BR' : 'en', { numeric: 'auto' })
  for (const [unidade, s] of [['day', 86400], ['hour', 3600], ['minute', 60]] as const) {
    if (Math.abs(segundos) >= s) return formato.format(Math.round(segundos / s), unidade)
  }
  return formato.format(0, 'second')
}

export function AoVivo({ idioma, parado, alternar }: { idioma: Idioma; parado: boolean; alternar: () => void }) {
  const t = textos[idioma]
  const agora = useAgora()
  const push = useUltimoPush()
  const hora = agora.toLocaleTimeString(idioma === 'pt' ? 'pt-BR' : 'en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })

  return (
    <div className="aovivo">
      <p>
        <span className="sinal" aria-hidden="true" />
        <span>{t.brasil} {hora}</span>
        {push && <span className="push">{t.ultimoPush} {haQuanto(new Date(push.quando), agora, idioma)} · {push.repo}</span>}
      </p>
      <button type="button" aria-pressed={parado} onClick={alternar}>{t.pausar}</button>
    </div>
  )
}
