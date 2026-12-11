const LETRAS = ' .:-=+*#%@'

/** Quanto de tinta o pixel pede, de 0 (branco ou transparente) a 1 (preto). */
export function tinta(pixels: ArrayLike<number>, i: number) {
  const brilho = (pixels[i] * 0.21 + pixels[i + 1] * 0.72 + pixels[i + 2] * 0.07) / 255
  return (1 - Math.min(brilho, 1)) * (pixels[i + 3] / 255)
}

/** Troca cada pixel RGBA por uma letra: quanto mais escuro o pixel, mais cheia a letra. */
export function paraAscii(pixels: ArrayLike<number>, largura: number, altura: number, deCabecaParaBaixo = false) {
  const linhas: string[] = []
  for (let y = 0; y < altura; y++) {
    let linha = ''
    for (let x = 0; x < largura; x++) {
      linha += LETRAS[Math.round(tinta(pixels, (y * largura + x) * 4) * (LETRAS.length - 1))]
    }
    linhas.push(linha)
  }
  // O WebGL entrega as linhas de baixo para cima.
  return (deCabecaParaBaixo ? linhas.reverse() : linhas).join('\n')
}
