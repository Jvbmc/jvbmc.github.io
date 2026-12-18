import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { CAMERA, PERFIL, clinica, projeto, textos, type Idioma } from './conteudo'

type Programa = { id: string; nome: string; icone: string; largura: number; altura: number; src?: string; allow?: string }
type Janela = { id: string; x: number; y: number }

function programas(idioma: Idioma): Programa[] {
  const t = textos[idioma]
  return [
    { id: 'leia', nome: t.leiaMeNome, icone: 'TXT', largura: 420, altura: 300 },
    { id: 'exame', nome: projeto.nome, icone: 'APP', largura: 390, altura: 720, src: projeto.url },
    { id: 'clinica', nome: clinica.nome, icone: 'WEB', largura: 1000, altura: 640, src: clinica.url },
    { id: 'camera', nome: t.cameraTitulo, icone: 'CAM', largura: 720, altura: 560, src: `${CAMERA}?auto`, allow: 'camera; fullscreen' },
  ]
}

/** Área de trabalho escondida: os projetos abrem em janelas que dá para arrastar. */
export function Mesa({ idioma, fechar }: { idioma: Idioma; fechar: () => void }) {
  const t = textos[idioma]
  const caixa = useRef<HTMLDialogElement>(null)
  const pega = useRef({ dx: 0, dy: 0 })
  // A ordem do array é a ordem de empilhamento: a última fica por cima.
  const [janelas, setJanelas] = useState<Janela[]>([{ id: 'leia', x: 140, y: 24 }])
  const lista = programas(idioma)

  useEffect(() => {
    const d = caixa.current!
    // Sem close() na limpeza: o evento close chegaria depois e fecharia a mesa de novo no StrictMode.
    // jsdom não tem showModal; no navegador ele prende o foco e o Esc fecha.
    if (d.open) return
    if (d.showModal) d.showModal()
    else d.setAttribute('open', '')
  }, [])

  function abrir(id: string) {
    setJanelas(js => {
      const aberta = js.find(j => j.id === id)
      if (aberta) return [...js.filter(j => j !== aberta), aberta]
      const n = js.length
      return [...js, { id, x: 140 + n * 32, y: 24 + n * 28 }]
    })
  }

  const fecharJanela = (id: string) => setJanelas(js => js.filter(j => j.id !== id))

  function pegar(id: string, e: PointerEvent<HTMLElement>) {
    if ((e.target as Element).closest('button')) return
    const j = janelas.find(j => j.id === id)!
    pega.current = { dx: e.clientX - j.x, dy: e.clientY - j.y }
    e.currentTarget.setPointerCapture(e.pointerId)
    abrir(id)
  }

  function arrastar(id: string, e: PointerEvent<HTMLElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    // A barra de título nunca sai da tela, senão não há como trazer a janela de volta.
    const x = Math.min(innerWidth - 80, Math.max(-200, e.clientX - pega.current.dx))
    const y = Math.min(innerHeight - 90, Math.max(0, e.clientY - pega.current.dy))
    setJanelas(js => js.map(j => (j.id === id ? { ...j, x, y } : j)))
  }

  return (
    <dialog ref={caixa} className="mesa" aria-label={t.mesa} onClose={fechar}>
      <ul className="icones">
        {lista.map(p => (
          <li key={p.id}>
            <button type="button" onClick={() => abrir(p.id)}><b aria-hidden="true">{p.icone}</b>{p.nome}</button>
          </li>
        ))}
        <li><a href={PERFIL} target="_blank" rel="noreferrer"><b aria-hidden="true">GIT</b>GitHub</a></li>
      </ul>

      {janelas.map((j, z) => {
        const p = lista.find(p => p.id === j.id)!
        return (
          <section key={j.id} className="janela-mesa" aria-label={p.nome}
            style={{ left: j.x, top: j.y, zIndex: z + 1, width: `min(${p.largura}px, 100vw - 16px)`, height: `min(${p.altura}px, 100svh - 110px)` }}>
            <div className="barra-titulo" onPointerDown={e => pegar(j.id, e)} onPointerMove={e => arrastar(j.id, e)}>
              <span>{p.nome}</span>
              <button type="button" aria-label={`${t.fechar} ${p.nome}`} onClick={() => fecharJanela(j.id)}>×</button>
            </div>
            {p.src
              ? <iframe src={p.src} title={p.nome} allow={p.allow} />
              : <div className="leia-me">{t.leiaMe.map(linha => <p key={linha}>{linha}</p>)}</div>}
          </section>
        )
      })}

      <nav className="tarefas" aria-label={t.tarefas}>
        <button type="button" className="sair" onClick={fechar}>{t.sair}</button>
        {janelas.map(j => (
          <button type="button" key={j.id} onClick={() => abrir(j.id)}>{lista.find(p => p.id === j.id)!.nome}</button>
        ))}
      </nav>
    </dialog>
  )
}
