import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export function extraerResumen(body) {
  const text = (body ?? '').replace(/\r\n/g, '\n')
  const match = /^##\s+Resumen de cambios\s*$/im.exec(text)
  if (!match) throw new Error('Falta la sección obligatoria «## Resumen de cambios».')
  const following = text.slice(match.index + match[0].length)
  const next = /^#{1,2}\s+/m.exec(following)
  const summary = following.slice(0, next?.index ?? following.length)
    .replace(/<!--[\s\S]*?-->/g, '').trim()
  if (!summary || summary === 'Describe aquí los cambios visibles de este PR.')
    throw new Error('La sección «Resumen de cambios» está vacía.')
  if (Buffer.byteLength(summary, 'utf8') > 4000)
    throw new Error('El resumen supera el límite de 4000 bytes.')
  return summary
}

export function textoPublicacion(info) {
  const safe = info.resumen.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  return `## Resumen de cambios\n\n${safe}\n\nPR #${info.pr} · Revisión \`${info.revision}\`\n\nImagen: \`ghcr.io/dgomezc/dj-tracks:${info.version}\`\n`
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))
    extraerResumen(event.pull_request?.body)
    console.log('Resumen de cambios válido.')
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
