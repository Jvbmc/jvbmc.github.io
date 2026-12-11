import { useEffect, useState } from 'react'
import { PERFIL, projetos, provas, textos, type Idioma, type Origem } from './conteudo'

function idiomaInicial(): Idioma {
  const salvo = localStorage.getItem('idioma')
  if (salvo === 'pt' || salvo === 'en') return salvo
  return navigator.language.startsWith('pt') ? 'pt' : 'en'
}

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

export function App() {
  const [idioma, setIdioma] = useState(idiomaInicial)
  const [projeto, setProjeto] = useState<(typeof projetos)[number]>(projetos[0])
  const [rodando, setRodando] = useState(false)
  const [filtro, setFiltro] = useState<Origem | null>(null)
  const datas = useDatasDosRepos()
  const t = textos[idioma]
  const repo = `${PERFIL}/${projeto.repo}`
  const data = datas[projeto.repo]

  useEffect(() => {
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('idioma', idioma)
  }, [idioma])

  return (
    <>
      <div className="palco" data-app={projeto.id}>
        <header>
          <a className="marca" href={PERFIL}>Jvbmc</a>
          <button type="button" className="texto" lang={idioma === 'pt' ? 'en' : 'pt-BR'}
            onClick={() => setIdioma(idioma === 'pt' ? 'en' : 'pt')}>{t.trocar}</button>
        </header>

        <main>
          <div className="apresentacao">
            <h1>{t.titulo}</h1>
            <p>{t.intro}</p>
          </div>

          <div className="escolha">
            <div className="opcoes" role="group" aria-label={t.escolha}>
              {projetos.map(p => (
                <button type="button" key={p.id} aria-pressed={p === projeto}
                  onClick={() => { setProjeto(p); setRodando(false) }}>{p.nome[idioma]}</button>
              ))}
            </div>
            <div className="detalhes" aria-live="polite">
              <p>{projeto.resumo[idioma]}</p>
              <p className="nota">{projeto.nota[idioma]}</p>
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
                  <img src={`/apps/${projeto.id}.png`} width="720" height="1480" alt={`${t.tela} ${projeto.nome[idioma]}`} />
                  <button type="button" className="abrir" onClick={() => setRodando(true)}>{t.abrir}</button>
                </>}
          </div>
        </main>
      </div>

      <section className="provas">
        <h2>{t.provas}</h2>
        <div className="opcoes" role="group" aria-label={t.filtro}>
          {([null, 'mao', 'ia'] as const).map(f => (
            <button type="button" key={f ?? 'todos'} aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
              {t[f ?? 'todos']}
            </button>
          ))}
        </div>
        <ul>
          {provas.filter(p => !filtro || p.origem === filtro).map(p => (
            <li key={p.tecnologia}>
              <h3>{idioma === 'en' ? p.tecnologia.replace(' e ', ' and ') : p.tecnologia}</h3>
              <p>{p.uso[idioma]}</p>
              <p className="onde">{p.projeto[idioma]}<br />{t[p.origem]}</p>
              <a href={p.link} aria-label={`${t.vejaCodigo}: ${p.tecnologia}`}>{t.vejaCodigo}</a>
            </li>
          ))}
        </ul>
      </section>

      <footer><a href={PERFIL}>{t.rodape}</a></footer>
    </>
  )
}
