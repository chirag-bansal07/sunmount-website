// One-off (2026-10-21): removed the base-flange rivets from the MonoRail 100 Pro clamp
// assemblies. Splits the merged mesh into connected parts and drops the small parts that sit
// at base-plate level, then re-encodes with meshopt. Usage: node scripts/strip-base-rivets.mjs public/models/<file>.glb ...
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { compactPrimitive, prune, meshopt } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'
await MeshoptDecoder.ready; await MeshoptEncoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder })

for (const file of process.argv.slice(2)) {
  const doc = await io.read(file)
  const prim = doc.getRoot().listMeshes()[0].listPrimitives()[0]
  const pos = prim.getAttribute('POSITION').getArray()
  const idx = prim.getIndices().getArray()
  const nV = pos.length / 3
  const key = new Map(); const rep = new Int32Array(nV)
  for (let i = 0; i < nV; i++) { const k = `${pos[i*3]},${pos[i*3+1]},${pos[i*3+2]}`; if (!key.has(k)) key.set(k, i); rep[i] = key.get(k) }
  const parent = Int32Array.from({ length: nV }, (_, i) => i)
  const find = a => { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a] } return a }
  const union = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b }
  for (let t = 0; t < idx.length; t += 3) { union(rep[idx[t]], rep[idx[t+1]]); union(rep[idx[t]], rep[idx[t+2]]) }
  const comps = new Map()
  for (let t = 0; t < idx.length; t += 3) {
    const r = find(rep[idx[t]]); let c = comps.get(r); if (!c) { c = { tris: 0, minY: 1e9, maxY: -1e9 }; comps.set(r, c) }
    c.tris++; for (let k = 0; k < 3; k++) { const y = pos[idx[t+k]*3+1]; if (y < c.minY) c.minY = y; if (y > c.maxY) c.maxY = y }
  }
  // Rivets: small parts (≈2.1k tris) whose whole extent sits at the base plate level
  const rivets = new Set([...comps].filter(([, c]) => c.tris < 2500 && c.tris > 1500 && c.maxY < -27000).map(([r]) => r))
  const keep = []
  for (let t = 0; t < idx.length; t += 3) if (!rivets.has(find(rep[idx[t]]))) keep.push(idx[t], idx[t+1], idx[t+2])
  console.log(`${file}: ${comps.size} parts, removing ${rivets.size} rivets, ${idx.length/3} → ${keep.length/3} tris`)
  prim.getIndices().setArray(new Uint32Array(keep))
  compactPrimitive(prim)
  await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: 'high' }))
  await io.write(file, doc)
}
