"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Accent colour per route, so each page's flight has its own light. */
const ACCENTS: Record<string, [string, string]> = {
  "/": ["#34d399", "#a855f7"],
  "/about": ["#60a5fa", "#a855f7"],
  "/experience": ["#f59e0b", "#f97316"],
  "/projects": ["#34d399", "#22d3ee"],
  "/skills": ["#c084fc", "#ec4899"],
  "/languages": ["#2dd4bf", "#06b6d4"],
  "/achievements": ["#facc15", "#f59e0b"],
  "/contact": ["#f87171", "#e11d48"],
};

const DEPTH = 95; // how far the camera flies over a full page scroll

type ShapeKind = "ico" | "torus" | "knot" | "octa" | "dodeca" | "ring";

type ShapeDef = {
  kind: ShapeKind;
  position: [number, number, number];
  scale: number;
  wire: boolean;
  speed: number;
  phase: number;
};

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeShapes(count: number): ShapeDef[] {
  const rand = seeded(42);
  const kinds: ShapeKind[] = ["ico", "torus", "knot", "octa", "dodeca", "ring"];
  return Array.from({ length: count }, (_, i) => {
    const t = i / count;
    const angle = i * 2.4; // golden-angle spiral down the tunnel
    const radius = 7 + rand() * 4.5;
    return {
      kind: kinds[i % kinds.length],
      position: [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, -4 - t * DEPTH] as [number, number, number],
      scale: (0.6 + rand() * 1.0) * (i % 3 !== 0 ? 1 : 0.6),
      wire: i % 3 !== 0,
      speed: 0.15 + rand() * 0.35,
      phase: rand() * Math.PI * 2,
    };
  });
}

function Geometry({ kind }: { kind: ShapeKind }) {
  switch (kind) {
    case "ico":
      return <icosahedronGeometry args={[1, 1]} />;
    case "torus":
      return <torusGeometry args={[0.9, 0.32, 16, 48]} />;
    case "knot":
      return <torusKnotGeometry args={[0.75, 0.24, 96, 12]} />;
    case "octa":
      return <octahedronGeometry args={[1.1, 0]} />;
    case "dodeca":
      return <dodecahedronGeometry args={[1, 0]} />;
    case "ring":
      return <torusGeometry args={[1.2, 0.05, 8, 64]} />;
  }
}

function Shape({ def, wireMat, solidMat, animate }: { def: ShapeDef; wireMat: THREE.Material; solidMat: THREE.Material; animate: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!animate || !ref.current) return;
    const t = clock.elapsedTime * def.speed + def.phase;
    ref.current.rotation.x = t * 0.8;
    ref.current.rotation.y = t;
    ref.current.position.y = def.position[1] + Math.sin(t * 1.3) * 0.5;
  });
  return (
    <mesh ref={ref} position={def.position} scale={def.scale} material={def.wire ? wireMat : solidMat}>
      <Geometry kind={def.kind} />
    </mesh>
  );
}

/** Soft round dot, drawn once, so particles are glowing discs rather than squares. */
function useDotTexture() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.35, "rgba(255,255,255,0.6)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

function Particles({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const dot = useDotTexture();
  const positions = useMemo(() => {
    const rand = seeded(7);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2 + rand() * 14;
      const a = rand() * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r * 0.7;
      arr[i * 3 + 2] = 14 - rand() * (DEPTH + 30);
    }
    return arr;
  }, [count]);

  useFrame((_, dt) => {
    if (animate && ref.current) ref.current.rotation.z += dt * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        sizeAttenuation
        map={dot}
        alphaTest={0.01}
        color="#e0f2fe"
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

type RigProps = {
  pathname: string;
  animate: boolean;
  wireMat: THREE.MeshBasicMaterial;
  solidMat: THREE.MeshStandardMaterial;
  children: React.ReactNode;
};

function Rig({ pathname, animate, wireMat, solidMat, children }: RigProps) {
  const mouse = useRef({ x: 0, y: 0 });
  const roll = useRef(0);
  const light1 = useRef<THREE.PointLight>(null);
  const light2 = useRef<THREE.PointLight>(null);
  const group = useRef<THREE.Group>(null);
  const target = useMemo(() => ({ c1: new THREE.Color(), c2: new THREE.Color() }), []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const { camera } = state;
    const [a, b] = ACCENTS[pathname] ?? ACCENTS["/"];
    target.c1.set(a);
    target.c2.set(b);
    const lerpC = 1 - Math.pow(0.02, dt);
    light1.current?.color.lerp(target.c1, lerpC);
    light2.current?.color.lerp(target.c2, lerpC);
    wireMat.color.lerp(target.c1, lerpC);
    solidMat.emissive.lerp(target.c2, lerpC);

    if (!animate) return;

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));

    // Critically damped follow: smooth on top of Lenis, never overshoots.
    const k = 1 - Math.pow(0.0015, dt);
    const tz = 10 - p * DEPTH;
    camera.position.z += (tz - camera.position.z) * k;
    camera.position.x += (mouse.current.x * 1.6 - camera.position.x) * k * 0.6;
    camera.position.y += (-mouse.current.y * 1.0 - camera.position.y) * k * 0.6;
    roll.current += (p * Math.PI * 0.35 - roll.current) * k;
    camera.lookAt(camera.position.x * 0.4, camera.position.y * 0.4, camera.position.z - 10);
    camera.rotateZ(roll.current);
    if (group.current) group.current.rotation.z = p * Math.PI * 0.25;

    const t = state.clock.elapsedTime;
    if (light1.current) light1.current.position.set(Math.sin(t * 0.5) * 6, 3, camera.position.z - 6);
    if (light2.current) light2.current.position.set(Math.cos(t * 0.4) * -6, -3, camera.position.z - 12);
  });

  return (
    <>
      <fog attach="fog" args={["#020617", 5, 32]} />
      <ambientLight intensity={0.35} />
      <pointLight ref={light1} intensity={60} distance={30} decay={1.6} />
      <pointLight ref={light2} intensity={60} distance={30} decay={1.6} />
      <group ref={group}>{children}</group>
    </>
  );
}

function World({ pathname, animate, mobile }: { pathname: string; animate: boolean; mobile: boolean }) {
  const shapes = useMemo(() => makeShapes(mobile ? 12 : 22), [mobile]);
  const wireMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#34d399", wireframe: true, transparent: true, opacity: 0.28, depthWrite: false }),
    []
  );
  const solidMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0f172a",
        metalness: 0.7,
        roughness: 0.25,
        flatShading: true,
        emissive: new THREE.Color("#a855f7"),
        emissiveIntensity: 0.12,
      }),
    []
  );

  useEffect(
    () => () => {
      wireMat.dispose();
      solidMat.dispose();
    },
    [wireMat, solidMat]
  );

  return (
    <Rig pathname={pathname} animate={animate} wireMat={wireMat} solidMat={solidMat}>
      {shapes.map((s, i) => (
        <Shape key={i} def={s} wireMat={wireMat} solidMat={solidMat} animate={animate} />
      ))}
      <Particles count={mobile ? 700 : 1800} animate={animate} />
    </Rig>
  );
}

export default function Scene({ pathname, animate, mobile }: { pathname: string; animate: boolean; mobile: boolean }) {
  return (
    <Canvas
      className="!fixed inset-0 !h-screen !w-screen"
      style={{ pointerEvents: "none" }}
      dpr={mobile ? 1 : [1, 1.5]}
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 80 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
    >
      <World pathname={pathname} animate={animate} mobile={mobile} />
    </Canvas>
  );
}
