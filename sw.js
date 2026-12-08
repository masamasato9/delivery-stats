const inventory = {"shell":[{"path":"assets/analysis-ByGjS2Av.js","bytes":6272,"sha256":"854b9f643dca54dcdbc7ff026da816e2a71acfcff67f923769b005c66335b5f2"},{"path":"assets/analysis-data--sNpLQ-0.js","bytes":2220,"sha256":"04b15968f9b2df586abf4fa5bdaeffadd09ec5491f5dc49bc4004391aa9590e8"},{"path":"assets/app-CHoYPQ-z.js","bytes":97103,"sha256":"c3787fba9cda32a101a99cb9cf61f946264c878064c556ec92ecd749f8421362"},{"path":"assets/app-Vj1ggCSX.css","bytes":14621,"sha256":"ff578901c1477cfecd721493b50b0b0b2343c3d41aa2886a2dedb2b663059a49"},{"path":"assets/delivery-stats-logo-header-jiivzx6p.png","bytes":24391,"sha256":"9ec7a566038af5b478d3dc28c4a39f871677f6ccc0f2649b83a771447e042116"},{"path":"assets/management-CHRbaVK-.js","bytes":178184,"sha256":"ec2dadce3576da565888670452271e0531afef7bed8b9eb5416984abeed13707"},{"path":"assets/zip-reader-D4OqlFYc.js","bytes":87,"sha256":"da3b8d5080690a06d57455e8097498e0e29f738f66fe7552604c8c0d95a055fd"},{"path":"icons/icon-180.png","bytes":36797,"sha256":"82602172cab67da46632e6f4605ea1a669964ffe544b4414dbc7e26b20ee851d"},{"path":"icons/icon-192.png","bytes":41681,"sha256":"6c565d134d36cf24d4896f7277c47a1ee63a8961c06730f0f91995bc202691f0"},{"path":"icons/icon-512.png","bytes":273482,"sha256":"a8d13588569e13635d28730f44f817e3e2aab09fd85081a43444efdad64ec9a8"},{"path":"icons/icon-maskable-512.png","bytes":96105,"sha256":"bdb8366676545108f94ef76facad2534ffadc636039b3f89cc7b3ebd0b206969"},{"path":"index.html","bytes":14965,"sha256":"eb803cec193c934e27a6acd0420b6d233e08fbd9d62068ba2406db2fcf8abfe2"},{"path":"manifest.webmanifest","bytes":606,"sha256":"8c25e6810980479b6eea51d356d1548f58297915b7f7dded51e0c50dc2e53a2d"}],"ocr":[{"path":"ocr/worker.min.js","bytes":111269,"sha256":"f113187fae220d9f895d7bd28d2b94d7640261ae91031b0d6005c2773fcb9861"},{"path":"ocr/model-manifest.json","bytes":1541,"sha256":"6aed5cd1a2acdc4c1f9cb4fd1151ecb73ae8ff7bb73bf411de72cb4e7843ae18"},{"path":"ocr/models/fast/jpn.traineddata","bytes":2471260,"sha256":"1f5de9236d2e85f5fdf4b3c500f2d4926f8d9449f28f5394472d9e8d83b91b4d"},{"path":"ocr/core/tesseract-core-lstm.wasm.js","bytes":3896484,"sha256":"eef5f8b2f8e20e150680b20adaec4a60babafee3adbe8a94583c81fee46e8680"},{"path":"ocr/core/tesseract-core-lstm.wasm","bytes":2855361,"sha256":"66b17df6e20c5329a17ffa9c202a47eaa3e32500b253d4c7f38e7f2bc01457c3"},{"path":"ocr/core/tesseract-core-simd-lstm.wasm.js","bytes":3899472,"sha256":"c58b46a4c796c0b8afccf77591d5b875b6896b45d402bbce8caa6f5362447b38"},{"path":"ocr/core/tesseract-core-simd-lstm.wasm","bytes":2857601,"sha256":"34e8d50cac216427d86bf397d610fdd9f49492539bbcdfbfccc4eda20c810bea"},{"path":"ocr/core/tesseract-core-relaxedsimd-lstm.wasm.js","bytes":3905767,"sha256":"861a536cf9ef8e63cb644d57bab39c388f37f7d6b6f60024b741c5f6b39a59b3"},{"path":"ocr/core/tesseract-core-relaxedsimd-lstm.wasm","bytes":2862266,"sha256":"7985c92d4c64e7267d24cadffe1b2a1da6bf8aa55fdcaf953fe94fe122a24545"}],"version":"6196c6c292ed8a95e9847270","ocrVersion":"b92e00eaf9ff8a22aa6c24d3"};
// inventory is generated from the final Vite output.
const scope = new URL(self.registration.scope)
const prefix = 'delivery-stats:' + encodeURIComponent(scope.pathname) + ':'
const shellPrefix = prefix + 'shell:'
const ocrPrefix = prefix + 'ocr:'
const shellName = shellPrefix + inventory.version
const ocrName = ocrPrefix + inventory.ocrVersion
const urls = entries => new Map(entries.map(entry => [new URL(entry.path, scope).href, entry]))
const shell = urls(inventory.shell)
const ocr = urls(inventory.ocr)
const home = new URL('index.html', scope).href
const shellUrl = url => url === scope.href || url === home
const clientsInApp = async () => (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
  .filter(client => {
    const url = new URL(client.url)
    return url.origin === scope.origin && (url.pathname === scope.pathname || url.pathname === new URL(home).pathname)
  })

async function digest(bytes) {
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2, '0')).join('')
}

async function verifiedFetch(url, entry) {
  const response = await fetch(url, { cache: 'reload', redirect: 'error', credentials: 'same-origin', signal: AbortSignal.timeout(60_000) })
  if (response.status !== 200 || (entry.path !== 'index.html' && response.headers.get('content-type')?.includes('text/html')))
    throw new Error(`資産の取得に失敗しました: ${entry.path} (HTTP ${response.status})`)
  if (!response.body) throw new Error(`資産が空です: ${entry.path}`)
  const reader = response.body.getReader()
  const buffer = new Uint8Array(entry.bytes)
  let offset = 0
  try {
    while (true) {
      const result = await reader.read()
      if (result.done) break
      if (offset + result.value.byteLength > entry.bytes) throw new Error(`資産のサイズが異なります: ${entry.path}`)
      buffer.set(result.value, offset)
      offset += result.value.byteLength
    }
  } catch (error) {
    await reader.cancel().catch(() => {})
    throw error
  } finally { reader.releaseLock() }
  if (offset !== entry.bytes || await digest(buffer) !== entry.sha256) throw new Error(`資産の整合性が一致しません: ${entry.path}`)
  const headers = new Headers(response.headers)
  headers.delete('content-encoding')
  headers.set('content-length', String(entry.bytes))
  headers.set('x-delivery-stats-sha256', entry.sha256)
  return new Response(buffer, { headers })
}

async function checkedMatch(url, entry, cacheName) {
  const response = await caches.match(url, { cacheName })
  return response?.headers.get('x-delivery-stats-sha256') === entry.sha256 &&
    response.headers.get('content-length') === String(entry.bytes) ? response : undefined
}

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(shellName)
  try {
    for (const [url, entry] of shell) {
      if (!await checkedMatch(url, entry, shellName)) await cache.put(url, await verifiedFetch(url, entry))
    }
  } catch (error) {
    await caches.delete(shellName)
    throw error
  }
})()))

self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys()
  // Retain one predecessor for any old page still finishing its navigation.
  for (const [namespace, current] of [[shellPrefix, shellName], [ocrPrefix, ocrName]]) {
    const older = keys.filter(key => key.startsWith(namespace) && key !== current)
    await Promise.all(older.slice(0, -1).map(key => caches.delete(key)))
  }
  if (keys.filter(key => key.startsWith(shellPrefix)).length === 1) await self.clients.claim()
})()))

async function count(entries, cacheName) {
  let bytes = 0, total = 0, files = 0
  for (const [url, entry] of entries) {
    total += entry.bytes
    if (await checkedMatch(url, entry, cacheName)) { bytes += entry.bytes; files++ }
  }
  return { bytes, total, files, count: entries.size, ready: files === entries.size }
}

let preparing
function prepare(port, repair) {
  preparing ??= (async () => {
    const cache = await caches.open(ocrName)
    for (const [url, entry] of ocr) {
      const cached = await checkedMatch(url, entry, ocrName)
      if (!cached || (repair && await digest(await cached.arrayBuffer()) !== entry.sha256))
        await cache.put(url, await verifiedFetch(url, entry))
      port?.postMessage({ progress: await count(ocr, ocrName) })
    }
  })().finally(() => { preparing = undefined })
  return preparing
}

self.addEventListener('message', event => {
  const port = event.ports[0]
  if (!port || !event.source?.url || !event.source.url.startsWith(scope.href)) return
  const { type, repair } = event.data ?? {}
  event.waitUntil((async () => {
    try {
      if (type === 'activate') {
        const clients = await clientsInApp()
        if (clients.length !== 1 || clients[0].id !== event.source.id)
          throw new Error('他のDelivery Statsのタブやアプリを閉じてから、更新を再試行してください。')
        await self.skipWaiting()
        port.postMessage({ accepted: true })
      } else {
        if (type === 'prepare') await prepare(port, repair === true)
        else if (type !== 'status') return
        port.postMessage({ shell: await count(shell, shellName), ocr: await count(ocr, ocrName), version: inventory.version })
      }
    } catch (error) {
      port.postMessage({ error: error instanceof Error ? error.message : String(error) })
    }
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' && request.method !== 'HEAD') return
  const url = new URL(request.url)
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return
  const key = request.mode === 'navigate' && shellUrl(url.origin + url.pathname) ? home : url.href
  const app = shell.get(key)
  const model = ocr.get(key)
  if (!app && !model && !(request.mode !== 'navigate' && url.pathname.startsWith(new URL('assets/', scope).pathname))) return
  event.respondWith((async () => {
    try {
      if (app || model) {
        const cacheName = app ? shellName : ocrName
        const cached = await checkedMatch(key, app ?? model, cacheName)
        if (cached) return request.method === 'HEAD' ? new Response(null, { headers: cached.headers }) : cached
        if (model) {
          const fresh = await fetch(request, { redirect: 'error' })
          if (!fresh.ok || fresh.headers.get('content-type')?.includes('text/html')) throw new Error('OCR asset unavailable')
          return fresh
        }
        const response = await verifiedFetch(key, app)
        const cache = await caches.open(shellName)
        await cache.put(key, response.clone())
        return request.method === 'HEAD' ? new Response(null, { headers: response.headers }) : response
      }
      // An old page may still request a hashed chunk after a user-approved activation.
      for (const name of (await caches.keys()).filter(name => name.startsWith(shellPrefix) && name !== shellName)) {
        const response = await caches.match(request, { cacheName: name })
        if (response) return response
      }
      return await fetch(request, { redirect: 'error' })
    } catch {
      return new Response('オフライン資産を取得できません。通信を確認して準備をやり直してください。', {
        status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      })
    }
  })())
})
