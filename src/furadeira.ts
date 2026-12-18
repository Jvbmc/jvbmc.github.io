import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { paraAscii } from './ascii'

const PONTA = new THREE.Vector3(3.95, 0, 0)

class Espiral extends THREE.Curve<THREE.Vector3> {
  inicio: number
  constructor(inicio: number) {
    super()
    this.inicio = inicio
  }
  getPoint(t: number, alvo = new THREE.Vector3()) {
    const angulo = this.inicio + t * Math.PI * 9
    return alvo.set(2.1 + t * 1.62, Math.cos(angulo) * 0.12, Math.sin(angulo) * 0.12)
  }
}

/** Monta a furadeira com formas simples. `arestas` guarda as linhas usadas no desenho vetorial. */
function criarFuradeira() {
  const corpo = new THREE.Group()
  const mandril = new THREE.Group()
  const arestas: { linhas: THREE.BufferAttribute; malha: THREE.Object3D }[] = []
  corpo.add(mandril)

  const material = (color: string, roughness = 0.45, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness })
  const azul = material('#1d4f8c')
  const preto = material('#1b262b', 0.7)
  const metal = material('#c9d1d6', 0.25, 0.85)
  const amarelo = material('#ffd42e')

  function peca(pai: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material, geoSimples = geo) {
    const malha = new THREE.Mesh(geo, mat)
    pai.add(malha)
    const linhas = new THREE.EdgesGeometry(geoSimples, 20).getAttribute('position') as THREE.BufferAttribute
    arestas.push({ linhas, malha })
  }

  /** Cilindro deitado no eixo X, de x1 a x2. */
  function cilindro(pai: THREE.Group, x1: number, x2: number, r1: number, r2: number, mat: THREE.Material) {
    const geo = (lados: number) =>
      new THREE.CylinderGeometry(r2, r1, x2 - x1, lados).rotateZ(-Math.PI / 2).translate((x1 + x2) / 2, 0, 0)
    peca(pai, geo(48), mat, geo(12))
  }

  function tubo(pai: THREE.Group, curva: THREE.Curve<THREE.Vector3>, raio: number, mat: THREE.Material, partes = 60) {
    peca(pai, new THREE.TubeGeometry(curva, partes, raio, 12), mat, new THREE.TubeGeometry(curva, partes, raio, 3))
  }

  // Motor
  cilindro(corpo, -1.75, -1.55, 0.36, 0.56, preto)
  cilindro(corpo, -1.55, -1.1, 0.6, 0.6, preto)
  for (const x of [-1.46, -1.32, -1.18]) cilindro(corpo, x, x + 0.05, 0.63, 0.63, azul)
  cilindro(corpo, -1.1, 0.35, 0.64, 0.64, azul)
  cilindro(corpo, 0.35, 0.95, 0.62, 0.46, azul)
  cilindro(corpo, 0.95, 1.1, 0.48, 0.48, amarelo)

  // Cabo, gatilho e fio
  const perfil = new THREE.Shape()
  perfil.moveTo(-1.5, -0.3)
  perfil.lineTo(-0.35, -0.3)
  perfil.bezierCurveTo(-0.75, -0.9, -0.75, -1.4, -0.8, -2.05)
  perfil.lineTo(-1.6, -2.05)
  perfil.bezierCurveTo(-1.7, -1.4, -1.75, -0.9, -1.5, -0.3)
  const cabo = { depth: 0.5, bevelSize: 0.09, bevelThickness: 0.09, curveSegments: 10 }
  peca(corpo, new THREE.ExtrudeGeometry(perfil, cabo).translate(0, 0, -0.25), preto)
  peca(corpo, new THREE.BoxGeometry(0.24, 0.5, 0.3).rotateZ(-0.35).translate(-0.6, -0.88, 0), amarelo)
  tubo(corpo, new THREE.CatmullRomCurve3([
    [-1.2, -2.1, 0], [-1.3, -2.5, 0], [-2, -2.75, 0.1], [-3.2, -2.3, 0], [-5, -2.6, -0.4], [-9, -1.6, -0.8],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z))), 0.07, preto)

  // Punho da frente
  const punho = (lados: number) => new THREE.CylinderGeometry(0.17, 0.21, 1.15, lados).translate(0.78, -1.1, 0)
  peca(corpo, punho(32), preto, punho(8))

  // Mandril e broca: a parte que gira
  cilindro(mandril, 1.1, 1.65, 0.4, 0.4, metal)
  cilindro(mandril, 1.65, 2.1, 0.38, 0.2, preto)
  cilindro(mandril, 2.1, 3.75, 0.07, 0.07, metal)
  cilindro(mandril, 3.7, 3.95, 0.13, 0.005, metal)
  tubo(mandril, new Espiral(0), 0.055, metal, 110)
  tubo(mandril, new Espiral(Math.PI), 0.055, metal, 110)

  // Centraliza a peça, para girar em torno do próprio meio.
  corpo.position.set(-0.8, 0.7, 0)
  return { corpo, mandril, arestas }
}

/** Liga a cena ao palco e devolve a função que desliga tudo. */
export function montar(palco: HTMLElement) {
  const tela = palco.querySelector('canvas')!
  const texto = palco.querySelector('pre')!
  const svg = palco.querySelector('svg')!
  const tracado = svg.querySelector('path')!
  const buraco = palco.querySelector<HTMLElement>('.buraco')!

  const desenho = new THREE.WebGLRenderer({ canvas: tela, alpha: true, antialias: true })
  desenho.setPixelRatio(Math.min(devicePixelRatio, 2))
  desenho.toneMapping = THREE.ACESFilmicToneMapping

  const cena = new THREE.Scene()
  const ambiente = new THREE.PMREMGenerator(desenho)
  cena.environment = ambiente.fromScene(new RoomEnvironment(), 0.04).texture
  const luz = new THREE.DirectionalLight('#fff', 2.5)
  luz.position.set(-2, 5, 6)
  cena.add(luz)

  const camera = new THREE.PerspectiveCamera(28)
  const { corpo, mandril, arestas } = criarFuradeira()
  const giro = new THREE.Group().add(corpo)
  cena.add(giro)

  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)')
  const alvoAscii = new THREE.WebGLRenderTarget(1, 1)
  let pixels = new Uint8Array(4)
  let largura = 1, altura = 1
  let arrasteX = 0, arrasteY = 0
  let rolagem = scrollY, velocidade = 0
  let anterior = 0, quadro = 0, id = 0

  function redimensionar() {
    largura = palco.clientWidth || 1
    altura = palco.clientHeight || 1
    desenho.setSize(largura, altura, false)
    camera.aspect = largura / altura
    const abertura = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    // A câmera se afasta até caberem 7 unidades de largura e 4 de altura.
    camera.position.z = Math.max(4 / 2 / abertura, 7 / 2 / (abertura * camera.aspect))
    camera.updateProjectionMatrix()
    svg.setAttribute('viewBox', `0 0 ${largura} ${altura}`)

    const estilo = getComputedStyle(texto)
    const medida = document.createElement('canvas').getContext('2d')!
    medida.font = `${estilo.fontSize} ${estilo.fontFamily}`
    const colunas = Math.max(1, Math.round(largura / medida.measureText('M').width))
    const linhas = Math.max(1, Math.round(altura / parseFloat(estilo.lineHeight)))
    alvoAscii.setSize(colunas, linhas)
    pixels = new Uint8Array(colunas * linhas * 4)
  }

  function desenharAscii() {
    desenho.setRenderTarget(alvoAscii)
    desenho.clear()
    desenho.render(cena, camera)
    desenho.readRenderTargetPixels(alvoAscii, 0, 0, alvoAscii.width, alvoAscii.height, pixels)
    desenho.setRenderTarget(null)
    texto.textContent = paraAscii(pixels, alvoAscii.width, alvoAscii.height, true)
  }

  const ponto = new THREE.Vector3()
  /** Posição do ponto na tela, em pixels. */
  function projetar() {
    ponto.project(camera)
    return [((ponto.x + 1) / 2) * largura, ((1 - ponto.y) / 2) * altura]
  }

  function desenharVetor() {
    let d = ''
    for (const { linhas, malha } of arestas) {
      for (let i = 0; i < linhas.count; i++) {
        ponto.fromBufferAttribute(linhas, i).applyMatrix4(malha.matrixWorld)
        const [x, y] = projetar()
        d += `${i % 2 ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
      }
    }
    tracado.setAttribute('d', d)
  }

  function animar(agora: number) {
    id = requestAnimationFrame(animar)
    const tempo = Math.min((agora - anterior) / 1000, 0.05)
    anterior = agora

    const parado = semMovimento.matches || document.documentElement.hasAttribute('data-parado')
    velocidade += (Math.abs(scrollY - rolagem) * 0.6 - velocidade) * 0.12
    rolagem = scrollY
    if (!parado) mandril.rotation.x += tempo * (2 + velocidade)
    const balanco = parado ? 0 : Math.sin(agora / 1600)
    giro.rotation.set(0.14 + arrasteY + balanco * 0.03, -0.3 + arrasteX + balanco * 0.07, balanco * 0.02)

    desenho.render(cena, camera)
    desenharVetor()
    // O texto é a camada mais cara, então é atualizado em quadros alternados.
    if (quadro++ % 2 === 0) desenharAscii()

    ponto.copy(PONTA).applyMatrix4(mandril.matrixWorld)
    const [x, y] = projetar()
    buraco.style.setProperty('--x', `${x}px`)
    buraco.style.setProperty('--y', `${y}px`)
  }

  function arrastar(e: PointerEvent) {
    if (!e.buttons || (e.target as Element).closest('button')) return
    arrasteX += e.movementX * 0.008
    arrasteY = THREE.MathUtils.clamp(arrasteY + e.movementY * 0.006, -0.9, 0.9)
  }

  const tamanho = new ResizeObserver(redimensionar)
  tamanho.observe(palco)
  redimensionar()
  palco.addEventListener('pointermove', arrastar)

  // Fora da tela, a animação para e não gasta bateria.
  const visivel = new IntersectionObserver(([entrada]) => {
    cancelAnimationFrame(id)
    if (entrada.isIntersecting) id = requestAnimationFrame(animar)
  })
  visivel.observe(palco)

  return () => {
    cancelAnimationFrame(id)
    tamanho.disconnect()
    visivel.disconnect()
    palco.removeEventListener('pointermove', arrastar)
    cena.traverse(o => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose()
        o.material.dispose()
      }
    })
    cena.environment?.dispose()
    ambiente.dispose()
    alvoAscii.dispose()
    desenho.dispose()
  }
}
