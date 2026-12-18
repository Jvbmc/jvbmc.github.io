import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from './App'
import { paraAscii } from './ascii'
import { haQuanto } from './AoVivo'

// O jsdom não tem WebGL nem canvas.
vi.mock('./furadeira', () => ({ montar: () => () => {} }))

beforeEach(() => {
  localStorage.setItem('idioma', 'pt')
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('sem rede'))))
})
afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test('roda o app na página ao tocar em usar', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Usar o app' }))
  expect(screen.getByTitle('Exame em Dia').getAttribute('src')).toBe('https://jvbmc.github.io/exame-em-dia/')
})

test('a câmera ASCII só carrega depois do clique', () => {
  render(<App />)
  expect(screen.queryByTitle('Sua câmera em ASCII')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Ligar câmera' }))
  expect(screen.getByTitle('Sua câmera em ASCII').getAttribute('src')).toBe('https://jvbmc.github.io/camera-ascii/?auto')
  fireEvent.click(screen.getByRole('button', { name: 'Desligar câmera' }))
  expect(screen.queryByTitle('Sua câmera em ASCII')).toBeNull()
  expect(screen.getByRole('button', { name: 'Ligar câmera' })).toBeTruthy()
})

test('troca e lembra o idioma', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'English' }))
  expect(screen.getByRole('heading', { name: 'My project runs right here' })).toBeTruthy()
  expect(document.documentElement.lang).toBe('en')
  expect(localStorage.getItem('idioma')).toBe('en')
})

test('mostra a data do repositório quando a API responde', async () => {
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
    ok: true, json: () => Promise.resolve({ pushed_at: '2026-12-10T18:00:00Z' }),
  })))
  render(<App />)
  expect((await screen.findAllByText(/10 de dezembro de 2026/)).length).toBe(2)
})

test('as setas movem a divisa sem passar da outra', async () => {
  render(<App />)
  const primeira = await screen.findByRole('slider', { name: 'Divisa entre ASCII e vetor' })
  fireEvent.keyDown(primeira, { key: 'ArrowRight' })
  expect(primeira.getAttribute('aria-valuenow')).toBe('36')
  for (let i = 0; i < 40; i++) fireEvent.keyDown(primeira, { key: 'ArrowRight' })
  expect(primeira.getAttribute('aria-valuenow')).toBe('60')
})

test('ASCII: pixel escuro vira letra cheia, claro e transparente viram espaço', () => {
  const preto = [0, 0, 0, 255], branco = [255, 255, 255, 255], vazio = [0, 0, 0, 0]
  expect(paraAscii([...preto, ...branco, ...vazio, ...preto], 2, 2)).toBe('@ \n @')
  expect(paraAscii([...preto, ...preto, ...branco, ...branco], 2, 2, true)).toBe('  \n@@')
})

test('o modo pixels troca o texto por imagem e oferece baixar', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Pixels' }))
  expect(document.querySelector('.ascii canvas')).toBeTruthy()
  const ferramenta = within(document.querySelector('.ascii')!.closest('article')!)
  expect(ferramenta.getByRole('button', { name: 'Baixar imagem' })).toBeTruthy()
  expect(ferramenta.queryByRole('button', { name: 'Copiar' })).toBeNull()
})

test('mostra a clínica com link para a simulação', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: 'Entrar na simulação' }).getAttribute('href')).toBe('https://jvbmc.github.io/sistema-clinica/app.html')
})

test('link interno rola sem deixar # no endereço', () => {
  const rolar = vi.fn()
  Element.prototype.scrollIntoView = rolar
  render(<App />)
  fireEvent.click(screen.getByRole('link', { name: 'Tecnologias' }))
  expect(rolar).toHaveBeenCalled()
  expect(location.hash).toBe('')
})

test('digitar jvbmc abre a área de trabalho, e o ícone abre o app numa janela', () => {
  render(<App />)
  for (const tecla of 'jvbmc') fireEvent.keyDown(window, { key: tecla })
  const mesa = within(screen.getByRole('dialog', { name: 'Área de trabalho' }))
  fireEvent.click(mesa.getByRole('button', { name: /Clínica Bem-Estar/ }))
  expect(mesa.getByTitle('Clínica Bem-Estar').getAttribute('src')).toBe('https://jvbmc.github.io/sistema-clinica/app.html')
  fireEvent.click(mesa.getByRole('button', { name: 'Fechar Clínica Bem-Estar' }))
  expect(mesa.queryByTitle('Clínica Bem-Estar')).toBeNull()
  fireEvent.click(mesa.getByRole('button', { name: 'Voltar ao site' }))
  expect(screen.queryByRole('dialog')).toBeNull()
})

test('o carimbo também abre a área de trabalho', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Abrir' }))
  expect(screen.getByRole('dialog', { name: 'Área de trabalho' })).toBeTruthy()
})

test('pausar animações marca a página e é lembrado', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Pausar animações' }))
  expect(document.documentElement.hasAttribute('data-parado')).toBe(true)
  expect(localStorage.getItem('parado')).toBe('1')
})

test('a faixa ao vivo mostra o último push público', async () => {
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
    ok: true, json: () => Promise.resolve([{ type: 'WatchEvent' }, { type: 'PushEvent', repo: { name: 'Jvbmc/exame-em-dia' }, created_at: new Date().toISOString() }]),
  })))
  render(<App />)
  expect(await screen.findByText(/último push .* exame-em-dia/)).toBeTruthy()
})

test('tempo relativo usa a maior unidade que cabe', () => {
  const agora = new Date('2026-12-18T12:00:00Z')
  expect(haQuanto(new Date('2026-12-18T09:00:00Z'), agora, 'pt')).toBe('há 3 horas')
  expect(haQuanto(new Date('2026-12-16T12:00:00Z'), agora, 'en')).toBe('2 days ago')
  expect(haQuanto(new Date('2026-12-18T11:59:40Z'), agora, 'pt')).toBe('agora')
})
