export type Idioma = 'pt' | 'en'
type Texto = Record<Idioma, string>

export const PERFIL = 'https://github.com/Jvbmc'
export const CAMERA = 'https://jvbmc.github.io/camera-ascii/'

export const projeto = {
  repo: 'exame-em-dia',
  url: 'https://jvbmc.github.io/exame-em-dia/',
  nome: 'Exame em Dia',
  resumo: {
    pt: 'Um app para acompanhar a evolução de exames de sangue. Ele junta, num projeto só, tudo o que eu vinha praticando separado: login, banco de dados, API e telas que funcionam no celular e no computador.',
    en: 'An app to follow blood test results over time. It brings together everything I had been practicing separately: login, a database, an API and screens that work on phone and desktop.',
  },
  partes: {
    pt: ['App em Flutter com gráfico interativo', 'API em Node.js no padrão de saúde FHIR', 'Login e banco PostgreSQL no Supabase, com cada pessoa vendo só os próprios dados', 'Testes e publicação automática'],
    en: ['Flutter app with an interactive chart', 'Node.js API using the FHIR health standard', 'Login and PostgreSQL on Supabase, each person sees only their own data', 'Tests and automatic deployment'],
  },
}

const site: Texto = { pt: 'Este site', en: 'This website' }
const exame: Texto = { pt: 'Exame em Dia', en: 'Exame em Dia' }
const codigoDoSite = `${PERFIL}/jvbmc.github.io/blob/main/src`

export const provas: { tecnologia: Texto; uso: Texto; projeto: Texto; link: string }[] = [
  {
    tecnologia: { pt: 'HTML e CSS', en: 'HTML and CSS' },
    uso: { pt: 'Animação ligada à rolagem, layout responsivo e modo escuro', en: 'Scroll-driven animation, responsive layout and dark mode' },
    projeto: site, link: `${codigoDoSite}/estilo.css`,
  },
  {
    tecnologia: { pt: 'React e TypeScript', en: 'React and TypeScript' },
    uso: { pt: 'Componentes, dois idiomas e dados da API do GitHub', en: 'Components, two languages and GitHub API data' },
    projeto: site, link: `${codigoDoSite}/Projetos.tsx`,
  },
  {
    tecnologia: { pt: 'Three.js', en: 'Three.js' },
    uso: { pt: 'Modelo 3D montado só com código', en: '3D model built entirely in code' },
    projeto: site, link: `${codigoDoSite}/furadeira.ts`,
  },
  {
    tecnologia: { pt: 'SVG e Canvas', en: 'SVG and Canvas' },
    uso: { pt: 'Editor de curvas e conversor de imagem em ASCII', en: 'Curve editor and image to ASCII converter' },
    projeto: site, link: `${codigoDoSite}/Oficina.tsx`,
  },
  {
    tecnologia: { pt: 'Flutter e Dart', en: 'Flutter and Dart' },
    uso: { pt: 'Gráfico interativo, animações e versão para computador', en: 'Interactive chart, animations and a desktop layout' },
    projeto: exame, link: `${PERFIL}/exame-em-dia/blob/main/lib/features/exames/telas/evolucao_indicador.dart`,
  },
  {
    tecnologia: { pt: 'SQLite', en: 'SQLite' },
    uso: { pt: 'Banco local: criar, ler, atualizar e excluir', en: 'Local database: create, read, update and delete' },
    projeto: { pt: 'Gerenciador de Tarefas', en: 'Task Manager' }, link: `${PERFIL}/gerenciador/blob/main/lib/database/banco_dados.dart`,
  },
  {
    tecnologia: { pt: 'Supabase', en: 'Supabase' },
    uso: { pt: 'Login com e-mail e senha', en: 'Email and password login' },
    projeto: exame, link: `${PERFIL}/exame-em-dia/blob/main/lib/features/acesso/entrar.dart`,
  },
  {
    tecnologia: { pt: 'Node.js', en: 'Node.js' },
    uso: { pt: 'API REST no padrão de saúde FHIR', en: 'REST API using the FHIR health standard' },
    projeto: exame, link: `${PERFIL}/exame-em-dia/blob/main/api/app.js`,
  },
  {
    tecnologia: { pt: 'PostgreSQL', en: 'PostgreSQL' },
    uso: { pt: 'Cada paciente acessa só os próprios exames', en: 'Each patient can only read their own results' },
    projeto: exame, link: `${PERFIL}/exame-em-dia/blob/main/supabase/1_tabela.sql`,
  },
  {
    tecnologia: { pt: 'GitHub Actions', en: 'GitHub Actions' },
    uso: { pt: 'Testes e publicação a cada mudança', en: 'Tests and deployment on every change' },
    projeto: exame, link: `${PERFIL}/exame-em-dia/blob/main/.github/workflows/publicar.yml`,
  },
  {
    tecnologia: { pt: 'IA no desenvolvimento', en: 'AI-assisted development' },
    uso: { pt: 'Claude Code para planejar, programar, testar e revisar', en: 'Claude Code for planning, coding, testing and review' },
    projeto: site, link: `${PERFIL}/jvbmc.github.io`,
  },
]

export const textos = {
  pt: {
    intro: 'Desenvolvedor web e mobile, apaixonado por programação e sempre estudando. Crio sites e apps da interface ao banco de dados.',
    projetos: 'Projeto', tecnologias: 'Tecnologias', trocar: 'Idioma',
    vetor: 'Vetor', furadeira: 'Furadeira em 3D, com a broca girando',
    divisas: ['Divisa entre ASCII e vetor', 'Divisa entre vetor e 3D'],
    falhou3d: 'Este navegador não conseguiu abrir o 3D.',
    oficina: 'Pode mexer, tudo roda no seu navegador',
    asciiTitulo: 'Transforme em ASCII ou pixels', asciiModo: 'Desenhar com', letras: 'Letras', pixels: 'Pixels', baixarImagem: 'Baixar imagem', asciiTexto: 'Seu texto', asciiImagem: 'Usar uma foto',
    asciiErro: 'Não consegui abrir essa imagem. Tente um arquivo JPG ou PNG.',
    curvaTitulo: 'Desenhe um movimento', curvaPonto: 'Ponto', tocar: 'Repetir', suave: 'Suave', pulo: 'Pulo', freada: 'Freada',
    copiar: 'Copiar', copiado: 'Copiado', naoCopiou: 'Não copiou',
    cameraTitulo: 'Sua câmera em ASCII', cameraIntro: 'Colorida e em tempo real. Tire uma foto ou grave um GIF; a imagem não sai do seu aparelho.', ligarCamera: 'Ligar câmera',
    projetosTitulo: 'Meu projeto funciona aqui dentro',
    projetosIntro: 'Toque em “Usar o app” e depois em “Ver demonstração”. Os dados são fictícios.',
    abrir: 'Usar o app', telaCheia: 'Abrir em outra aba', codigo: 'Ver código', baixar: 'Baixar para Android',
    tela: 'Tela do app', atualizado: 'Código atualizado em',
    provas: 'Cada tecnologia leva ao código', vejaCodigo: 'Código',
  },
  en: {
    intro: 'Web and mobile developer, passionate about programming and always learning. I build sites and apps from UI to database.',
    projetos: 'Project', tecnologias: 'Technologies', trocar: 'Language',
    vetor: 'Vector', furadeira: '3D drill with a spinning bit',
    divisas: ['Divider between ASCII and vector', 'Divider between vector and 3D'],
    falhou3d: 'This browser couldn’t open the 3D view.',
    oficina: 'Go ahead and play, it all runs in your browser',
    asciiTitulo: 'Turn it into ASCII or pixels', asciiModo: 'Draw with', letras: 'Letters', pixels: 'Pixels', baixarImagem: 'Download image', asciiTexto: 'Your text', asciiImagem: 'Use a photo',
    asciiErro: 'Couldn’t open that image. Try a JPG or PNG file.',
    curvaTitulo: 'Draw a movement', curvaPonto: 'Point', tocar: 'Replay', suave: 'Smooth', pulo: 'Bounce', freada: 'Brake',
    copiar: 'Copy', copiado: 'Copied', naoCopiou: 'Not copied',
    cameraTitulo: 'Your camera in ASCII', cameraIntro: 'In color and in real time. Take a photo or record a GIF; the image never leaves your device.', ligarCamera: 'Turn on camera',
    projetosTitulo: 'My project runs right here',
    projetosIntro: 'Tap “Use the app”, then “Ver demonstração”. The data is fictional and the app is in Portuguese.',
    abrir: 'Use the app', telaCheia: 'Open in a new tab', codigo: 'View code', baixar: 'Download for Android',
    tela: 'Screen of', atualizado: 'Code updated on',
    provas: 'Every technology links to its code', vejaCodigo: 'Code',
  },
}
