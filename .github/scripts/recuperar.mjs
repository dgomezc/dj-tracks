import { execFileSync } from 'node:child_process'
import { extraerResumen, textoPublicacion } from './resumen.mjs'

const repo = '/repos/dgomezc/dj-tracks'
const marker = 'dj-tracks-release-v1\n'

async function api(path, options = {}) {
  const response = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${process.env.GH_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'dj-tracks-recovery',
      ...options.headers,
    },
  })
  if (response.status === 404 && options.allow404) return null
  if (!response.ok) throw new Error(`GitHub ${path}: HTTP ${response.status}: ${await response.text()}`)
  return response.status === 204 ? null : response.json()
}

function command(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim()
}

let registryToken
async function imageExists(version) {
  if (!registryToken) {
    const response = await fetch('https://ghcr.io/token?scope=repository:dgomezc/dj-tracks:pull')
    if (!response.ok) throw new Error(`No se puede comprobar GHCR: HTTP ${response.status}.`)
    registryToken = (await response.json()).token
  }
  const response = await fetch(`https://ghcr.io/v2/dgomezc/dj-tracks/manifests/${version}`, {
    method: 'HEAD',
    headers: {
      Authorization: `Bearer ${registryToken}`,
      Accept: 'application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json',
    },
  })
  if (response.status === 404) return false
  if (!response.ok) throw new Error(`No se puede comprobar la imagen ${version}: HTTP ${response.status}.`)
  return true
}

async function main() {
  command(['fetch', '--tags', 'origin'])
  const assigned = new Map()
  for (const tag of command(['tag', '--list', 'v*']).split('\n').filter(Boolean)) {
    if (command(['cat-file', '-t', `refs/tags/${tag}`]) !== 'tag') continue
    const raw = command(['cat-file', 'tag', `refs/tags/${tag}`])
    const message = raw.slice(raw.indexOf('\n\n') + 2)
    if (!message.startsWith(marker)) continue
    const info = JSON.parse(message.slice(marker.length))
    if (assigned.has(info.pr)) throw new Error(`El PR #${info.pr} tiene varias versiones.`)
    assigned.set(info.pr, info)
  }

  const baseline = await api(`${repo}/pulls/31`)
  if (!baseline.merged_at) throw new Error('No se encuentra el PR base de v1.0.0.')
  const prs = []
  for (let page = 1; ; page++) {
    const batch = await api(`${repo}/pulls?state=closed&per_page=100&page=${page}`)
    prs.push(...batch.filter(pr => pr.base.ref === 'develop' && pr.merged_at > baseline.merged_at))
    if (batch.length < 100) break
  }
  prs.sort((a, b) => a.merged_at.localeCompare(b.merged_at) || a.number - b.number)
  let started = false
  let failures = 0
  for (const pr of prs) {
    if (!started) {
      const file = await api(`${repo}/contents/.github/workflows/versionar-pr.yml?ref=${pr.merge_commit_sha}`, { allow404: true })
      if (!file) continue
      started = true
    }
    const info = assigned.get(pr.number)
    if (!info) {
      try { extraerResumen(pr.body) }
      catch (error) {
        console.error(`PR #${pr.number}: ${error.message}`)
        failures++
        continue
      }
    }
    if (info) {
      const release = await api(`${repo}/releases/tags/${info.version}`, { allow404: true })
      const body = textoPublicacion(info)
      let found = false
      for (let page = 1; ; page++) {
        const comments = await api(`${repo}/issues/${pr.number}/comments?per_page=100&page=${page}`)
        if (comments.some(comment => comment.user?.login === 'github-actions[bot]'
          && comment.body === `<!-- dj-tracks-release:${info.version} -->\n${body}`)) { found = true; break }
        if (comments.length < 100) break
      }
      if (release?.body === body && !release.draft && found && await imageExists(info.version)) continue
    }
    await api(`${repo}/actions/workflows/versionar-pr.yml/dispatches`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref: 'develop', inputs: { pr: String(pr.number) } }),
    })
    console.log(`Recuperación solicitada para PR #${pr.number}.`)
  }
  if (failures) throw new Error(`${failures} PR requieren corregir el resumen y reintentar.`)
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
