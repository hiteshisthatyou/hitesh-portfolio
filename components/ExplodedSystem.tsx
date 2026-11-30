'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const layers = [
  { id: 'customer', label: 'CUSTOMER SIGNAL', sub: 'Needs · friction · trust', color: '#d7d8d0', y: 1.55, x: -1.45, z: 0.1 },
  { id: 'product', label: 'PRODUCT LOGIC', sub: 'Journeys · decisions · UX', color: '#b8c5b7', y: 0.52, x: 1.45, z: 0 },
  { id: 'operations', label: 'OPERATING SYSTEM', sub: 'People · process · controls', color: '#c5c6bf', y: -0.52, x: -1.45, z: 0 },
  { id: 'outcomes', label: 'MEASURABLE OUTCOMES', sub: 'Conversion · scale · value', color: '#27845f', y: -1.55, x: 1.45, z: 0.1 },
];

function SignalParticles({ progress }: { progress: MutableRefObject<number> }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useEffect(() => {
    const tick = (time: number) => {
      refs.current.forEach((mesh, i) => {
        if (!mesh) return;
        const t = (time * 0.00022 + i * 0.245) % 1;
        const spread = 0.35 + progress.current * 0.65;
        mesh.position.set(Math.sin(t * Math.PI * 2) * 1.05 * spread, (t - 0.5) * 4.2, Math.cos(t * Math.PI * 2) * 0.72);
        const pulse = 0.65 + Math.sin(time * 0.003 + i) * 0.25;
        mesh.scale.setScalar(pulse);
      });
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [progress]);
  return <group>{Array.from({ length: 8 }, (_, i) => <mesh key={i} ref={el => { refs.current[i] = el; }}>
    <sphereGeometry args={[i % 2 ? 0.025 : 0.038, 12, 12]} />
    <meshBasicMaterial color={i % 3 === 0 ? '#27845f' : '#9da99b'} transparent opacity={0.8} />
  </mesh>)}</group>;
}

function ExplodedCore({ progress }: { progress: MutableRefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Group | null)[]>([]);
  const connector = useRef<THREE.Group>(null);
  useEffect(() => {
    const update = () => {
      if (!root.current) return;
      const p = progress.current;
      root.current.rotation.y = p * 0.48;
      root.current.rotation.x = Math.sin(p * Math.PI) * 0.08;
      parts.current.forEach((part, i) => {
        if (!part) return;
        const spread = THREE.MathUtils.smoothstep(p, 0.12, 0.72);
        const distance = [1.25, 1.1, 1.1, 1.25][i] * spread;
        part.position.set(layers[i].x * distance, layers[i].y * (0.2 + spread * 0.8), layers[i].z + spread * (i % 2 ? 0.42 : -0.42));
        part.rotation.set(spread * (i % 2 ? 0.22 : -0.18), spread * (i + 1) * 0.18, spread * (i % 2 ? -0.14 : 0.14));
      });
      if (connector.current) connector.current.scale.set(1, 0.8 + p * 0.2, 1);
    };
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, [progress]);

  return <group ref={root}>
    <mesh>
      <icosahedronGeometry args={[0.66, 1]} />
      <meshStandardMaterial color="#e8e9e1" metalness={0.8} roughness={0.22} wireframe />
    </mesh>
    <mesh rotation={[Math.PI / 2.5, 0.2, 0]}>
      <torusGeometry args={[2.65, 0.006, 8, 120]} />
      <meshBasicMaterial color="#aeb8aa" transparent opacity={0.52} />
    </mesh>
    <mesh rotation={[0.4, 0, Math.PI / 2.8]}>
      <torusGeometry args={[2.2, 0.004, 8, 120]} />
      <meshBasicMaterial color="#c3c8bd" transparent opacity={0.42} />
    </mesh>
    <group ref={connector}>
      {[0, 1, 2, 3].map(i => <mesh key={i} rotation={[0, 0, i * Math.PI / 2]}>
        <cylinderGeometry args={[0.009, 0.009, 3.2, 8]} />
        <meshBasicMaterial color="#9b9e94" transparent opacity={0.35} />
      </mesh>)}
    </group>
    {layers.map((layer, i) => <group key={layer.id} ref={el => { parts.current[i] = el; }}>
      <mesh>
        <octahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color={layer.color} metalness={0.48} roughness={0.3} transparent opacity={0.94} />
      </mesh>
      <mesh scale={1.12}>
        <octahedronGeometry args={[0.62, 1]} />
        <meshBasicMaterial color={layer.color} wireframe transparent opacity={0.42} />
      </mesh>
      <Float speed={0.8 + i * 0.12} floatIntensity={0.08} rotationIntensity={0.06}>
        <mesh position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={layer.color} />
        </mesh>
      </Float>
    </group>)}
    <SignalParticles progress={progress} />
  </group>;
}

export default function ExplodedSystem() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const steps = gsap.utils.toArray<HTMLElement>('.exploded-copy-step', el);
      const final = el.querySelector<HTMLElement>('.exploded-final');
      gsap.set([...steps, ...(final ? [final] : [])], { autoAlpha: 0, y: 22 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: '+=2200', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.to(progress, { current: 1, duration: 1.8, ease: 'none' }, 0);
      steps.forEach((step, i) => {
        const at = 0.08 + i * 0.205;
        tl.to(step, { autoAlpha: 1, y: 0, duration: 0.055, ease: 'power2.out' }, at);
        tl.to(step, { autoAlpha: 0, y: -16, duration: 0.045, ease: 'power2.in' }, at + 0.145);
      });
      if (final) tl.to(final, { autoAlpha: 1, y: 0, duration: 0.09 }, 0.88);
      return () => tl.scrollTrigger?.kill();
    });
    mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
      gsap.set(progress, { current: 0.72 });
    });
    return () => mm.revert();
  }, []);

  return <section ref={section} className="section exploded-section" id="system-blueprint">
    <div className="wrap">
      <div className="section-head">
        <div>
          <p className="eyebrow chapter-label">04 / SYSTEM BLUEPRINT <span>HOW THE PIECES CONNECT</span></p>
          <h2>Make the system visible.</h2>
        </div>
        <p>Good products do not happen in one department. They emerge when every moving part understands the same signal.</p>
      </div>
      <div className="exploded-stage">
        <div className="exploded-visual">
          <div className="exploded-visual-meta"><span>FIG. 01</span><span>ANATOMY OF A PRODUCT SYSTEM</span></div>
          <div className="exploded-canvas" aria-label="Animated three-dimensional exploded diagram of a product operating system">
            <Canvas camera={{ position: [0, 0, 8.2], fov: 38 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
              <ambientLight intensity={1.6} />
              <directionalLight position={[4, 5, 6]} intensity={2.2} />
              <pointLight position={[-4, -2, 4]} intensity={1.1} color="#c8d6c7" />
              <ExplodedCore progress={progress} />
            </Canvas>
          </div>
          <div className="exploded-visual-foot"><span>INPUT</span><i/><span>DECISION</span><i/><span>EXECUTION</span><i/><span>IMPACT</span></div>
        </div>
        <div className="exploded-copy">
          {layers.map((layer, i) => <article className="exploded-copy-step" key={layer.id}>
            <span>0{i + 1} / LAYER</span><h3>{layer.label}</h3><p>{layer.sub}</p>
            <small>{['Listen before defining the problem.','Translate insight into a useful journey.','Make the experience work reliably at scale.','Measure what changed for the business.'][i]}</small>
          </article>)}
          <article className="exploded-final">
            <span>THE COMPLETE SYSTEM</span><h3>One connected experience.</h3>
            <p>Customer understanding, product decisions, operational execution and measurable outcomes working as one.</p>
          </article>
        </div>
      </div>
      <p className="exploded-caption">A product is the visible surface. The system behind it is where the work happens.</p>
    </div>
  </section>;
}
