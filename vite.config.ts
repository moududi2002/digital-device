import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** বিল্ডের সব ফাইলের তালিকা দিয়ে sw.js বানায়, যাতে বইটি ইন্টারনেট ছাড়াও খোলে। */
function offline(): Plugin {
  return {
    name: 'offline-sw',
    apply: 'build',
    generateBundle(_, bundle) {
      const files = Object.keys(bundle).filter((f) => !/\.(map|woff)$/.test(f) && f !== 'index.html')
      const version = files.join('|').split('').reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7).toString(36)
      const source = `const C='book-${version}',F=${JSON.stringify(['/', '/icon.svg', '/manifest.webmanifest', ...files.map((f) => '/' + f)])}
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
if(r.mode==='navigate'){e.respondWith(fetch(r).then(s=>{if(s.ok){const c=s.clone();e.waitUntil(caches.open(C).then(x=>x.put('/',c)))}return s}).catch(()=>caches.match('/',{ignoreVary:true})));return}
e.respondWith(caches.match(r,{ignoreVary:true}).then(m=>m||fetch(r)))})`
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

export default defineConfig({ plugins: [react(), offline()], build: { target: 'es2022', chunkSizeWarningLimit: 1200 } })
