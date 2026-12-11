export type Idioma = 'pt' | 'en'
type Texto = Record<Idioma, string>

export const PERFIL = 'https://github.com/Jvbmc'

export const projetos = [
  {
    id: 'exame',
    repo: 'exame-em-dia',
    url: 'https://jvbmc.github.io/exame-em-dia/',
    feitoCom: 'Flutter, Node.js, PostgreSQL',
    nome: { pt: 'Exame em Dia', en: 'Exame em Dia' },
    resumo: {
      pt: 'Mostra a evolução de exames laboratoriais, com app, API e banco de dados. Os dados são fictícios: toque em “Ver demonstração”.',
      en: 'Tracks lab results over time, with an app, an API and a database. The data is fictional: tap “Ver demonstração”.',
    },
  },
  {
    id: 'tarefas',
    repo: 'gerenciador',
    url: 'https://jvbmc.github.io/gerenciador/',
    feitoCom: 'Flutter, SQLite',
    nome: { pt: 'Gerenciador de Tarefas', en: 'Task Manager' },
    resumo: {
      pt: 'Adiciona, conclui e exclui tarefas. Tudo fica salvo no próprio aparelho.',
      en: 'Add, complete and delete tasks. Everything is saved on the device.',
    },
  },
  {
    id: 'login',
    repo: 'Tela-de-Login-FLutter',
    url: 'https://tela-login-flutter.web.app',
    feitoCom: 'Flutter, Firebase',
    nome: { pt: 'Tela de Login', en: 'Login Screen' },
    resumo: {
      pt: 'Cadastro e login de usuários com Firebase, incluindo validação e mensagens de erro.',
      en: 'User sign-up and login with Firebase, including validation and error messages.',
    },
  },
] as const

const site: Texto = { pt: 'Este site', en: 'This website' }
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
    uso: { pt: 'Navegação entre telas, estado e listas', en: 'Screen navigation, state and lists' },
    projeto: projetos[1].nome, link: `${PERFIL}/gerenciador/blob/main/lib/main.dart`,
  },
  {
    tecnologia: { pt: 'SQLite', en: 'SQLite' },
    uso: { pt: 'Criar, ler, atualizar e excluir no banco local', en: 'Create, read, update and delete in a local database' },
    projeto: projetos[1].nome, link: `${PERFIL}/gerenciador/blob/main/lib/database/banco_dados.dart`,
  },
  {
    tecnologia: { pt: 'Firebase', en: 'Firebase' },
    uso: { pt: 'Login por e-mail e tratamento de erros', en: 'Email login and error handling' },
    projeto: projetos[2].nome, link: `${PERFIL}/Tela-de-Login-FLutter/blob/main/login_local/lib/telas/login.dart`,
  },
  {
    tecnologia: { pt: 'Node.js', en: 'Node.js' },
    uso: { pt: 'API REST no padrão de saúde FHIR', en: 'REST API using the FHIR health standard' },
    projeto: projetos[0].nome, link: `${PERFIL}/exame-em-dia/blob/main/api/app.js`,
  },
  {
    tecnologia: { pt: 'PostgreSQL', en: 'PostgreSQL' },
    uso: { pt: 'Cada paciente acessa só os próprios exames', en: 'Each patient can only read their own results' },
    projeto: projetos[0].nome, link: `${PERFIL}/exame-em-dia/blob/main/supabase/1_tabela.sql`,
  },
  {
    tecnologia: { pt: 'GitHub Actions', en: 'GitHub Actions' },
    uso: { pt: 'Testes e publicação a cada mudança', en: 'Tests and deployment on every change' },
    projeto: projetos[0].nome, link: `${PERFIL}/exame-em-dia/blob/main/.github/workflows/publicar.yml`,
  },
  {
    tecnologia: { pt: 'IA no desenvolvimento', en: 'AI-assisted development' },
    uso: { pt: 'Claude Code para planejar, programar, testar e revisar', en: 'Claude Code for planning, coding, testing and review' },
    projeto: site, link: `${PERFIL}/jvbmc.github.io`,
  },
]

export const textos = {
  pt: {
    intro: 'Minha base é web. Agora estudo JavaScript e Flutter.',
    projetos: 'Projetos', tecnologias: 'Tecnologias', trocar: 'English',
    vetor: 'Vetor', furadeira: 'Furadeira em 3D, com a broca girando',
    divisas: ['Divisa entre ASCII e vetor', 'Divisa entre vetor e 3D'],
    falhou3d: 'Este navegador não conseguiu abrir o 3D.',
    oficina: 'Pode mexer, tudo roda no seu navegador',
    asciiTitulo: 'Transforme em ASCII', asciiTexto: 'Seu texto', asciiImagem: 'Usar uma foto',
    asciiErro: 'Não consegui abrir essa imagem. Tente um arquivo JPG ou PNG.',
    curvaTitulo: 'Desenhe um movimento', curvaPonto: 'Ponto', tocar: 'Repetir', suave: 'Suave', pulo: 'Pulo', freada: 'Freada',
    copiar: 'Copiar', copiado: 'Copiado', naoCopiou: 'Não copiou',
    projetosTitulo: 'Meus apps funcionam aqui dentro',
    projetosIntro: 'Escolha um e use no celular desta página.',
    escolha: 'Escolha um app', abrir: 'Usar o app', telaCheia: 'Abrir em outra aba', codigo: 'Ver código', baixar: 'Baixar para Android',
    tela: 'Tela do app', atualizado: 'Código atualizado em',
    provas: 'Cada tecnologia leva ao código', vejaCodigo: 'Código',
  },
  en: {
    intro: 'Web is my foundation. Now I’m learning JavaScript and Flutter.',
    projetos: 'Projects', tecnologias: 'Technologies', trocar: 'Português',
    vetor: 'Vector', furadeira: '3D drill with a spinning bit',
    divisas: ['Divider between ASCII and vector', 'Divider between vector and 3D'],
    falhou3d: 'This browser couldn’t open the 3D view.',
    oficina: 'Go ahead and play, it all runs in your browser',
    asciiTitulo: 'Turn it into ASCII', asciiTexto: 'Your text', asciiImagem: 'Use a photo',
    asciiErro: 'Couldn’t open that image. Try a JPG or PNG file.',
    curvaTitulo: 'Draw a movement', curvaPonto: 'Point', tocar: 'Replay', suave: 'Smooth', pulo: 'Bounce', freada: 'Brake',
    copiar: 'Copy', copiado: 'Copied', naoCopiou: 'Not copied',
    projetosTitulo: 'My apps run right here',
    projetosIntro: 'Pick one and use it on the phone. The apps are in Portuguese.',
    escolha: 'Pick an app', abrir: 'Use the app', telaCheia: 'Open in a new tab', codigo: 'View code', baixar: 'Download for Android',
    tela: 'Screen of', atualizado: 'Code updated on',
    provas: 'Every technology links to its code', vejaCodigo: 'Code',
  },
}
