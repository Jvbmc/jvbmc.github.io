export type Idioma = 'pt' | 'en'
export type Origem = 'mao' | 'ia'
type Texto = Record<Idioma, string>

export const PERFIL = 'https://github.com/Jvbmc'

export const projetos = [
  {
    id: 'exame',
    repo: 'exame-em-dia',
    url: 'https://jvbmc.github.io/exame-em-dia/',
    origem: 'ia',
    nome: { pt: 'Exame em Dia', en: 'Exame em Dia' },
    resumo: {
      pt: 'Mostra a evolução de exames laboratoriais, com app, API e banco de dados. Os dados são fictícios: toque em “Ver demonstração”.',
      en: 'Tracks lab results over time, with an app, an API and a database. The data is fictional: tap “Ver demonstração”.',
    },
    nota: {
      pt: 'Feito com IA. Defini o produto, o escopo e as decisões; o Claude Code desenvolveu.',
      en: 'Built with AI. I set the product, scope and decisions; Claude Code developed it.',
    },
  },
  {
    id: 'tarefas',
    repo: 'gerenciador',
    url: 'https://jvbmc.github.io/gerenciador/',
    origem: 'mao',
    nome: { pt: 'Gerenciador de Tarefas', en: 'Task Manager' },
    resumo: {
      pt: 'Adiciona, conclui e exclui tarefas. Tudo fica salvo no próprio aparelho.',
      en: 'Add, complete and delete tasks. Everything is saved on the device.',
    },
    nota: { pt: 'Feito à mão, para aprender Dart e SQLite.', en: 'Written by hand, to learn Dart and SQLite.' },
  },
  {
    id: 'login',
    repo: 'Tela-de-Login-FLutter',
    url: 'https://tela-login-flutter.web.app',
    origem: 'mao',
    nome: { pt: 'Tela de Login', en: 'Login Screen' },
    resumo: {
      pt: 'Cadastro e login de usuários com Firebase, incluindo validação e mensagens de erro.',
      en: 'User sign-up and login with Firebase, including validation and error messages.',
    },
    nota: { pt: 'Feito à mão, para aprender Flutter e Firebase.', en: 'Written by hand, to learn Flutter and Firebase.' },
  },
] as const satisfies readonly {
  id: string; repo: string; url: string; origem: Origem; nome: Texto; resumo: Texto; nota: Texto
}[]

export const provas: { tecnologia: string; uso: Texto; projeto: Texto; origem: Origem; link: string }[] = [
  {
    tecnologia: 'Flutter e Dart',
    uso: { pt: 'Navegação entre telas, estado e listas', en: 'Screen navigation, state and lists' },
    projeto: projetos[1].nome, origem: 'mao',
    link: `${PERFIL}/gerenciador/blob/main/lib/main.dart`,
  },
  {
    tecnologia: 'SQLite',
    uso: { pt: 'Criar, ler, atualizar e excluir no banco local', en: 'Create, read, update and delete in a local database' },
    projeto: projetos[1].nome, origem: 'mao',
    link: `${PERFIL}/gerenciador/blob/main/lib/database/banco_dados.dart`,
  },
  {
    tecnologia: 'Firebase',
    uso: { pt: 'Login por e-mail e tratamento de erros', en: 'Email login and error handling' },
    projeto: projetos[2].nome, origem: 'mao',
    link: `${PERFIL}/Tela-de-Login-FLutter/blob/main/login_local/lib/telas/login.dart`,
  },
  {
    tecnologia: 'Node.js',
    uso: { pt: 'API REST no padrão de saúde FHIR', en: 'REST API using the FHIR health standard' },
    projeto: projetos[0].nome, origem: 'ia',
    link: `${PERFIL}/exame-em-dia/blob/main/api/app.js`,
  },
  {
    tecnologia: 'PostgreSQL',
    uso: { pt: 'Cada paciente acessa só os próprios exames', en: 'Each patient can only read their own results' },
    projeto: projetos[0].nome, origem: 'ia',
    link: `${PERFIL}/exame-em-dia/blob/main/supabase/1_tabela.sql`,
  },
  {
    tecnologia: 'GitHub Actions',
    uso: { pt: 'Testes e publicação a cada mudança', en: 'Tests and deployment on every change' },
    projeto: projetos[0].nome, origem: 'ia',
    link: `${PERFIL}/exame-em-dia/blob/main/.github/workflows/publicar.yml`,
  },
  {
    tecnologia: 'React e TypeScript',
    uso: { pt: 'Dois idiomas, dados do GitHub e testes', en: 'Two languages, GitHub data and tests' },
    projeto: { pt: 'Este site', en: 'This website' }, origem: 'ia',
    link: `${PERFIL}/jvbmc.github.io/blob/main/src/App.tsx`,
  },
]

export const textos = {
  pt: {
    titulo: 'Apps em Flutter que você abre aqui mesmo',
    intro: 'Dois escritos à mão, um feito com IA. Escolha um e use no celular desta página.',
    escolha: 'Escolha um app', abrir: 'Usar o app', telaCheia: 'Abrir em outra aba', codigo: 'Ver código', baixar: 'Baixar para Android',
    tela: 'Tela do app', atualizado: 'Código atualizado em',
    provas: 'Cada tecnologia leva ao código',
    filtro: 'Filtrar por como foi feito', todos: 'Tudo', mao: 'Feito à mão', ia: 'Feito com IA',
    vejaCodigo: 'Código',
    rodape: 'Mais projetos no GitHub', trocar: 'English',
  },
  en: {
    titulo: 'Flutter apps you can run right here',
    intro: 'Two written by hand, one built with AI. Pick one and use it on the phone. The apps are in Portuguese.',
    escolha: 'Pick an app', abrir: 'Use the app', telaCheia: 'Open in a new tab', codigo: 'View code', baixar: 'Download for Android',
    tela: 'Screen of', atualizado: 'Code updated on',
    provas: 'Every technology links to its code',
    filtro: 'Filter by how it was made', todos: 'All', mao: 'By hand', ia: 'With AI',
    vejaCodigo: 'Code',
    rodape: 'More projects on GitHub', trocar: 'Português',
  },
} satisfies Record<Idioma, Record<string, string>>
