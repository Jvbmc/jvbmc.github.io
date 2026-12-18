import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { paraAscii, tinta } from './ascii'
import { Rotulo } from './Folha'
import { CAMERA, PERFIL, textos, type Idioma } from './conteudo'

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

type Modo = 'letras' | 'pixels'
type Pintar = (c: CanvasRenderingContext2D, l: number, a: number) => void

/** Desenha em um canvas pequeno, com uma célula por letra ou por pixel, e devolve os pixels. */
function amostrar(proporcao: number, modo: Modo, pintar: Pintar) {
  // Uma letra é quase duas vezes mais alta que larga; um pixel da grade é quadrado.
  const aspecto = modo === 'letras' ? 0.55 : 1
  const colunas = modo === 'letras' ? COLUNAS : 64
  const linhas = Math.max(1, Math.min(70, Math.round(colunas * proporcao * aspecto)))
  const tela = document.createElement('canvas')
  tela.width = colunas
  tela.height = linhas
  const c = tela.getContext('2d', { willReadFrequently: true })
  if (!c) return null
  c.fillStyle = '#fff'
  c.fillRect(0, 0, colunas, linhas)
  pintar(c, colunas, linhas)
  return { dados: c.getImageData(0, 0, colunas, linhas).data, colunas, linhas }
}

function pintarTexto(texto: string, modo: Modo): Pintar {
  return (c, l, a) => {
    c.fillStyle = '#000'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = '800 100px "Archivo Variable", sans-serif'
    const escala = Math.min((l * 0.96) / (c.measureText(texto).width || 1), (a * 0.9) / 75)
    c.translate(l / 2, a / 2)
    c.scale(escala, escala * (modo === 'letras' ? 0.6 : 1))
    c.fillText(texto, 0, 0)
  }
}

const LADO = 10

/** Grade de quadrados: o tamanho de cada um segue o quanto o pixel é escuro. */
function desenharPixels(tela: HTMLCanvasElement, { dados, colunas, linhas }: NonNullable<ReturnType<typeof amostrar>>) {
  tela.width = colunas * LADO
  tela.height = linhas * LADO
  const c = tela.getContext('2d')
  if (!c) return
  const cor = getComputedStyle(tela).color
  for (let y = 0; y < linhas; y++) {
    for (let x = 0; x < colunas; x++) {
      const t = tinta(dados, (y * colunas + x) * 4)
      c.fillStyle = '#e2efe9'
      c.fillRect(x * LADO + 1, y * LADO + 1, LADO - 2, LADO - 2)
      if (t < 0.06) continue
      const lado = (LADO - 2) * Math.sqrt(t)
      c.fillStyle = cor
      c.fillRect(x * LADO + LADO / 2 - lado / 2, y * LADO + LADO / 2 - lado / 2, lado, lado)
    }
  }
}

function Ascii({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma]
  const id = useId()
  const tela = useRef<HTMLCanvasElement>(null)
  const [texto, setTexto] = useState('João')
  const [foto, setFoto] = useState<ImageBitmap | null>(null)
  const [modo, setModo] = useState<Modo>('letras')
  const [arte, setArte] = useState('')
  const [erro, setErro] = useState(false)

  useEffect(() => {
    let saiu = false
    const desenhar = () => {
      if (saiu) return
      const pintar: Pintar = foto ? (c, l, a) => c.drawImage(foto, 0, 0, l, a) : pintarTexto(texto, modo)
      const amostra = amostrar(foto ? foto.height / foto.width : 0.5, modo, pintar)
      if (!amostra) return
      if (modo === 'letras') setArte(paraAscii(amostra.dados, amostra.colunas, amostra.linhas))
      else if (tela.current) desenharPixels(tela.current, amostra)
    }
    desenhar()
    // A fonte pode chegar depois; aí o desenho é refeito.
    if (!foto) document.fonts?.load('800 100px "Archivo Variable"').then(desenhar, () => {})
    return () => { saiu = true }
  }, [texto, foto, modo])

  async function abrirImagem(arquivo?: File) {
    if (!arquivo) return
    try {
      const nova = await createImageBitmap(arquivo)
      foto?.close()
      setFoto(nova)
      setErro(false)
    } catch {
      setErro(true)
    }
  }

  function baixar() {
    const link = document.createElement('a')
    link.download = 'pixels.png'
    link.href = tela.current!.toDataURL('image/png')
    link.click()
  }

  return (
    <article>
      <h3>{t.asciiTitulo}</h3>
      <div className="opcoes claro" role="group" aria-label={t.asciiModo}>
        {(['letras', 'pixels'] as const).map(m => (
          <button type="button" key={m} aria-pressed={modo === m} onClick={() => setModo(m)}>{t[m]}</button>
        ))}
      </div>
      <div className="papel ascii">
        {modo === 'letras'
          ? <pre role="img" aria-label={t.asciiTitulo}>{arte}</pre>
          : <canvas ref={tela} role="img" aria-label={t.asciiTitulo} />}
      </div>
      <div className="controles">
        <label htmlFor={`${id}-texto`}>{t.asciiTexto}</label>
        <input id={`${id}-texto`} value={texto} maxLength={10}
          onChange={e => { setTexto(e.target.value); foto?.close(); setFoto(null) }} />
        <label className="acao arquivo">{t.asciiImagem}
          <input type="file" accept="image/*" onChange={e => { abrirImagem(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        {modo === 'letras'
          ? <Copiar texto={arte} idioma={idioma} />
          : <button type="button" className="acao" onClick={baixar}>{t.baixarImagem}</button>}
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

/** A câmera ASCII é um projeto à parte; aqui ela roda num iframe, carregado só no clique. */
function Camera({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma]
  const [ligada, setLigada] = useState(false)

  return (
    <article className="camera">
      <h3>{t.cameraTitulo}</h3>
      <p>{t.cameraIntro}</p>
      <div className="papel tela-camera">
        {ligada
          ? <iframe src={`${CAMERA}?auto`} title={t.cameraTitulo} allow="camera; fullscreen" />
          : <button type="button" className="acao" onClick={() => setLigada(true)}>{t.ligarCamera}</button>}
      </div>
      <div className="controles">
        {/* Tirar o iframe da página encerra o acesso à câmera. */}
        {ligada && <button type="button" className="acao" onClick={() => setLigada(false)}>{t.desligarCamera}</button>}
        <a className="acao" href={CAMERA}>{t.telaCheia}</a>
        <a className="acao" href={`${PERFIL}/camera-ascii`}>{t.codigo}</a>
      </div>
    </article>
  )
}

export function Oficina({ idioma }: { idioma: Idioma }) {
  return (
    <section className="oficina">
      <div className="miolo">
        <Rotulo n={2} nome={textos[idioma].oficinaCurto} idioma={idioma} />
        <h2>{textos[idioma].oficina}</h2>
        <div className="bancada"><Ascii idioma={idioma} /><Curva idioma={idioma} /><Camera idioma={idioma} /></div>
      </div>
    </section>
  )
}
