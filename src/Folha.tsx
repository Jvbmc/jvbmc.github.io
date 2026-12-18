import { PERFIL, textos, type Idioma } from './conteudo'

// Vem do vite.config: o commit e o dia em que o site foi gerado.
declare const __REV__: string
declare const __DATA__: string

export const FOLHAS = 5

/** Rótulo de prancha técnica no topo de cada seção. */
export function Rotulo({ n, nome, idioma }: { n: number; nome: string; idioma: Idioma }) {
  return (
    <p className="rotulo">
      <span>Fig. {String(n).padStart(2, '0')}</span>
      <span>{nome}</span>
      <span>{textos[idioma].folha(n, FOLHAS)}</span>
    </p>
  )
}

/** O carimbo do desenho técnico, no rodapé. O botão abre a área de trabalho escondida. */
export function Carimbo({ idioma, abrirMesa }: { idioma: Idioma; abrirMesa: () => void }) {
  const t = textos[idioma]
  const data = new Date(__DATA__).toLocaleDateString(idioma === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'medium' })

  return (
    <dl className="carimbo">
      <div><dt>{t.carimboProjeto}</dt><dd><a href={PERFIL}>jvbmc.github.io</a></dd></div>
      <div><dt>{t.carimboAutor}</dt><dd>João Bento</dd></div>
      <div><dt>{t.carimboEscala}</dt><dd>1 : 1</dd></div>
      <div><dt>Rev.</dt><dd>{__REV__}</dd></div>
      <div><dt>{t.carimboData}</dt><dd>{data}</dd></div>
      <div><dt>{t.mesa}</dt><dd><button type="button" onClick={abrirMesa}>{t.abrirMesa}</button></dd></div>
    </dl>
  )
}
