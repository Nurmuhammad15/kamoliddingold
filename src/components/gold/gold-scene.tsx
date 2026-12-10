import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import outlines from "@/lib/world-outlines.json";
import {
  goldMotion,
  GOLD_ROTATION_DEGREES_PER_SECOND,
  goldCameraDistance,
} from "@/lib/gold-motion";
import type { MutableRefObject } from "react";
function tokenColor(token: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Color();
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  ctx.fillRect(0, 0, 1, 1);
  const p = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(
    (p[0] ?? 0) / 255,
    (p[1] ?? 0) / 255,
    (p[2] ?? 0) / 255,
    THREE.SRGBColorSpace,
  );
}
function earthTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const css = getComputedStyle(document.documentElement);
    ctx.fillStyle = css.getPropertyValue("--background");
    ctx.fillRect(0, 0, 2048, 1024);
    ctx.strokeStyle = css.getPropertyValue("--gold-dark");
    ctx.globalAlpha = 0.2;
    ctx.lineWidth = 1;
    for (let x = 0; x < 2048; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1024);
      ctx.stroke();
    }
    for (let y = 0; y < 1024; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(2048, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (const ring of outlines) {
      ctx.beginPath();
      let previousX: number | undefined;
      ring.forEach((point, i) => {
        const lon = point[0];
        const lat = point[1];
        if (lon === undefined || lat === undefined) return;
        const x = ((lon + 180) / 360) * 2048;
        const y = ((90 - lat) / 180) * 1024;
        if (i === 0 || (previousX !== undefined && Math.abs(x - previousX) > 1024))
          ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        previousX = x;
      });
      ctx.fillStyle = css.getPropertyValue("--secondary");
      ctx.fill();
      ctx.strokeStyle = css.getPropertyValue("--primary");
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
    // Tiny, controlled surface reflections provide texture without visual clutter.
    for (let i = 0; i < 650; i++) {
      const x = (Math.sin(i * 97.13) * 0.5 + 0.5) * 2048;
      const y = (Math.sin(i * 71.7) * 0.5 + 0.5) * 1024;
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = css.getPropertyValue("--primary");
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
function Universe({
  progress,
  reduced,
  onReady,
}: {
  progress: MutableRefObject<number>;
  reduced: boolean;
  onReady: () => void;
}) {
  const globe = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const stars = useRef<THREE.Points>(null);
  const ready = useRef(false);
  const spin = useRef(0);
  const texture = useMemo(earthTexture, []);
  const gold = useMemo(() => tokenColor("--primary"), []);
  const dark = useMemo(() => tokenColor("--secondary"), []);
  const particles = useMemo(() => {
    const p = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      p[i * 3] = Math.sin(i * 87.21) * 4.8;
      p[i * 3 + 1] = Math.cos(i * 63.11) * 2.8;
      p[i * 3 + 2] = Math.sin(i * 17.7) * 2 - 1;
    }
    return p;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame(({ camera, size, clock, pointer }, delta) => {
    const dt = Math.min(delta, 0.05);
    const motion = goldMotion(progress.current);
    if (!reduced) spin.current += (dt * GOLD_ROTATION_DEGREES_PER_SECOND * Math.PI) / 180;
    if (globe.current) {
      globe.current.rotation.y = spin.current + motion.rotation + 2.2;
      globe.current.position.y = motion.lift;
      globe.current.scale.setScalar(motion.scale);
    }
    if (rings.current) {
      rings.current.rotation.y = spin.current * 0.2 + motion.rotation * 0.35;
      rings.current.rotation.z = Math.sin(progress.current * Math.PI) * 0.12;
    }
    if (stars.current) {
      // Slow drift plus a soft twinkle; static (but visible) for reduced motion.
      stars.current.rotation.y = spin.current * 0.6;
      (stars.current.material as THREE.PointsMaterial).opacity = reduced
        ? 0.45
        : 0.36 + Math.sin(clock.elapsedTime * 1.1) * 0.12;
    }
    // Gentle parallax: the camera leans toward the pointer while still looking at the scene.
    const leanX = reduced ? 0 : pointer.x * 0.22;
    const leanY = reduced ? 0 : pointer.y * 0.12;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, leanX, 3, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.2 + leanY, 3, dt);
    camera.lookAt(0, 0.2, 0);
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      goldCameraDistance(size.width / size.height, progress.current),
      6,
      dt,
    );
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={3} color={gold} />
      <pointLight position={[-3, -1, 2]} intensity={15} color={gold} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 4, 2]} scale={[6, 3, 1]} />
        <Lightformer
          intensity={2}
          position={[-4, 1, 0]}
          rotation-y={Math.PI / 2}
          scale={[4, 6, 1]}
          color={gold}
        />
      </Environment>
      <group ref={globe} rotation={[0, 0.5, 0.08]}>
        <mesh>
          <sphereGeometry args={[1.72, 48, 32]} />
          <meshStandardMaterial
            map={texture}
            emissiveMap={texture}
            emissive={gold}
            emissiveIntensity={0.65}
            metalness={0.65}
            roughness={0.38}
          />
        </mesh>
      </group>
      <group ref={rings}>
        {[
          [1.92, 0.28, 0.03],
          [2.18, -0.28, 0.36],
          [2.55, 0.12, -0.16],
        ].map(([radius, rx, ry], i) => (
          <mesh key={i} rotation={[Math.PI / 2 + (rx ?? 0), ry ?? 0, i * 0.16]} scale={[1.2, 1, 1]}>
            <torusGeometry args={[radius ?? 2, 0.007, 6, 96]} />
            <meshStandardMaterial
              color={gold}
              emissive={gold}
              emissiveIntensity={0.3}
              metalness={0.9}
              roughness={0.23}
            />
          </mesh>
        ))}
      </group>
      <points ref={stars}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color={gold} size={0.012} transparent opacity={0.45} sizeAttenuation />
      </points>
      <group position={[0, -2.04, 0]}>
        <mesh>
          <cylinderGeometry args={[1.91, 2, 0.12, 80]} />
          <meshStandardMaterial color={dark} metalness={0.9} roughness={0.3} />
        </mesh>
        {[1.9, 1.72, 1.4].map((r) => (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
            <torusGeometry args={[r, 0.008, 6, 100]} />
            <meshStandardMaterial color={gold} emissive={gold} emissiveIntensity={0.4} />
          </mesh>
        ))}
      </group>
    </>
  );
}
export default function GoldScene({
  progress,
  reduced,
  active,
  onReady,
}: {
  progress: MutableRefObject<number>;
  reduced: boolean;
  active: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      className="world-canvas"
      dpr={1}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.2, 12], fov: 44 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <Universe progress={progress} reduced={reduced} onReady={onReady} />
    </Canvas>
  );
}
