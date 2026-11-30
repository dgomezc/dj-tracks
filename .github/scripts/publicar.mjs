import { appendFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { extraerResumen, textoPublicacion } from './resumen.mjs'

const owner = 'dgomezc'
const repo = 'dj-tracks'
const image = `ghcr.io/${owner}/${repo}`
const marker = 'dj-tracks-release-v1\n'
function command(name, args, options = {}) {
  return (execFileSync(name, args, { encoding: 'utf8', ...options }) ?? '').trim()
}

async function api(path, options = {}) {
  const response = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${process.env.GH_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'dj-tracks-release',
      ...options.headers,
    },
  })
  if (response.status === 404 && options.allow404) return null
  if (!response.ok) throw new Error(`GitHub ${path}: HTTP ${response.status}: ${await response.text()}`)
  return response.status === 204 ? null : response.json()
}

async function manifestExists(version) {
  const auth = await fetch(`https://ghcr.io/token?scope=repository:${owner}/${repo}:pull`)
  if (!auth.ok) throw new Error(`No se puede comprobar GHCR anónimamente: HTTP ${auth.status}.`)
  const { token } = await auth.json()
  const response = await fetch(`https://ghcr.io/v2/${owner}/${repo}/manifests/${version}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json' },
  })
  if (response.status === 404) return false
  if (!response.ok) throw new Error(`No se puede comprobar la imagen: HTTP ${response.status}.`)
  return true
}

function releaseTags() {
  return command('git', ['tag', '--list', 'v*']).split('\n').filter(Boolean)
}

function readTag(tag) {
  const type = command('git', ['cat-file', '-t', `refs/tags/${tag}`])
  if (type !== 'tag') return null
  const raw = command('git', ['cat-file', 'tag', `refs/tags/${tag}`])
  const message = raw.slice(raw.indexOf('\n\n') + 2)
  if (!message.startsWith(marker)) return null
  return JSON.parse(message.slice(marker.length))
}

function nextVersion(tags) {
  const versions = tags.map(tag => /^v(\d+)\.(\d+)\.(\d+)$/.exec(tag))
    .filter(Boolean).map(match => match.slice(1).map(Number))
    .sort((a, b) => b[0] - a[0] || b[1] - a[1] || b[2] - a[2])
  if (!versions.length) throw new Error('No hay una versión estable inicial; no se puede asignar una versión.')
  const [major, minor, patch] = versions[0]
  return `v${major}.${minor}.${patch + 1}`
}

async function main() {
  const number = process.env.PR_NUMBER
  if (!/^[1-9]\d*$/.test(number ?? '')) throw new Error('Número de PR inválido.')
  const pr = await api(`/repos/${owner}/${repo}/pulls/${number}`)
  if (!pr?.merged || pr.base?.ref !== 'develop' || !pr.merge_commit_sha)
    throw new Error('La publicación solo admite un PR mergeado en develop.')
  const revision = command('git', ['rev-parse', 'HEAD'])
  if (revision !== pr.merge_commit_sha) throw new Error('La revisión no coincide con el merge del PR.')
  command('git', ['fetch', '--tags', 'origin'])
  const tags = releaseTags()
  const existing = tags.map(tag => [tag, readTag(tag)]).filter(([, info]) => info?.pr === pr.number)
  if (existing.length > 1) throw new Error('El PR tiene más de una versión asignada; requiere intervención manual.')

  let info
  if (existing.length) {
    const [tag, recorded] = existing[0]
    if (recorded.version !== tag || recorded.revision !== revision
        || command('git', ['rev-list', '-n', '1', tag]) !== revision)
      throw new Error('La etiqueta asignada no coincide con el merge o sus metadatos.')
    info = recorded
  } else {
    const resumen = extraerResumen(pr.body)
    const version = nextVersion(tags)
    if (await manifestExists(version)) throw new Error(`La imagen ${version} ya existe sin etiqueta Git correspondiente.`)
    info = { version, revision, pr: pr.number, resumen }
    writeFileSync('release-tag-message.txt', marker + JSON.stringify(info) + '\n')
    command('git', ['config', 'user.name', 'github-actions[bot]'])
    command('git', ['config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com'])
    command('git', ['tag', '-a', version, revision, '-F', 'release-tag-message.txt'])
    command('git', ['push', 'origin', `refs/tags/${version}`], { stdio: 'inherit' })
  }

  writeFileSync('release-info.json', JSON.stringify(info) + '\n')
  if (await manifestExists(info.version)) {
    command('docker', ['pull', '--platform', 'linux/amd64', `${image}:${info.version}`], { stdio: 'inherit' })
    const labels = JSON.parse(command('docker', ['image', 'inspect', `${image}:${info.version}`, '--format', '{{json .Config.Labels}}']))
    if (labels['org.opencontainers.image.revision'] !== revision
        || labels['org.opencontainers.image.version'] !== info.version
        || labels['org.opencontainers.image.description'] !== info.resumen
        || labels['io.dj-tracks.pull-request'] !== String(pr.number))
      throw new Error('La imagen existente no coincide con la asignación; no se sobrescribe.')
  } else {
    command('docker', ['buildx', 'build', '--platform', 'linux/amd64', '--push',
      '--tag', `${image}:${info.version}`,
      '--label', `org.opencontainers.image.source=https://github.com/${owner}/${repo}`,
      '--label', `org.opencontainers.image.revision=${revision}`,
      '--label', `org.opencontainers.image.version=${info.version}`,
      '--label', `org.opencontainers.image.description=${info.resumen}`,
      '--label', `io.dj-tracks.pull-request=${pr.number}`, '.'], { stdio: 'inherit' })
  }
  const body = textoPublicacion(info)
  const path = `/repos/${owner}/${repo}`
  const published = await api(`${path}/releases/tags/${info.version}`, { allow404: true })
  if (published) {
    if (published.body !== body || published.draft) throw new Error('La release existente no coincide; no se sobrescribe.')
  } else {
    await api(`${path}/releases`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tag_name: info.version, name: info.version, body, draft: false, prerelease: false }),
    })
  }
  const commentMarker = `<!-- dj-tracks-release:${info.version} -->`
  let found = false
  for (let page = 1; ; page++) {
    const comments = await api(`${path}/issues/${pr.number}/comments?per_page=100&page=${page}`)
    const previous = comments.find(comment => comment.user?.login === 'github-actions[bot]'
      && comment.body?.includes(commentMarker))
    if (previous) {
      if (previous.body !== `${commentMarker}\n${body}`) throw new Error('El comentario existente no coincide; no se sobrescribe.')
      found = true
      break
    }
    if (comments.length < 100) break
  }
  if (!found) await api(`${path}/issues/${pr.number}/comments`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ body: `${commentMarker}\n${body}` }),
  })
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `# Publicación ${info.version}\n\n${body}`)
  console.log(`Publicada ${image}:${info.version} para PR #${pr.number}.`)
}

main().catch(error => {
  console.error(`Publicación incompleta: ${error.message}. Revisa la etiqueta, imagen y release antes de reintentar el mismo PR.`)
  process.exitCode = 1
})
