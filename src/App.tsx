import { useEffect, useState } from 'react'
import { Abertura } from './Abertura'
import { AoVivo } from './AoVivo'
import { PERFIL, provas, textos, type Idioma } from './conteudo'
import { Carimbo, Rotulo } from './Folha'
import { Mesa } from './Mesa'
import { Oficina } from './Oficina'
import { Clinica, Projetos } from './Projetos'

const SENHA = 'jvbmc'

function idiomaInicial(): Idioma {
  const salvo = localStorage.getItem('idioma')
  if (salvo === 'pt' || salvo === 'en') return salvo
  return navigator.language.startsWith('pt') ? 'pt' : 'en'
}

export function App() {
  const [idioma, setIdioma] = useState(idiomaInicial)
  const [parado, setParado] = useState(() => localStorage.getItem('parado') === '1')
  const [mesa, setMesa] = useState(false)
  const t = textos[idioma]

  useEffect(() => {
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('idioma', idioma)
  }, [idioma])

  // A furadeira e o CSS leem este atributo para parar o movimento.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-parado', parado)
    localStorage.setItem('parado', parado ? '1' : '0')
  }, [parado])

  // Digitar "jvbmc" em qualquer lugar fora de um campo abre a área de trabalho.
  useEffect(() => {
    let digitado = ''
    function aoTeclar(e: KeyboardEvent) {
      if (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]')) return
      digitado = (digitado + e.key.toLowerCase()).slice(-SENHA.length)
      if (digitado === SENHA) setMesa(true)
    }
    addEventListener('keydown', aoTeclar)
    return () => removeEventListener('keydown', aoTeclar)
  }, [])

  return (
    <>
      <main>
        <Abertura idioma={idioma} trocarIdioma={setIdioma}
          aoVivo={<AoVivo idioma={idioma} parado={parado} alternar={() => setParado(p => !p)} />} />
        <Oficina idioma={idioma} />
        <Projetos idioma={idioma} />
        <Clinica idioma={idioma} />
        <section className="provas" id="tecnologias" tabIndex={-1}>
          <Rotulo n={5} nome={t.tecnologias} idioma={idioma} />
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
        <Carimbo idioma={idioma} abrirMesa={() => setMesa(true)} />
        <p className="assinatura">{t.feitoPor}</p>
      </footer>
      {mesa && <Mesa idioma={idioma} fechar={() => setMesa(false)} />}
    </>
  )
}
