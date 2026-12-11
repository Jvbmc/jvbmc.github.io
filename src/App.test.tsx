import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from './App'

beforeEach(() => {
  localStorage.setItem('idioma', 'pt')
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('sem rede'))))
})
afterEach(() => {
  cleanup()
  localStorage.clear()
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

test('filtra as tecnologias por como foram feitas', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Feito à mão' }))
  expect(screen.getByRole('heading', { name: 'SQLite' })).toBeTruthy()
  expect(screen.queryByRole('heading', { name: 'Node.js' })).toBeNull()
})

test('troca e lembra o idioma', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'English' }))
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Flutter apps you can run right here')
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
