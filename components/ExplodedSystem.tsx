'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const layers = [
  { id:'customer', label:'CUSTOMER SIGNAL', sub:'Needs · friction · trust', color:'#d7d8d0', y:1.55, x:-1.45, z:0.1 },
  { id:'product', label:'PRODUCT LOGIC', sub:'Journeys · decisions · UX', color:'#b8c5b7', y:0.52, x:1.45, z:0 },
  { id:'operations', label:'OPERATING SYSTEM', sub:'People · process · controls', color:'#c5c6bf', y:-0.52, x:-1.45, z:0 },
  { id:'outcomes', label:'MEASURABLE OUTCOMES', sub:'Conversion · scale · value', color:'#27845f', y:-1.55, x:1.45, z:0.1 },
];

function ExplodedCore({ progress }: { progress: MutableRefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Group|null)[]>([]);
  const connector = useRef<THREE.Group>(null);

  useEffect(() => {
    const update = () => {
      if (!root.current) return;
      const p = progress.current;
      root.current.rotation.y = p * 0.48;
      root.current.rotation.x = Math.sin(p * Math.PI) * 0.08;
      parts.current.forEach((part, i) => {
        if (!part) return;
        const target = p < 0.18 ? 0 : THREE.MathUtils.smoothstep(p, 0.18, 0.72);
        const spread = [1.25, 1.1, 1.1, 1.25][i] * target;
        part.position.set(layers[i].x * spread, layers[i].y * (0.2 + target * 0.8), layers[i].z + target * (i%2 ? 0.42 : -0.42));
        part.rotation.set(target * (i%2 ? 0.22 : -0.18), target * (i+1) * 0.18, target * (i%2 ? -0.14 : 0.14));
      });
      if (connector.current) connector.current.scale.setScalar(0.8 + p * 0.2);
    };
    const ticker = () => update();
    gsap.ticker.add(ticker);
    return () => gsap.ticker.remove(ticker);
  }, [progress]);

  return <group ref={root}>
    <mesh position={[0,0,0]}>
      <icosahedronGeometry args={[0.68,1]}/>
      <meshStandardMaterial color="#e5e5de" metalness={0.72} roughness={0.24} wireframe/>
    </mesh>
    <group ref={connector}>
      {[0,1,2,3].map((i)=><mesh key={i} rotation={[0,0,i*Math.PI/2]}><cylinderGeometry args={[0.012,0.012,3.2,8]}/><meshBasicMaterial color="#9b9e94" transparent opacity={0.42}/></mesh>)}
    </group>
    {layers.map((layer,i)=><group key={layer.id} ref={el=>{parts.current[i]=el}}>
      <mesh>
        <octahedronGeometry args={[0.62,1]}/>
        <meshStandardMaterial color={layer.color} metalness={0.48} roughness={0.3} transparent opacity={0.94}/>
      </mesh>
      <mesh scale={1.12}>
        <octahedronGeometry args={[0.62,1]}/>
        <meshBasicMaterial color={layer.color} wireframe transparent opacity={0.42}/>
      </mesh>
      <Float speed={0.8+i*.12} floatIntensity={0.08} rotationIntensity={0.06}>
        <mesh position={[0,0.72,0]}>
          <sphereGeometry args={[0.055,16,16]}/>
          <meshBasicMaterial color={layer.color}/>
        </mesh>
      </Float>
    </group>)}
  </group>;
}

export default function ExplodedSystem() {
  const section=useRef<HTMLElement>(null);
  const progress=useRef(0);
  const copy=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const el=section.current;
    if(!el) return;
    const mm=gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)',()=>{
      const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:'+=1900',pin:true,scrub:1.1,anticipatePin:1,invalidateOnRefresh:true}});
      tl.to(progress,{current:1,duration:1,ease:'none'},0);
      tl.fromTo('.exploded-copy-step',{autoAlpha:0,y:28},{autoAlpha:1,y:0,stagger:0.28,duration:0.22,ease:'power2.out'},0.08);
      tl.to('.exploded-copy-step',{autoAlpha:0,y:-18,stagger:0.2,duration:0.18,ease:'power2.in'},0.78);
      tl.to('.exploded-final',{autoAlpha:1,y:0,duration:0.2},0.86);
      return ()=>tl.scrollTrigger?.kill();
    });
    mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)',()=>{
      gsap.set(progress,{current:0.72});
    });
    return ()=>mm.revert();
  },[]);

  return <section ref={section} className="section exploded-section" id="system-blueprint">
    <div className="wrap">
      <div className="section-head">
        <div><p className="eyebrow chapter-label">04 / SYSTEM BLUEPRINT <span>HOW THE PIECES CONNECT</span></p><h2>Make the system visible.</h2></div>
        <p>Complex work becomes easier to understand when you can see how each layer connects.</p>
      </div>
      <div className="exploded-stage">
        <div className="exploded-canvas" aria-label="Three-dimensional exploded diagram of a product operating system">
          <Canvas camera={{position:[0,0,8.2],fov:38}} dpr={[1,1.6]} gl={{alpha:true,antialias:true}}>
            <ambientLight intensity={1.6}/>
            <directionalLight position={[4,5,6]} intensity={2.2}/>
            <pointLight position={[-4,-2,4]} intensity={1.1} color="#c8d6c7"/>
            <ExplodedCore progress={progress}/>
          </Canvas>
        </div>
        <div className="exploded-copy" ref={copy}>
          {layers.map((layer,i)=><article className="exploded-copy-step" key={layer.id}>
            <span>0{i+1} / LAYER</span><h3>{layer.label}</h3><p>{layer.sub}</p>
          </article>)}
          <article className="exploded-final"><span>THE COMPLETE SYSTEM</span><h3>One connected experience.</h3><p>Customer understanding, product decisions, operational execution and measurable outcomes working as one.</p></article>
        </div>
      </div>
    </div>
  </section>;
}
