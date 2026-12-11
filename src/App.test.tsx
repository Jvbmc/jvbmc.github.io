import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from './App'
import { paraAscii } from './ascii'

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

test('roda o app escolhido e volta para a imagem ao trocar', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Gerenciador de Tarefas' }))
  fireEvent.click(screen.getByRole('button', { name: 'Usar o app' }))
  expect(screen.getByTitle('Gerenciador de Tarefas').getAttribute('src')).toBe('https://jvbmc.github.io/gerenciador/')

  fireEvent.click(screen.getByRole('button', { name: 'Tela de Login' }))
  expect(document.querySelector('iframe')).toBeNull()
})

test('troca e lembra o idioma', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'English' }))
  expect(screen.getByRole('heading', { name: 'My apps run right here' })).toBeTruthy()
  expect(document.documentElement.lang).toBe('en')
  expect(localStorage.getItem('idioma')).toBe('en')
})

test('mostra a data do repositório quando a API responde', async () => {
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({
    ok: true, json: () => Promise.resolve([{ name: 'exame-em-dia', pushed_at: '2026-12-10T18:00:00Z' }]),
  })))
  render(<App />)
  expect(await screen.findByText(/10 de dezembro de 2026/)).toBeTruthy()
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
