'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Component, Suspense, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Mesh } from 'three'

function Lantern() {
  const group = useRef<Mesh>(null)
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.elapsedTime * 0.16 + state.pointer.x * 0.13
    group.current.rotation.x = state.pointer.y * 0.08
  })
  return (
    <Float speed={1.1} rotationIntensity={0.13} floatIntensity={0.3}>
      <mesh ref={group}>
        <cylinderGeometry args={[0.5, 0.5, 1.15, 8, 1, true]} />
        <meshStandardMaterial color="#c9a76a" metalness={0.82} roughness={0.28} side={2} />
        <mesh position={[0, 0.58, 0]}><coneGeometry args={[0.5, 0.42, 8]} /><meshStandardMaterial color="#bd9b61" metalness={0.8} roughness={0.3} /></mesh>
        <mesh position={[0, -0.58, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.5, 0.42, 8]} /><meshStandardMaterial color="#bd9b61" metalness={0.8} roughness={0.3} /></mesh>
        <mesh position={[0, 0, 0]}><icosahedronGeometry args={[0.24, 1]} /><meshStandardMaterial color="#e7c786" emissive="#b18b52" emissiveIntensity={0.5} metalness={0.5} roughness={0.22} /></mesh>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <mesh key={i} position={[0, 0, 0]} rotation={[0, (Math.PI / 4) * i, 0]}><boxGeometry args={[0.025, 1.32, 0.025]} /><meshStandardMaterial color="#e3c27d" metalness={0.8} roughness={0.25} /></mesh>)}
      </mesh>
    </Float>
  )
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function DecorativeLantern() {
  const [webglAvailable, setWebglAvailable] = useState(false)
  useEffect(() => {
    if (navigator.webdriver) {
      setWebglAvailable(false)
      return
    }
    const canvas = document.createElement('canvas')
    try {
      const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
      setWebglAvailable(Boolean(context))
      const loseContext = context?.getExtension('WEBGL_lose_context')
      loseContext?.loseContext()
    } catch {
      setWebglAvailable(false)
    }
  }, [])

  if (!webglAvailable) return <div className="lantern-fallback" aria-hidden="true"><span className="lantern-ornament" /></div>
  return <SceneBoundary fallback={<div className="lantern-fallback" aria-hidden="true"><span className="lantern-ornament" /></div>}>
    <div className="lantern-canvas" aria-hidden="true"><Canvas camera={{ position: [0, 0, 3.5], fov: 38 }} dpr={[1, 1.5]}><ambientLight intensity={1.6} /><pointLight position={[3, 3, 4]} intensity={30} color="#ffe2a4" /><Suspense fallback={null}><Lantern /></Suspense></Canvas></div>
  </SceneBoundary>
}

export default function LanternScene() { return <DecorativeLantern /> }
