import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { PERFIL, projetos, textos, type Idioma } from './conteudo'

type Projeto = (typeof projetos)[number]

function useDatasDosRepos() {
  const [datas, setDatas] = useState<Record<string, string>>({})

  useEffect(() => {
    const controle = new AbortController()
    fetch('https://api.github.com/users/Jvbmc/repos?per_page=100', { signal: controle.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((repos: { name: string; pushed_at: string }[]) =>
        setDatas(Object.fromEntries(repos.map(r => [r.name, r.pushed_at]))))
      // A data é um extra: sem rede ou no limite da API, o site segue sem ela.
      .catch(() => {})
    return () => controle.abort()
  }, [])

  return datas
}

export function Projetos({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma]
  const [projeto, setProjeto] = useState<Projeto>(projetos[0])
  const [rodando, setRodando] = useState(false)
  const datas = useDatasDosRepos()
  const repo = `${PERFIL}/${projeto.repo}`
  const data = datas[projeto.repo]

  function escolher(novo: Projeto, e: MouseEvent) {
    const trocar = () => { setProjeto(novo); setRodando(false) }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return trocar()
    // A cor nova se abre a partir do botão clicado.
    const botao = e.currentTarget.getBoundingClientRect()
    document.documentElement.style.setProperty('--clique', `${botao.x + botao.width / 2}px ${botao.y + botao.height / 2}px`)
    document.startViewTransition(() => flushSync(trocar))
  }

  return (
    <section className="palco" id="projetos" data-app={projeto.id}>
      <div className="vitrine">
        <div className="apresentacao">
          <h2>{t.projetosTitulo}</h2>
          <p>{t.projetosIntro}</p>
        </div>

        <div className="escolha">
          <div className="opcoes" role="group" aria-label={t.escolha}>
            {projetos.map(p => (
              <button type="button" key={p.id} aria-pressed={p === projeto} onClick={e => escolher(p, e)}>{p.nome[idioma]}</button>
            ))}
          </div>
          <div className="detalhes" aria-live="polite">
            <p>{projeto.resumo[idioma]}</p>
            <p className="nota">{projeto.feitoCom}</p>
            {data && (
              <p className="data">{t.atualizado}{' '}
                {new Date(data).toLocaleDateString(idioma === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'long' })}</p>
            )}
          </div>
          <div className="links">
            <a href={repo}>{t.codigo}</a>
            <a href={projeto.url}>{t.telaCheia}</a>
            <a href={`${repo}/releases/latest`}>{t.baixar}</a>
          </div>
        </div>

        <div className="celular">
          {rodando
            ? <iframe key={projeto.id} src={projeto.url} title={projeto.nome[idioma]} />
            : <>
                <img src={`/apps/${projeto.id}.png`} width="720" height="1480" loading="lazy" alt={`${t.tela} ${projeto.nome[idioma]}`} />
                <button type="button" className="abrir" onClick={() => setRodando(true)}>{t.abrir}</button>
              </>}
        </div>
      </div>
    </section>
  )
}
