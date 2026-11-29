"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const MAX_RIPPLES = 12;

interface PointerState {
  ndcX: number;
  ndcY: number;
  smoothX: number;
  smoothY: number;
  vel: number;
  active: boolean;
}

/* ── Custom GLSL Water Surface Shader ──────────────────────── */
const waterVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseVel;
  uniform vec4 uRipples[${MAX_RIPPLES}];

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vWaveHeight;
  varying float vRippleEnergy;

  float getWaveHeight(vec2 p, float t, out float rippleEnergy) {
    // Organic multi-directional ocean swells
    float w1 = sin(p.x * 0.28 + t * 0.85) * 0.30;
    float w2 = cos(p.y * 0.34 + t * 0.65) * 0.24;
    float w3 = sin((p.x * 0.45 - p.y * 0.38) + t * 1.15) * 0.12;
    float w4 = cos((p.x * 0.72 + p.y * 0.62) - t * 1.45) * 0.06;
    float h = w1 + w2 + w3 + w4;

    // Smooth cursor wake depression + surrounding crest
    float dMouse = length(p - uMouse);
    float wake = -exp(-dMouse * 0.55) * (0.28 + uMouseVel * 0.45);
    float bowWave = sin(dMouse * 2.2 - t * 4.5) * exp(-dMouse * 0.42) * min(uMouseVel, 1.2) * 0.16;
    h += wake + bowWave;

    // Expanding cursor-driven ripples
    rippleEnergy = 0.0;
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 rip = uRipples[i];
      float strength = rip.w;
      if (strength > 0.001) {
        float age = t - rip.z;
        if (age >= 0.0 && age < 4.5) {
          float dist = length(p - rip.xy);
          float radius = age * 4.2;
          float band = exp(-pow((dist - radius) * 0.85, 2.0));
          float fade = exp(-age * 0.95) * exp(-dist * 0.12);
          float wave = sin((dist - radius) * 3.4) * band * fade * strength;
          h += wave * 0.42;
          rippleEnergy += abs(wave) * 1.4;
        }
      }
    }

    return h;
  }

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec2 xz = worldPosition.xz;

    float rippleEnergy = 0.0;
    float h = getWaveHeight(xz, uTime, rippleEnergy);

    // Finite-difference normal calculation for crisp specular & fresnel
    float eps = 0.18;
    float rDummy = 0.0;
    float hx = getWaveHeight(xz + vec2(eps, 0.0), uTime, rDummy);
    float hz = getWaveHeight(xz + vec2(0.0, eps), uTime, rDummy);
    vec3 computedNormal = normalize(vec3(h - hx, eps, h - hz));

    worldPosition.y += h;
    vWorldPos = worldPosition.xyz;
    vNormal = computedNormal;
    vWaveHeight = h;
    vRippleEnergy = rippleEnergy;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const waterFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseVel;
  uniform vec3 uCamPos;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vWaveHeight;
  varying float vRippleEnergy;

  // Lightweight procedural caustic pattern
  float caustic(vec2 uv, float t) {
    vec2 p = uv * 0.45;
    float c1 = sin(p.x * 2.1 + t * 0.9 + cos(p.y * 1.9 - t * 0.7));
    float c2 = cos(p.y * 2.3 - t * 0.8 + sin(p.x * 1.7 + t * 0.6));
    return pow(clamp((c1 * c2) * 0.5 + 0.5, 0.0, 1.0), 4.0);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCamPos - vWorldPos);

    // Fragment normal micro-distortion for fluid sheen
    float micro = sin(vWorldPos.x * 2.4 + uTime * 1.8) * cos(vWorldPos.z * 2.1 - uTime * 1.5) * 0.035;
    N = normalize(N + vec3(micro, 0.0, -micro));

    // Deep navy to turquoise depth palette
    vec3 deepNavy = vec3(0.004, 0.065, 0.11);
    vec3 midTeal  = vec3(0.012, 0.24, 0.34);
    vec3 brightCyan = vec3(0.18, 0.82, 0.98);
    vec3 whiteGlint = vec3(0.88, 0.98, 1.0);

    float depthMix = clamp((vWaveHeight + 0.45) * 0.85, 0.0, 1.0);
    vec3 baseColor = mix(deepNavy, midTeal, depthMix);

    // Fresnel sky reflection
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
    baseColor = mix(baseColor, brightCyan * 0.55, fresnel * 0.72);

    // Key directional specular highlight
    vec3 L1 = normalize(vec3(0.45, 0.75, 0.35));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 96.0);

    // Secondary cyan rim light
    vec3 L2 = normalize(vec3(-0.6, 0.4, -0.5));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0), 42.0);

    baseColor += whiteGlint * spec1 * 0.85;
    baseColor += brightCyan * spec2 * 0.38;

    // Subtle underwater caustics
    float caust = caustic(vWorldPos.xz + N.xz * 1.6, uTime);
    baseColor += brightCyan * caust * 0.14;

    // Cursor-area soft turquoise glow & ripple highlight
    float dMouse = length(vWorldPos.xz - uMouse);
    float cursorGlow = exp(-dMouse * 0.42) * (0.18 + min(uMouseVel, 1.5) * 0.28);
    baseColor += brightCyan * cursorGlow;
    baseColor += whiteGlint * min(vRippleEnergy, 1.0) * 0.24;

    // Smooth atmospheric fog into #001622
    float distCam = length(uCamPos - vWorldPos);
    float fogFactor = smoothstep(11.0, 32.0, distCam);
    vec3 fogColor = vec3(0.0, 0.086, 0.133);
    vec3 finalColor = mix(baseColor, fogColor, fogFactor);

    gl_FragColor = vec4(finalColor, 0.96);
  }
`;

/* ── Cursor-Reactive GLSL Ocean Surface ────────────────────── */
function OceanSurface({
  isMobile,
  pointerRef,
}: {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<PointerState>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const segs = isMobile ? 56 : 110;

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(66, 44, segs, segs);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [segs]);

  const ripplesData = useMemo(
    () =>
      Array.from({ length: MAX_RIPPLES }, (_, idx) =>
        // Seed initial page-load water splash ripple at sculpture base
        idx === 0
          ? new THREE.Vector4(2.9, -0.5, 0.05, 1.45)
          : new THREE.Vector4(0, 0, -10, 0)
      ),
    []
  );
  const rippleIndexRef = useRef(0);
  const lastRippleTimeRef = useRef(0);
  const lastWorldPosRef = useRef(new THREE.Vector2(0, -2));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, -2) },
      uMouseVel: { value: 0 },
      uCamPos: { value: new THREE.Vector3(0, 1.3, 8.6) },
      uRipples: { value: ripplesData },
    }),
    [ripplesData]
  );

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const waterPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.8), []);
  const intersectPt = useMemo(() => new THREE.Vector3(), []);
  const ndcVec = useMemo(() => new THREE.Vector2(), []);

  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime;
    uniforms.uTime.value = t;
    uniforms.uCamPos.value.copy(camera.position);

    const p = pointerRef.current;
    // Smooth cursor inertia
    p.smoothX = THREE.MathUtils.lerp(p.smoothX, p.ndcX, 0.09);
    p.smoothY = THREE.MathUtils.lerp(p.smoothY, p.ndcY, 0.09);

    if (p.active) {
      ndcVec.set(p.smoothX, p.smoothY);
      raycaster.setFromCamera(ndcVec, camera);
      if (raycaster.ray.intersectPlane(waterPlane, intersectPt)) {
        const clampedX = THREE.MathUtils.clamp(intersectPt.x, -16, 16);
        const clampedZ = THREE.MathUtils.clamp(intersectPt.z, -18, 6);

        const dx = clampedX - lastWorldPosRef.current.x;
        const dz = clampedZ - lastWorldPosRef.current.y;
        const dist = Math.hypot(dx, dz);

        uniforms.uMouse.value.set(clampedX, clampedZ);
        p.vel = THREE.MathUtils.lerp(p.vel, Math.min(dist * 5.5, 1.8), 0.16);
        uniforms.uMouseVel.value = p.vel;

        // Spawn speed-scaled ripple with rate limiting
        if (dist > 0.14 && t - lastRippleTimeRef.current > 0.065) {
          const strength = THREE.MathUtils.clamp(0.35 + dist * 1.15, 0.35, 1.35);
          ripplesData[rippleIndexRef.current].set(clampedX, clampedZ, t, strength);
          rippleIndexRef.current = (rippleIndexRef.current + 1) % MAX_RIPPLES;
          lastRippleTimeRef.current = t;
          lastWorldPosRef.current.set(clampedX, clampedZ);
        }
      }
    } else {
      p.vel = THREE.MathUtils.lerp(p.vel, 0, 0.05);
      uniforms.uMouseVel.value = p.vel;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -2.8, -8]}>
      <shaderMaterial
        vertexShader={waterVertexShader}
        fragmentShader={waterFragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

/* ── Helper: Tapered Variable-Radius Spiral Ribbon Geometry ── */
function createTaperedSpiralGeometry(
  turns: number,
  height: number,
  baseRadius: number,
  topRadius: number,
  phaseOffset: number,
  maxThickness: number,
  segments: number,
  radialSegments: number
): THREE.BufferGeometry {
  const frames = segments;
  const ringVerts = radialSegments + 1;
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= frames; i++) {
    const t = i / frames;
    const angle = phaseOffset + t * Math.PI * 2 * turns;
    const r =
      THREE.MathUtils.lerp(baseRadius, topRadius, t) +
      Math.sin(t * Math.PI) * 0.45;
    const y = (t - 0.48) * height;
    pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }

  const curve = new THREE.CatmullRomCurve3(pts);
  const frenet = curve.computeFrenetFrames(frames, false);

  for (let i = 0; i <= frames; i++) {
    const t = i / frames;
    const p = curve.getPointAt(t);
    const N = frenet.normals[i];
    const B = frenet.binormals[i];
    const taper = Math.sin(Math.pow(t, 0.85) * Math.PI);
    const radius = Math.max(0.008, maxThickness * taper);

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sinV = Math.sin(v);
      const cosV = -Math.cos(v);

      const nx = cosV * N.x + sinV * B.x;
      const ny = cosV * N.y + sinV * B.y;
      const nz = cosV * N.z + sinV * B.z;

      positions.push(p.x + radius * nx, p.y + radius * ny, p.z + radius * nz);
      normals.push(nx, ny, nz);
      uvs.push(t, j / radialSegments);
    }
  }

  for (let i = 0; i < frames; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * ringVerts + j;
      const b = (i + 1) * ringVerts + j;
      const c = (i + 1) * ringVerts + (j + 1);
      const d = i * ringVerts + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/* ── Unique 3D Hydro-Vortex & Suspended Liquid Core ────────── */
function WaterSculpture({
  isMobile,
  pointerRef,
  scrollProgressRef,
}: {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<PointerState>;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ribbonMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const entryScaleRef = useRef(0.15);

  const segs = isMobile ? 72 : 120;
  const radSegs = isMobile ? 12 : 20;

  const ribbon1 = useMemo(
    () => createTaperedSpiralGeometry(1.35, 3.8, 1.95, 0.75, 0, 0.21, segs, radSegs),
    [segs, radSegs]
  );
  const ribbon2 = useMemo(
    () =>
      createTaperedSpiralGeometry(
        1.35,
        3.6,
        1.75,
        0.65,
        (Math.PI * 2) / 3,
        0.15,
        segs,
        radSegs
      ),
    [segs, radSegs]
  );
  const ribbon3 = useMemo(
    () =>
      createTaperedSpiralGeometry(
        1.35,
        3.4,
        1.55,
        0.55,
        (Math.PI * 4) / 3,
        0.11,
        segs,
        radSegs
      ),
    [segs, radSegs]
  );

  const droplets = useMemo(
    () => [
      { pos: [1.55, 1.45, 0.85] as [number, number, number], r: 0.16 },
      { pos: [-1.45, 0.95, 1.1] as [number, number, number], r: 0.12 },
      { pos: [0.35, 2.05, -0.95] as [number, number, number], r: 0.14 },
      { pos: [-0.95, -1.15, 1.45] as [number, number, number], r: 0.1 },
      { pos: [1.85, -0.45, -0.75] as [number, number, number], r: 0.09 },
      { pos: [-0.25, 1.75, 1.35] as [number, number, number], r: 0.08 },
    ],
    []
  );

  const basePosX = isMobile ? 0 : 2.95;
  const basePosY = isMobile ? -0.35 : 0.2;
  const targetScale = isMobile ? 0.62 : 0.95;
  const baseColor = useMemo(() => new THREE.Color("#4FD1FF"), []);
  const scrollColor = useMemo(() => new THREE.Color("#1B8FB8"), []);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    const p = pointerRef.current;
    const s = scrollProgressRef.current;

    entryScaleRef.current = THREE.MathUtils.lerp(entryScaleRef.current, targetScale, 0.05);
    groupRef.current.scale.setScalar(entryScaleRef.current * (1 + s * 0.14));

    groupRef.current.rotation.y += delta * (0.24 + s * 0.65);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      p.smoothY * 0.25 + Math.sin(t * 0.45) * 0.06 + s * 0.45,
      0.06
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -p.smoothX * 0.22 + Math.cos(t * 0.4) * 0.05 - s * 0.35,
      0.06
    );
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      basePosX + p.smoothX * 0.35 - s * 1.6,
      0.05
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      basePosY + p.smoothY * 0.22 - s * 0.9,
      0.05
    );

    if (ribbonMatRef.current) {
      ribbonMatRef.current.color.lerpColors(baseColor, scrollColor, s);
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 1.8) * 0.04;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef} position={[basePosX, basePosY, -0.5]} scale={0.15}>
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.45}>
        <mesh geometry={ribbon1}>
          <meshPhysicalMaterial
            ref={ribbonMatRef}
            color="#4FD1FF"
            emissive="#0c4a66"
            emissiveIntensity={0.35}
            roughness={0.05}
            metalness={0.08}
            transmission={0.68}
            thickness={1.4}
            clearcoat={1}
            clearcoatRoughness={0.04}
            reflectivity={1}
            ior={1.333}
          />
        </mesh>

        <mesh geometry={ribbon2}>
          <meshPhysicalMaterial
            color="#8ce6ff"
            emissive="#1B8FB8"
            emissiveIntensity={0.38}
            roughness={0.08}
            metalness={0.15}
            transmission={0.55}
            thickness={1.0}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>

        <mesh geometry={ribbon3}>
          <meshPhysicalMaterial
            color="#d9faff"
            emissive="#1B8FB8"
            emissiveIntensity={0.32}
            roughness={0.06}
            metalness={0.25}
            clearcoat={1}
          />
        </mesh>

        <mesh ref={coreRef} position={[0, 0.35, 0]}>
          <sphereGeometry args={[0.72, 40, 40]} />
          <meshPhysicalMaterial
            color="#4FD1FF"
            emissive="#0d4e6b"
            emissiveIntensity={0.45}
            roughness={0.03}
            metalness={0.05}
            transmission={0.72}
            thickness={1.5}
            clearcoat={1}
            clearcoatRoughness={0.03}
            reflectivity={1}
            ior={1.333}
          />
        </mesh>

        <mesh position={[0, 0.35, 0]} rotation={[Math.PI / 2.3, 0.25, 0]}>
          <torusGeometry args={[1.18, 0.028, 16, 90]} />
          <meshPhysicalMaterial
            color="#b3f4ff"
            emissive="#4FD1FF"
            emissiveIntensity={0.65}
            roughness={0.1}
            clearcoat={1}
          />
        </mesh>

        {droplets.map((d, idx) => (
          <mesh key={idx} position={d.pos}>
            <sphereGeometry args={[d.r, 24, 24]} />
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? "#ccf7ff" : "#4FD1FF"}
              emissive="#1B8FB8"
              emissiveIntensity={0.25}
              roughness={0.04}
              clearcoat={1}
              reflectivity={1}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

/* ── Pointer-Reactive Underwater Bubbles ───────────────────── */
function UnderwaterBubbles({
  isMobile,
  pointerRef,
}: {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<PointerState>;
}) {
  const count = isMobile ? 22 : 52;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 20,
        z: (Math.random() - 0.5) * 12 - 2,
        speed: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        size: 0.02 + Math.random() * 0.045,
      })),
    [count]
  );

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime;
    const p = pointerRef.current;

    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const swayX = Math.sin(t * 0.5 + s.phase) * 0.28 + p.smoothX * 0.45;
      const swayY = ((t * s.speed + s.phase) % 6.5) - 2.8 + p.smoothY * 0.25;
      dummy.position.set(s.x + swayX, swayY, s.z);
      dummy.scale.setScalar(s.size * (1 + Math.min(p.vel, 1) * 0.25));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshBasicMaterial color="#99f0ff" transparent opacity={0.48} />
    </instancedMesh>
  );
}

/* ── Smooth Mouse-Reactive Camera Rig ──────────────────────── */
function CameraRig({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<PointerState>;
}) {
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }) => {
    const p = pointerRef.current;
    target.set(p.smoothX * 0.65, 1.3 + p.smoothY * 0.35, 8.6);
    camera.position.lerp(target, 0.045);
    camera.lookAt(0.4, -0.25, -1.5);
  });
  return null;
}

export default function HeroScene({
  isMobile,
  scrollProgressRef,
}: {
  isMobile: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const pointerRef = useRef<PointerState>({
    ndcX: 0,
    ndcY: 0,
    smoothX: 0,
    smoothY: 0,
    vel: 0,
    active: false,
  });

  useEffect(() => {
    const updateFromClient = (clientX: number, clientY: number) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.ndcX = (clientX / w) * 2 - 1;
      pointerRef.current.ndcY = -(clientY / h) * 2 + 1;
      pointerRef.current.active = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      updateFromClient(e.clientX, e.clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updateFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 1.3, 8.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 9, 5]} intensity={2.2} color="#e6fbff" />
      <directionalLight position={[-6, 4, -4]} intensity={1.1} color="#00ccff" />
      <pointLight position={[4, 2, 3]} intensity={2.0} color="#33d6ff" />
      <pointLight position={[-3, -1, 2]} intensity={0.9} color="#007a99" />

      <WaterSculpture
        isMobile={isMobile}
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
      />
      <OceanSurface isMobile={isMobile} pointerRef={pointerRef} />
      <UnderwaterBubbles isMobile={isMobile} pointerRef={pointerRef} />
      <CameraRig pointerRef={pointerRef} />
    </Canvas>
  );
}
