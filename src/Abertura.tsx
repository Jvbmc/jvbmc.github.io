import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { textos, type Idioma } from './conteudo'

const NOME = 'João Bento'

// Rola até a seção sem deixar "#" no endereço; o foco vai junto para quem usa teclado.
function irPara(e: MouseEvent<HTMLAnchorElement>) {
  const alvo = document.getElementById(e.currentTarget.hash.slice(1))
  if (!alvo) return
  e.preventDefault()
  alvo.scrollIntoView()
  alvo.focus({ preventScroll: true })
}

export function Abertura({ idioma, trocarIdioma, aoVivo }: { idioma: Idioma; trocarIdioma: (novo: Idioma) => void; aoVivo: ReactNode }) {
  const t = textos[idioma]
  const palco = useRef<HTMLDivElement>(null)
  const [divisas, setDivisas] = useState([100, 100])
  const [arrastando, setArrastando] = useState(false)
  const [falhou, setFalhou] = useState(false)

  // O 3D pesa, então só é baixado depois que o texto já apareceu.
  useEffect(() => {
    let desligar: (() => void) | undefined
    let saiu = false
    import('./furadeira')
      .then(m => {
        if (saiu) return
        desligar = m.montar(palco.current!)
        setDivisas([34, 66])
      })
      .catch(() => { if (!saiu) setFalhou(true) })
    return () => { saiu = true; desligar?.() }
  }, [])

  function mover(i: number, valor: number) {
    const [min, max] = i === 0 ? [4, divisas[1] - 6] : [divisas[0] + 6, 96]
    setDivisas(divisas.with(i, Math.min(max, Math.max(min, valor))))
  }

  function aoArrastar(i: number, e: PointerEvent) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const area = palco.current!.getBoundingClientRect()
    mover(i, ((e.clientX - area.left) / area.width) * 100)
  }

  function aoTeclar(i: number, e: KeyboardEvent) {
    const passo = e.key === 'ArrowLeft' ? -2 : e.key === 'ArrowRight' ? 2 : 0
    if (!passo) return
    e.preventDefault()
    mover(i, divisas[i] + passo)
  }

  return (
    <div className="entrada">
      <div className="abertura">
        <header>
          {aoVivo}
          <a href="#projetos" onClick={irPara}>{t.projetos}</a>
          <a href="#tecnologias" onClick={irPara}>{t.tecnologias}</a>
          <div className="idiomas" role="group" aria-label={t.trocar}>
            <button type="button" lang="pt-BR" aria-label="Português" aria-pressed={idioma === 'pt'} onClick={() => trocarIdioma('pt')}>PT</button>
            <button type="button" lang="en" aria-label="English" aria-pressed={idioma === 'en'} onClick={() => trocarIdioma('en')}>EN</button>
          </div>
        </header>

        <div className="titulo">
          <h1 aria-label={NOME}>
            {[...NOME].map((letra, i) => (
              <span key={i} aria-hidden="true" style={{ '--i': i } as CSSProperties}>{letra}</span>
            ))}
          </h1>
          <p>{t.intro}</p>
        </div>

        <div ref={palco} className="palco3d" data-arrastando={arrastando || undefined}
          style={{ '--d1': `${divisas[0]}%`, '--d2': `${divisas[1]}%` } as CSSProperties}>
          <div className="faixa faixa-ascii"><pre aria-hidden="true" /><b>ASCII</b></div>
          <div className="faixa faixa-vetor"><svg aria-hidden="true"><path /></svg><b>{t.vetor}</b></div>
          <div className="faixa faixa-3d"><canvas role="img" aria-label={t.furadeira} /><b>3D</b></div>
          {falhou && <p className="aviso">{t.falhou3d}</p>}
          {divisas[0] < 100 && divisas.map((valor, i) => (
            <button type="button" key={i} className="divisa" role="slider" aria-label={t.divisas[i]}
              aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(valor)}
              style={{ left: `var(--d${i + 1})` }}
              onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setArrastando(true) }}
              onPointerMove={e => aoArrastar(i, e)}
              onLostPointerCapture={() => setArrastando(false)}
              onKeyDown={e => aoTeclar(i, e)} />
          ))}
          <div className="buraco" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
