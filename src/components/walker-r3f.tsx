import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import { groundWalkerToTargetFootY } from "./journey-motion";

export const WALKER_CANVAS_SIZE = 120;
export const WALKER_FOOT_Y = 105;
const WALKER_SOLE_PIXEL_Y = WALKER_FOOT_Y + 2;
const FOOT_BONE_NAMES = [
  "LeftFoot",
  "LeftToeBase",
  "LeftToe_End",
  "RightFoot",
  "RightToeBase",
  "RightToe_End",
] as const;

const MODEL_URL = "/models/walker.glb";
const WALK_URL = "/models/walk.glb";
const IDLE_URL = "/models/idle.glb";
const WALK_CYCLES = 3.5;

export interface Walker3DRefState {
  walk: number;
  stepProgress: number;
  walkDistance: number;
  targetYaw: number;
  isMoving: boolean;
  reduceMotion: boolean;
  lastScrollAt: number;
}

function stripHorizontalRootMotion(
  clip: THREE.AnimationClip,
  name: string,
): THREE.AnimationClip {
  const cloned = clip.clone();
  cloned.name = name;
  for (const track of cloned.tracks) {
    if (
      track.name.endsWith("Hips.position") &&
      track instanceof THREE.VectorKeyframeTrack
    ) {
      const values = track.values;
      for (let i = 0; i < values.length; i += 3) {
        values[i] = 0;
        values[i + 2] = 0;
      }
    }
  }
  return cloned;
}

function HumanWalkerModel({
  stateRef,
  onReady,
}: {
  stateRef: MutableRefObject<Walker3DRefState>;
  onReady: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const walkerGltf = useGLTF(MODEL_URL);
  const walkGltf = useGLTF(WALK_URL);
  const idleGltf = useGLTF(IDLE_URL);

  const clonedScene = useMemo(() => {
    const cloned = cloneSkeleton(walkerGltf.scene);
    cloned.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const targetHeight = 1.65;
    const scale = size.y > 0 ? targetHeight / size.y : 1;
    cloned.scale.setScalar(scale);
    cloned.position.set(
      -center.x * scale,
      -box.min.y * scale,
      -center.z * scale,
    );
    return cloned;
  }, [walkerGltf.scene]);

  const footBones = useMemo(
    () =>
      FOOT_BONE_NAMES.map((name) => clonedScene.getObjectByName(name)).filter(
        (node): node is THREE.Object3D => Boolean(node),
      ),
    [clonedScene],
  );

  const { mixer, idleAction, walkAction, walkDuration } = useMemo(() => {
    const animMixer = new THREE.AnimationMixer(clonedScene);
    const idleSrc = idleGltf.animations[0];
    const walkSrc = walkGltf.animations[0];

    const idleClip = idleSrc
      ? stripHorizontalRootMotion(idleSrc, "Idle")
      : null;
    const walkClip = walkSrc
      ? stripHorizontalRootMotion(walkSrc, "Walk")
      : null;

    const iAction = idleClip ? animMixer.clipAction(idleClip) : null;
    const wAction = walkClip ? animMixer.clipAction(walkClip) : null;

    return {
      mixer: animMixer,
      idleAction: iAction,
      walkAction: wAction,
      walkDuration: walkClip?.duration || 1.916,
    };
  }, [clonedScene, idleGltf.animations, walkGltf.animations]);

  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const camera = useThree((s) => s.camera);
  const canvasSize = useThree((s) => s.size);

  useEffect(() => {
    camera.lookAt(0, 0.82, 0);
  }, [camera, canvasSize.width, canvasSize.height]);

  const currentYawRef = useRef(stateRef.current.targetYaw);
  const walkWeightRef = useRef(
    stateRef.current.walk > 0.002 && stateRef.current.walk < 0.995 ? 1 : 0,
  );
  const smoothWalkTimeRef = useRef(
    stateRef.current.stepProgress * WALK_CYCLES * walkDuration,
  );

  useEffect(() => {
    if (idleAction) {
      idleAction.reset();
      idleAction.setLoop(THREE.LoopRepeat, Infinity);
      idleAction.enabled = true;
      idleAction.setEffectiveWeight(1 - walkWeightRef.current);
      idleAction.play();
    }
    if (walkAction) {
      walkAction.reset();
      walkAction.setLoop(THREE.LoopRepeat, Infinity);
      walkAction.enabled = true;
      walkAction.setEffectiveWeight(walkWeightRef.current);
      walkAction.play();
    }
    mixer.update(0);
    if (groupRef.current && camera instanceof THREE.PerspectiveCamera) {
      groundWalkerToTargetFootY(
        groupRef.current,
        camera,
        footBones,
        WALKER_CANVAS_SIZE,
        WALKER_SOLE_PIXEL_Y,
      );
    }
    onReadyRef.current();

    return () => {
      mixer.stopAllAction();
    };
  }, [mixer, idleAction, walkAction, camera, footBones]);

  useFrame((_, delta) => {
    const state = stateRef.current;
    const group = groupRef.current;
    if (!group) return;

    const clampedDelta = Math.min(delta, 0.05);

    if (state.reduceMotion) {
      currentYawRef.current = state.targetYaw;
      group.rotation.y = state.targetYaw;
      idleAction?.setEffectiveWeight(1);
      walkAction?.setEffectiveWeight(0);
      mixer.update(0);
      if (camera instanceof THREE.PerspectiveCamera) {
        groundWalkerToTargetFootY(
          group,
          camera,
          footBones,
          WALKER_CANVAS_SIZE,
          WALKER_SOLE_PIXEL_Y,
        );
      }
      return;
    }

    // Smoothly turn the 3D character toward its path/scroll direction.
    const yawDiff = state.targetYaw - currentYawRef.current;
    currentYawRef.current += yawDiff * Math.min(1, clampedDelta * 12);
    group.rotation.y = currentYawRef.current;

    const shouldWalk = state.walk > 0.002 && state.walk < 0.995;
    const targetWeight = shouldWalk ? 1 : 0;

    walkWeightRef.current +=
      (targetWeight - walkWeightRef.current) * Math.min(1, clampedDelta * 14);
    const w = walkWeightRef.current;

    if (idleAction) {
      idleAction.setEffectiveWeight(1 - w);
      idleAction.time = 0;
    }
    if (walkAction) {
      walkAction.setEffectiveWeight(w);
      // Keep stride cadence calm and readable while scrolling along the route.
      const targetWalkTime = state.stepProgress * WALK_CYCLES * walkDuration;
      smoothWalkTimeRef.current +=
        (targetWalkTime - smoothWalkTimeRef.current) *
        Math.min(1, clampedDelta * 7);
      const t = smoothWalkTimeRef.current;
      walkAction.time = ((t % walkDuration) + walkDuration) % walkDuration;
    }

    mixer.update(0);
    // Keep the planted shoe sole directly touching the blue route line at WALKER_FOOT_Y.
    if (camera instanceof THREE.PerspectiveCamera) {
      groundWalkerToTargetFootY(
        group,
        camera,
        footBones,
        WALKER_CANVAS_SIZE,
        WALKER_SOLE_PIXEL_Y,
      );
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />
    </group>
  );
}

export function WalkerR3FCanvas({
  stateRef,
}: {
  stateRef: MutableRefObject<Walker3DRefState>;
}) {
  const [clientReady, setClientReady] = useState(false);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    setClientReady(true);
    useGLTF.preload(MODEL_URL);
    useGLTF.preload(WALK_URL);
    useGLTF.preload(IDLE_URL);
  }, []);

  if (!clientReady) return null;

  return (
    <div
      className={`h-full w-full transition-opacity duration-300 ${
        modelReady ? "opacity-100" : "opacity-0"
      }`}
    >
      <Canvas
        dpr={[1, 2]}
        resize={{ offsetSize: true }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        camera={{ position: [0, 1.32, 3.35], fov: 34, near: 0.1, far: 50 }}
        onCreated={({ camera, gl }) => {
          camera.lookAt(0, 0.82, 0);
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
      >
        <ambientLight intensity={1.05} />
        <hemisphereLight args={[0xe6f9ff, 0x163244, 1.6]} />
        <directionalLight position={[2.2, 4.2, 4.0]} intensity={2.3} />
        <directionalLight
          position={[-2.2, 2.2, 2.5]}
          intensity={1.1}
          color="#e0f7ff"
        />
        <Suspense fallback={null}>
          <HumanWalkerModel
            stateRef={stateRef}
            onReady={() => setModelReady(true)}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
