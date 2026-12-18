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

export const clinica = {
  repo: 'sistema-clinica',
  url: 'https://jvbmc.github.io/sistema-clinica/app.html',
  apresentacao: 'https://jvbmc.github.io/sistema-clinica/',
  nome: 'Clínica Bem-Estar',
  resumo: {
    pt: 'Um sistema completo para uma clínica pequena: agenda da recepção, triagem com classificação de risco, prontuário com assinatura, portal do paciente e indicadores do gestor. Troque de papel no menu do seu nome e veja o mesmo paciente passar por todos.',
    en: 'A complete system for a small clinic: front desk schedule, triage with risk rating, signed medical records, a patient portal and manager dashboards. Switch roles from the menu under your name and follow the same patient through each one.',
  },
  partes: {
    pt: ['React e TypeScript, com cinco papéis e telas próprias para cada um', 'Postgres no Supabase com RLS por papel e auditoria de quem abre o prontuário', 'Atendimento assinado não muda mais: correção só por adendo', 'Testes de banco com pgTAP e testes das telas com Vitest'],
    en: ['React and TypeScript, five roles with their own screens', 'Postgres on Supabase with per-role RLS and an audit of who opens each record', 'A signed visit can no longer change: fixes go in as addenda', 'Database tests with pgTAP and UI tests with Vitest'],
  },
}


export const provas: { tecnologia: Texto; uso: Texto }[] = [
  {
    tecnologia: { pt: 'HTML e CSS', en: 'HTML and CSS' },
    uso: { pt: 'Animação ligada à rolagem, layout responsivo e modo escuro', en: 'Scroll-driven animation, responsive layout and dark mode' },
  },
  {
    tecnologia: { pt: 'React e TypeScript', en: 'React and TypeScript' },
    uso: { pt: 'Componentes, dois idiomas e dados da API do GitHub', en: 'Components, two languages and GitHub API data' },
  },
  {
    tecnologia: { pt: 'Three.js', en: 'Three.js' },
    uso: { pt: 'Modelo 3D montado só com código', en: '3D model built entirely in code' },
  },
  {
    tecnologia: { pt: 'SVG e Canvas', en: 'SVG and Canvas' },
    uso: { pt: 'Editor de curvas e conversor de imagem em ASCII', en: 'Curve editor and image to ASCII converter' },
  },
  {
    tecnologia: { pt: 'Flutter e Dart', en: 'Flutter and Dart' },
    uso: { pt: 'Gráfico interativo, animações e versão para computador', en: 'Interactive chart, animations and a desktop layout' },
  },
  {
    tecnologia: { pt: 'SQLite', en: 'SQLite' },
    uso: { pt: 'Banco local: criar, ler, atualizar e excluir', en: 'Local database: create, read, update and delete' },
  },
  {
    tecnologia: { pt: 'Supabase', en: 'Supabase' },
    uso: { pt: 'Login com e-mail e senha', en: 'Email and password login' },
  },
  {
    tecnologia: { pt: 'Node.js', en: 'Node.js' },
    uso: { pt: 'API REST no padrão de saúde FHIR', en: 'REST API using the FHIR health standard' },
  },
  {
    tecnologia: { pt: 'PostgreSQL', en: 'PostgreSQL' },
    uso: { pt: 'Cada paciente acessa só os próprios exames', en: 'Each patient can only read their own results' },
  },
  {
    tecnologia: { pt: 'PostgreSQL e RLS', en: 'PostgreSQL and RLS' },
    uso: { pt: 'Cada papel da clínica vê só o que lhe cabe, e toda leitura de prontuário fica registrada', en: 'Each clinic role sees only what it needs, and every record read is logged' },
  },
  {
    tecnologia: { pt: 'pgTAP', en: 'pgTAP' },
    uso: { pt: 'Testes das permissões direto no banco', en: 'Permission tests run inside the database' },
  },
  {
    tecnologia: { pt: 'GitHub Actions', en: 'GitHub Actions' },
    uso: { pt: 'Testes e publicação a cada mudança', en: 'Tests and deployment on every change' },
  },
  {
    tecnologia: { pt: 'IA no desenvolvimento', en: 'AI-assisted development' },
    uso: { pt: 'Claude Code para planejar, programar, testar e revisar', en: 'Claude Code for planning, coding, testing and review' },
  },
]

export const textos = {
  pt: {
    intro: 'Desenvolvedor web e mobile, apaixonado por programação e sempre estudando. Crio sites e apps da interface ao banco de dados.',
    projetos: 'Projetos', tecnologias: 'Tecnologias', trocar: 'Idioma',
    vetor: 'Vetor', furadeira: 'Furadeira em 3D, com a broca girando',
    divisas: ['Divisa entre ASCII e vetor', 'Divisa entre vetor e 3D'],
    falhou3d: 'Este navegador não conseguiu abrir o 3D.',
    oficina: 'Pode mexer, tudo roda no seu navegador',
    asciiTitulo: 'Transforme em ASCII ou pixels', asciiModo: 'Desenhar com', letras: 'Letras', pixels: 'Pixels', baixarImagem: 'Baixar imagem', asciiTexto: 'Seu texto', asciiImagem: 'Usar uma foto',
    asciiErro: 'Não consegui abrir essa imagem. Tente um arquivo JPG ou PNG.',
    curvaTitulo: 'Desenhe um movimento', curvaPonto: 'Ponto', tocar: 'Repetir', suave: 'Suave', pulo: 'Pulo', freada: 'Freada',
    copiar: 'Copiar', copiado: 'Copiado', naoCopiou: 'Não copiou',
    cameraTitulo: 'Sua câmera em ASCII', cameraIntro: 'Colorida e em tempo real. Tire uma foto ou grave um GIF; a imagem não sai do seu aparelho.', ligarCamera: 'Ligar câmera', desligarCamera: 'Desligar câmera',
    projetosTitulo: 'Meu projeto funciona aqui dentro',
    projetosIntro: 'Toque em “Usar o app” e depois em “Ver demonstração”. Os dados são fictícios.',
    abrir: 'Usar o app', telaCheia: 'Abrir em outra aba', codigo: 'Ver código', baixar: 'Baixar para Android',
    clinicaTitulo: 'Um sistema de clínica, da recepção ao prontuário',
    clinicaIntro: 'Funciona no navegador, sem conta. Os dados são fictícios e ficam só na sua aba.',
    entrar: 'Entrar na simulação', verApresentacao: 'Ver apresentação', telaClinica: 'Agenda do dia da recepção',
    tela: 'Tela do app', atualizado: 'Código atualizado em',
    provas: 'Tecnologias que uso', feitoPor: 'Feito por João', oficinaCurto: 'Oficina',
    folha: (n: number, total: number) => `Folha ${n} de ${total}`,
    carimboProjeto: 'Projeto', carimboAutor: 'Autor', carimboEscala: 'Escala', carimboData: 'Data',
    brasil: 'Brasil', ultimoPush: 'último push', pausar: 'Pausar animações',
    mesa: 'Área de trabalho', abrirMesa: 'Abrir', tarefas: 'Janelas abertas', sair: 'Voltar ao site', fechar: 'Fechar',
    leiaMeNome: 'leia-me.txt',
    leiaMe: ['Você achou a área de trabalho.', 'Clique num ícone para abrir o projeto numa janela. Arraste pela barra de título.', 'Tudo aqui é de verdade: os apps rodam dentro das janelas.', 'Para voltar ao site, aperte Esc.'],
  },
  en: {
    intro: 'Web and mobile developer, passionate about programming and always learning. I build sites and apps from UI to database.',
    projetos: 'Projects', tecnologias: 'Technologies', trocar: 'Language',
    vetor: 'Vector', furadeira: '3D drill with a spinning bit',
    divisas: ['Divider between ASCII and vector', 'Divider between vector and 3D'],
    falhou3d: 'This browser couldn’t open the 3D view.',
    oficina: 'Go ahead and play, it all runs in your browser',
    asciiTitulo: 'Turn it into ASCII or pixels', asciiModo: 'Draw with', letras: 'Letters', pixels: 'Pixels', baixarImagem: 'Download image', asciiTexto: 'Your text', asciiImagem: 'Use a photo',
    asciiErro: 'Couldn’t open that image. Try a JPG or PNG file.',
    curvaTitulo: 'Draw a movement', curvaPonto: 'Point', tocar: 'Replay', suave: 'Smooth', pulo: 'Bounce', freada: 'Brake',
    copiar: 'Copy', copiado: 'Copied', naoCopiou: 'Not copied',
    cameraTitulo: 'Your camera in ASCII', cameraIntro: 'In color and in real time. Take a photo or record a GIF; the image never leaves your device.', ligarCamera: 'Turn on camera', desligarCamera: 'Turn off camera',
    projetosTitulo: 'My project runs right here',
    projetosIntro: 'Tap “Use the app”, then “Ver demonstração”. The data is fictional and the app is in Portuguese.',
    abrir: 'Use the app', telaCheia: 'Open in a new tab', codigo: 'View code', baixar: 'Download for Android',
    clinicaTitulo: 'A clinic system, from front desk to medical record',
    clinicaIntro: 'Runs in the browser, no account needed. The data is fictional and stays in your tab. The app is in Portuguese.',
    entrar: 'Open the simulation', verApresentacao: 'See the overview', telaClinica: 'The front desk’s daily schedule',
    tela: 'Screen of', atualizado: 'Code updated on',
    provas: 'Technologies I use', feitoPor: 'Made by João', oficinaCurto: 'Workshop',
    folha: (n: number, total: number) => `Sheet ${n} of ${total}`,
    carimboProjeto: 'Project', carimboAutor: 'Author', carimboEscala: 'Scale', carimboData: 'Date',
    brasil: 'Brazil', ultimoPush: 'last push', pausar: 'Pause motion',
    mesa: 'Desktop', abrirMesa: 'Open', tarefas: 'Open windows', sair: 'Back to the site', fechar: 'Close',
    leiaMeNome: 'readme.txt',
    leiaMe: ['You found the desktop.', 'Click an icon to open a project in a window. Drag it by the title bar.', 'Everything here is real: the apps run inside the windows.', 'Press Esc to go back to the site.'],
  },
}
