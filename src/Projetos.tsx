import { useEffect, useState } from 'react'
import { Rotulo } from './Folha'
import { PERFIL, clinica, projeto, textos, type Idioma } from './conteudo'

function useDataDoRepo(repo: string) {
  const [data, setData] = useState<string>()

  useEffect(() => {
    const controle = new AbortController()
    fetch(`https://api.github.com/repos/Jvbmc/${repo}`, { signal: controle.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((r: { pushed_at: string }) => setData(r.pushed_at))
      // A data é um extra: sem rede ou no limite da API, o site segue sem ela.
      .catch(() => {})
    return () => controle.abort()
  }, [repo])

  return data
}

export function Projetos({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma]
  const [rodando, setRodando] = useState(false)
  const data = useDataDoRepo(projeto.repo)
  const repo = `${PERFIL}/${projeto.repo}`

  return (
    <section className="palco" id="projetos" tabIndex={-1}>
      <div className="vitrine">
        <div className="apresentacao">
          <Rotulo n={3} nome={projeto.nome} idioma={idioma} />
          <h2>{t.projetosTitulo}</h2>
          <p>{t.projetosIntro}</p>
        </div>

        <div className="escolha">
          <div className="detalhes">
            <p>{projeto.resumo[idioma]}</p>
            <ul className="partes">
              {projeto.partes[idioma].map(parte => <li key={parte}>{parte}</li>)}
            </ul>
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
            ? <iframe src={projeto.url} title={projeto.nome} />
            : <>
                <img src="/apps/exame.png" width="720" height="1480" loading="lazy" alt={`${t.tela} ${projeto.nome}`} />
                <button type="button" className="abrir" onClick={() => setRodando(true)}>{t.abrir}</button>
              </>}
        </div>
      </div>
    </section>
  )
}

export function Clinica({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma]
  const data = useDataDoRepo(clinica.repo)

  return (
    <section className="palco clinica">
      <div className="vitrine larga">
        <div className="apresentacao">
          <Rotulo n={4} nome={clinica.nome} idioma={idioma} />
          <h2>{t.clinicaTitulo}</h2>
          <p>{t.clinicaIntro}</p>
        </div>

        <div className="escolha">
          <div className="detalhes">
            <p>{clinica.resumo[idioma]}</p>
            <ul className="partes">
              {clinica.partes[idioma].map(parte => <li key={parte}>{parte}</li>)}
            </ul>
            {data && (
              <p className="data">{t.atualizado}{' '}
                {new Date(data).toLocaleDateString(idioma === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'long' })}</p>
            )}
          </div>
          <div className="links">
            <a href={clinica.url}>{t.entrar}</a>
            <a href={clinica.apresentacao}>{t.verApresentacao}</a>
            <a href={`${PERFIL}/${clinica.repo}`}>{t.codigo}</a>
          </div>
        </div>

        <a className="janela" href={clinica.url}>
          <img src="/apps/clinica.webp" width="2560" height="1600" loading="lazy" alt={`${t.telaClinica}, ${clinica.nome}`} />
        </a>
      </div>
    </section>
  )
}
