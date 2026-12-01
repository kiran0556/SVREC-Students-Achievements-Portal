import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* ============================================================
   Procedural 3D Trophy — matches the supplied reference:
   - Large classical championship cup with lathe geometry
   - Ornate curved handles on both sides (TorusKnot-derived)
   - Domed ornamental lid
   - Round finial on top
   - Detailed gold metallic body
   - Black cylindrical base with gold band
   - Premium award-ceremony appearance
   ============================================================ */

/* Gold material preset */
function GoldMaterial({ roughness = 0.25, metalness = 0.95, color = '#C9920A' }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={metalness}
      roughness={roughness}
      envMapIntensity={2.5}
    />
  );
}

/* Dark base material */
function DarkMaterial() {
  return (
    <meshStandardMaterial
      color="#1a1208"
      metalness={0.3}
      roughness={0.8}
      envMapIntensity={0.5}
    />
  );
}

/* The actual trophy 3D mesh */
function TrophyMesh({ isPaused }) {
  const groupRef = useRef();
  const rotationRef = useRef(0);

  useFrame((state, delta) => {
    if (!isPaused && groupRef.current) {
      rotationRef.current += delta * 0.45; // ~8 seconds per rotation
      groupRef.current.rotation.y = rotationRef.current;
    }
  });

  /* Cup profile for lathe geometry — large classical cup shape */
  const cupPoints = useMemo(() => {
    return [
      // Base of cup (wide at bottom, narrow in middle, wide at top)
      new THREE.Vector2(0.08, 0.00),   // stem bottom
      new THREE.Vector2(0.12, 0.05),
      new THREE.Vector2(0.14, 0.12),
      new THREE.Vector2(0.13, 0.20),
      new THREE.Vector2(0.11, 0.26),   // mid-stem knob start
      new THREE.Vector2(0.15, 0.30),   // knob
      new THREE.Vector2(0.11, 0.34),
      new THREE.Vector2(0.10, 0.40),
      new THREE.Vector2(0.22, 0.45),   // flare out to cup
      new THREE.Vector2(0.38, 0.55),
      new THREE.Vector2(0.48, 0.68),
      new THREE.Vector2(0.52, 0.82),
      new THREE.Vector2(0.54, 0.97),
      new THREE.Vector2(0.54, 1.10),
      new THREE.Vector2(0.52, 1.22),
      new THREE.Vector2(0.50, 1.32),   // cup opening
      new THREE.Vector2(0.52, 1.35),   // lip
      new THREE.Vector2(0.52, 1.36),   // top rim
    ];
  }, []);

  /* Lid profile */
  const lidPoints = useMemo(() => {
    return [
      new THREE.Vector2(0.01, 0.00),
      new THREE.Vector2(0.15, 0.02),
      new THREE.Vector2(0.35, 0.06),
      new THREE.Vector2(0.48, 0.10),
      new THREE.Vector2(0.52, 0.15),   // lid rim matches cup
      new THREE.Vector2(0.50, 0.15),
      new THREE.Vector2(0.42, 0.22),
      new THREE.Vector2(0.30, 0.28),
      new THREE.Vector2(0.18, 0.30),
      new THREE.Vector2(0.08, 0.30),
      new THREE.Vector2(0.03, 0.28),
      new THREE.Vector2(0.02, 0.20),
      new THREE.Vector2(0.01, 0.10),
    ];
  }, []);

  /* Base profile */
  const basePoints = useMemo(() => {
    return [
      new THREE.Vector2(0.01, 0.00),
      new THREE.Vector2(0.45, 0.00),
      new THREE.Vector2(0.50, 0.04),
      new THREE.Vector2(0.50, 0.18),
      new THREE.Vector2(0.44, 0.22),
      new THREE.Vector2(0.35, 0.24),
      new THREE.Vector2(0.12, 0.24),
      new THREE.Vector2(0.08, 0.20),
      new THREE.Vector2(0.08, 0.00),
    ];
  }, []);

  /* Handle: curved laurel arm using a custom CatmullRom tube */
  function Handle({ side }) {
    const mirror = side === 'right' ? -1 : 1;
    const curve = useMemo(() => {
      return new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.52 * mirror, 1.20, 0),
        new THREE.Vector3(0.72 * mirror, 1.25, 0.05),
        new THREE.Vector3(0.90 * mirror, 1.20, 0),
        new THREE.Vector3(1.00 * mirror, 1.05, 0),
        new THREE.Vector3(1.00 * mirror, 0.85, 0),
        new THREE.Vector3(0.90 * mirror, 0.72, 0),
        new THREE.Vector3(0.75 * mirror, 0.68, 0.05),
        new THREE.Vector3(0.60 * mirror, 0.70, 0),
        new THREE.Vector3(0.52 * mirror, 0.80, 0),
      ]);
    }, [mirror]);

    const tubeGeom = useMemo(() =>
      new THREE.TubeGeometry(curve, 40, 0.045, 8, false),
      [curve]
    );

    /* Inner decorative curl at bottom of handle */
    const curlCurve = useMemo(() => {
      return new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.52 * mirror, 0.80, 0),
        new THREE.Vector3(0.56 * mirror, 0.72, 0),
        new THREE.Vector3(0.60 * mirror, 0.65, 0),
        new THREE.Vector3(0.56 * mirror, 0.60, 0),
        new THREE.Vector3(0.52 * mirror, 0.62, 0),
      ]);
    }, [mirror]);

    const curlGeom = useMemo(() =>
      new THREE.TubeGeometry(curlCurve, 20, 0.032, 8, false),
      [curlCurve]
    );

    /* Leaf-like flat oval decorations along the handle */
    const leafPositions = useMemo(() => {
      const pts = curve.getPoints(12);
      return pts.filter((_, i) => i % 3 === 1);
    }, [curve]);

    return (
      <group>
        <mesh geometry={tubeGeom}>
          <GoldMaterial roughness={0.2} />
        </mesh>
        <mesh geometry={curlGeom}>
          <GoldMaterial roughness={0.2} />
        </mesh>
        {leafPositions.map((pos, i) => (
          <mesh key={i} position={[pos.x, pos.y, pos.z]} rotation={[0, 0, (i * Math.PI) / leafPositions.length]}>
            <sphereGeometry args={[0.06, 8, 6]} />
            <GoldMaterial roughness={0.15} color="#D4930A" />
          </mesh>
        ))}
      </group>
    );
  }

  /* Decorative band around cup mid-section */
  const bandGeom = useMemo(() =>
    new THREE.TorusGeometry(0.52, 0.04, 12, 64),
    []
  );

  /* Finial sphere on top of lid */
  /* Base ring band (gold ring around dark base) */
  const baseRingGeom = useMemo(() =>
    new THREE.TorusGeometry(0.46, 0.025, 8, 64),
    []
  );

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* ── Dark base ────────────────────────────────── */}
      <mesh position={[0, -1.45, 0]}>
        <latheGeometry args={[basePoints, 64]} />
        <DarkMaterial />
      </mesh>

      {/* Gold ring at top of base */}
      <mesh geometry={baseRingGeom} position={[0, -1.22, 0]}>
        <GoldMaterial roughness={0.18} />
      </mesh>

      {/* Gold name-plate area on base front */}
      <mesh position={[0, -1.36, 0.42]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[0.55, 0.16, 0.025]} />
        <GoldMaterial roughness={0.3} color="#F4B942" />
      </mesh>

      {/* ── Stem (lathe) ─────────────────────────────── */}
      <mesh position={[0, -1.22, 0]}>
        <latheGeometry args={[cupPoints, 64]} />
        <GoldMaterial roughness={0.22} />
      </mesh>

      {/* Decorative horizontal band near mid-cup */}
      <mesh geometry={bandGeom} position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <GoldMaterial roughness={0.15} color="#E8A820" />
      </mesh>

      {/* Second thinner accent band */}
      <mesh position={[0, 0.10, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.54, 0.022, 8, 64]} />
        <GoldMaterial roughness={0.15} color="#F7C940" />
      </mesh>

      {/* ── Lid ──────────────────────────────────────── */}
      <mesh position={[0, 0.15, 0]}>
        <latheGeometry args={[lidPoints, 64]} />
        <GoldMaterial roughness={0.18} color="#D4930A" />
      </mesh>

      {/* Lid rim ring */}
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.512, 0.03, 8, 64]} />
        <GoldMaterial roughness={0.12} color="#FFD86B" />
      </mesh>

      {/* ── Finial stem ──────────────────────────────── */}
      <mesh position={[0, 0.50, 0]}>
        <cylinderGeometry args={[0.04, 0.07, 0.30, 16]} />
        <GoldMaterial roughness={0.22} />
      </mesh>

      {/* Finial ball */}
      <mesh position={[0, 0.72, 0]}>
        <sphereGeometry args={[0.12, 32, 24]} />
        <GoldMaterial roughness={0.1} color="#FFD86B" />
      </mesh>

      {/* Small ring below finial ball */}
      <mesh position={[0, 0.64, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.09, 0.02, 8, 32]} />
        <GoldMaterial roughness={0.15} />
      </mesh>

      {/* ── Handles ──────────────────────────────────── */}
      <Handle side="left" />
      <Handle side="right" />

      {/* ── Inner cup shadow for depth ───────────────── */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.46, 0.40, 0.05, 32]} />
        <meshStandardMaterial color="#0a0704" metalness={0.1} roughness={0.9} />
      </mesh>
    </group>
  );
}

/* Three.js Canvas wrapper */
export default function Trophy3D({ isPaused, width = '100%', height = '100%' }) {
  return (
    <Canvas
      style={{ width, height }}
      camera={{ position: [0, 0.2, 3.8], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      {/* Lighting */}
      <ambientLight intensity={0.4} />

      {/* Key light — warm gold from upper-right */}
      <directionalLight
        position={[3, 4, 2]}
        intensity={2.5}
        color="#FFD060"
        castShadow
      />

      {/* Fill light — cool blue from left */}
      <directionalLight
        position={[-3, 2, 2]}
        intensity={1.2}
        color="#4080FF"
      />

      {/* Rim light — from behind */}
      <directionalLight
        position={[0, 1, -3]}
        intensity={0.8}
        color="#FFB830"
      />

      {/* Bottom bounce */}
      <pointLight position={[0, -2, 1]} intensity={0.6} color="#8B6500" />

      {/* Environment for metallic reflections */}
      <Suspense fallback={null}>
        <Environment preset="studio" />
      </Suspense>

      {/* Trophy */}
      <Suspense fallback={null}>
        <TrophyMesh isPaused={isPaused} />
      </Suspense>

      {/* Soft contact shadow beneath trophy */}
      <ContactShadows
        position={[0, -1.70, 0]}
        opacity={0.45}
        scale={3}
        blur={2.5}
        far={2}
        color="#F4B942"
      />
    </Canvas>
  );
}
