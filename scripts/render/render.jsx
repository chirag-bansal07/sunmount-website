// Product photo renderer — see scripts/render/render-products.mjs. Served by `vite` in dev only; not part of the site build.
/* eslint-disable react-refresh/only-export-components -- standalone entry, never hot-reloaded */
import { Suspense, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import { Lights, Env, Shadows, Model } from '../../src/three/scene'

const q = new URLSearchParams(location.search)
const model  = q.get('model')
const yaw    = Number(q.get('yaw')   || 0.55)   // radians around Y — 3/4 product angle
const pitch  = Number(q.get('pitch') || 0.32)   // radians above the horizon
const margin = Number(q.get('margin')|| 1.12)
const FOV = 38

/** After the GLB is in the scene: fit the camera to its bounding sphere, bake shadow, then flag ready. */
function FitAndReady({ target }) {
  const { camera } = useThree()
  const n = useRef(0)
  useFrame(() => {
    n.current++
    if (n.current === 1 && target.current) {
      const box = new THREE.Box3().setFromObject(target.current)
      const centre = box.getCenter(new THREE.Vector3())
      const sphere = box.getBoundingSphere(new THREE.Sphere())
      const vFov = THREE.MathUtils.degToRad(FOV)
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      let dist = sphere.radius / Math.sin(vFov / 2)
      const corners = [0,1,2,3,4,5,6,7].map(i => new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z))
      // Tighten: project the 8 box corners and shrink the distance until the widest one touches the margin
      for (let pass = 0; pass < 4; pass++) {
        camera.position.copy(centre).addScaledVector(dir, dist)
        camera.lookAt(centre)
        camera.updateMatrixWorld()
        let s = 0
        for (const c of corners) { const p = c.clone().project(camera); s = Math.max(s, Math.abs(p.x), Math.abs(p.y)) }
        dist *= s * margin
      }
      camera.position.copy(centre).addScaledVector(dir, dist)
      camera.lookAt(centre)
      camera.updateProjectionMatrix()
    }
    if (n.current === 10) window.__ready = true
  })
  return null
}

function Scene() {
  const ref = useRef()
  return (
    <>
      <group ref={ref}><Model name={model} /></group>
      <Env />
      <Shadows key={model} />
      <FitAndReady target={ref} />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <Canvas dpr={2} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}>
    <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={FOV} />
    <Lights />
    <Suspense fallback={null}><Scene /></Suspense>
  </Canvas>
)
