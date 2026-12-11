import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { paraAscii } from './ascii'
import { textos, type Idioma } from './conteudo'

const COLUNAS = 84

function Copiar({ texto, idioma }: { texto: string; idioma: Idioma }) {
  const t = textos[idioma]
  const [estado, setEstado] = useState<'copiar' | 'copiado' | 'naoCopiou'>('copiar')

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setEstado('copiado')
    } catch {
      setEstado('naoCopiou')
    }
    setTimeout(() => setEstado('copiar'), 2000)
  }

  return <button type="button" className="acao" onClick={copiar}><span aria-live="polite">{t[estado]}</span></button>
}

/** Desenha em um canvas escondido, lê os pixels e troca cada um por uma letra. */
function desenharEmAscii(proporcao: number, pintar: (c: CanvasRenderingContext2D, l: number, a: number) => void) {
  // Uma letra é quase duas vezes mais alta que larga, então usamos menos linhas que colunas.
  const linhas = Math.max(1, Math.min(60, Math.round(COLUNAS * proporcao * 0.55)))
  const tela = document.createElement('canvas')
  tela.width = COLUNAS
  tela.height = linhas
  const c = tela.getContext('2d', { willReadFrequently: true })
  if (!c) return ''
  c.fillStyle = '#fff'
  c.fillRect(0, 0, COLUNAS, linhas)
  pintar(c, COLUNAS, linhas)
  return paraAscii(c.getImageData(0, 0, COLUNAS, linhas).data, COLUNAS, linhas)
}

function textoEmAscii(texto: string) {
  return desenharEmAscii(0.5, (c, l, a) => {
    c.fillStyle = '#000'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = '800 100px "Archivo Variable", sans-serif'
    const escala = Math.min((l * 0.96) / (c.measureText(texto).width || 1), 0.4)
    c.translate(l / 2, a / 2)
    c.scale(escala, escala * 0.6)
    c.fillText(texto, 0, 0)
  })
}

function Ascii({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma]
  const id = useId()
  const [texto, setTexto] = useState('João')
  const [arte, setArte] = useState('')
  const [erro, setErro] = useState(false)

  useEffect(() => {
    let saiu = false
    const desenhar = () => { if (!saiu) setArte(textoEmAscii(texto)) }
    desenhar()
    setErro(false)
    // A fonte pode chegar depois; aí o desenho é refeito.
    document.fonts?.load('800 100px "Archivo Variable"').then(desenhar, () => {})
    return () => { saiu = true }
  }, [texto])

  async function abrirImagem(arquivo?: File) {
    if (!arquivo) return
    try {
      const imagem = await createImageBitmap(arquivo)
      setArte(desenharEmAscii(imagem.height / imagem.width, (c, l, a) => c.drawImage(imagem, 0, 0, l, a)))
      imagem.close()
      setErro(false)
    } catch {
      setErro(true)
    }
  }

  return (
    <article>
      <h3>{t.asciiTitulo}</h3>
      <div className="papel ascii"><pre role="img" aria-label={t.asciiTitulo}>{arte}</pre></div>
      <div className="controles">
        <label htmlFor={`${id}-texto`}>{t.asciiTexto}</label>
        <input id={`${id}-texto`} value={texto} maxLength={10} onChange={e => setTexto(e.target.value)} />
        <label className="acao arquivo">{t.asciiImagem}
          <input type="file" accept="image/*" onChange={e => { abrirImagem(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        <Copiar texto={arte} idioma={idioma} />
      </div>
      {erro && <p role="alert">{t.asciiErro}</p>}
    </article>
  )
}

const CURVAS = {
  suave: [0.23, 1, 0.32, 1],
  pulo: [0.34, 1.56, 0.64, 1],
  freada: [0.77, 0, 0.175, 1],
}
const NOMES = ['suave', 'pulo', 'freada'] as const

function Curva({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma]
  const broca = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [p, setP] = useState(CURVAS.pulo)
  const css = `cubic-bezier(${p.join(', ')})`
  // No SVG o eixo Y cresce para baixo; na curva, para cima.
  const y = (v: number) => 100 - v * 100

  function tocar(curva: number[]) {
    const peca = broca.current!
    const pista = peca.parentElement!.clientWidth - peca.offsetWidth
    peca.getAnimations().forEach(a => a.cancel())
    peca.animate(
      [{ transform: 'translateX(0)' }, { transform: `translateX(${pista * 0.82}px)` }],
      { duration: 900, easing: `cubic-bezier(${curva.join(',')})`, fill: 'forwards' },
    )
  }

  function mover(i: number, novoX: number, novoY: number) {
    const limitar = (v: number, min: number, max: number) => Math.round(Math.min(max, Math.max(min, v)) * 100) / 100
    setP(p.with(i, limitar(novoX, 0, 1)).with(i + 1, limitar(novoY, -0.5, 1.6)))
  }

  function aoArrastar(i: number, e: PointerEvent) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const pos = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse())
    mover(i, pos.x / 100, (100 - pos.y) / 100)
  }

  function aoTeclar(i: number, e: KeyboardEvent) {
    const passos: Record<string, [number, number]> = {
      ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05],
    }
    const passo = passos[e.key]
    if (!passo) return
    e.preventDefault()
    mover(i, p[i] + passo[0], p[i + 1] + passo[1])
  }

  return (
    <article>
      <h3>{t.curvaTitulo}</h3>
      <div className="papel curva">
        <svg ref={svg} viewBox="-12 -60 124 210" role="group" aria-label={t.curvaTitulo}>
          <path className="grade" d="M0 0H100V100H0Z M0 50H100 M50 0V100" />
          <path className="haste" d={`M0 100L${p[0] * 100} ${y(p[1])}M100 0L${p[2] * 100} ${y(p[3])}`} />
          <path className="linha" d={`M0 100C${p[0] * 100} ${y(p[1])} ${p[2] * 100} ${y(p[3])} 100 0`} />
          {[0, 2].map(i => (
            <circle key={i} cx={p[i] * 100} cy={y(p[i + 1])} r="6" tabIndex={0} role="button"
              aria-label={`${t.curvaPonto} ${i / 2 + 1}: ${p[i]}, ${p[i + 1]}`}
              onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)}
              onPointerMove={e => aoArrastar(i, e)}
              onLostPointerCapture={() => tocar(p)}
              onKeyDown={e => aoTeclar(i, e)} />
          ))}
        </svg>
        <div className="pista"><div ref={broca} className="broca" /></div>
      </div>
      <div className="controles">
        {NOMES.map(nome => (
          <button type="button" className="acao" key={nome} onClick={() => { setP(CURVAS[nome]); tocar(CURVAS[nome]) }}>{t[nome]}</button>
        ))}
        <button type="button" className="acao" onClick={() => tocar(p)}>{t.tocar}</button>
      </div>
      <div className="controles"><code>{css}</code><Copiar texto={css} idioma={idioma} /></div>
    </article>
  )
}

export function Oficina({ idioma }: { idioma: Idioma }) {
  return (
    <section className="oficina">
      <div className="miolo">
        <h2>{textos[idioma].oficina}</h2>
        <div className="bancada"><Ascii idioma={idioma} /><Curva idioma={idioma} /></div>
      </div>
    </section>
  )
}
