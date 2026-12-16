import { useEffect, useState } from 'react'
import { Abertura } from './Abertura'
import { PERFIL, provas, textos, type Idioma } from './conteudo'
import { Oficina } from './Oficina'
import { Clinica, Projetos } from './Projetos'

function idiomaInicial(): Idioma {
  const salvo = localStorage.getItem('idioma')
  if (salvo === 'pt' || salvo === 'en') return salvo
  return navigator.language.startsWith('pt') ? 'pt' : 'en'
}

export function App() {
  const [idioma, setIdioma] = useState(idiomaInicial)
  const t = textos[idioma]

  useEffect(() => {
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('idioma', idioma)
  }, [idioma])

  return (
    <>
      <main>
        <Abertura idioma={idioma} trocarIdioma={setIdioma} />
        <Oficina idioma={idioma} />
        <Projetos idioma={idioma} />
        <Clinica idioma={idioma} />
        <section className="provas" id="tecnologias" tabIndex={-1}>
          <h2>{t.provas}</h2>
          <ul>
            {provas.map(p => (
              <li key={p.tecnologia.pt}>
                <h3>{p.tecnologia[idioma]}</h3>
                <p>{p.uso[idioma]}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer>
        <a href={PERFIL}>github.com/Jvbmc</a>
        <p>João Bento</p>
      </footer>
    </>
  )
}
