"use client";
import { MoveHorizontal } from "lucide-react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Html, Lightformer } from "@react-three/drei";
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type PointerEvent,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

type Pointer = { x: number; y: number };

const MODEL_URL = "/models/dombra/kazakh_dombra.glb";

function DombraModel({
  pointer,
  dragRotationY,
}: {
  pointer: Pointer;
  dragRotationY: MutableRefObject<number>;
}) {
  const root = useRef<THREE.Group>(null);
  const gltf = useLoader(GLTFLoader, MODEL_URL);

  const normalizedModel = useMemo(() => {
    // Clone so React StrictMode double-mounts never mutate the cached GLTF scene.
    const object = gltf.scene.clone(true);

    object.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.visible = true;
      child.castShadow = true;
      child.receiveShadow = true;
      child.frustumCulled = false;

      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        material.side = THREE.DoubleSide;
        if ("envMapIntensity" in material && typeof material.envMapIntensity === "number") {
          material.envMapIntensity = 1.2;
        }
        material.needsUpdate = true;
      });
    });

    // Center the inner model first inside a wrapper, THEN scale and rotate the wrapper.
    // Scaling the wrapper (not the shifted mesh directly) keeps the model strictly at (0, 0, 0).
    const wrapper = new THREE.Group();
    wrapper.add(object);
    wrapper.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(wrapper);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());

    object.position.sub(center);

    const longestSide = Math.max(size.x, size.y, size.z) || 1;
    const targetHeight = 4.1;
    wrapper.scale.setScalar(targetHeight / longestSide);

    // In kazakh_dombra.glb, +Y is up (pegs at top) and the front soundboard/strings face -X.
    // Rotating +90 deg around Y faces the soundboard directly toward the camera (+Z).
    wrapper.rotation.y = Math.PI / 2;
    wrapper.updateMatrixWorld(true);

    return wrapper;
  }, [gltf]);

  useFrame((state, delta) => {
    if (!root.current) return;
    const time = state.clock.elapsedTime;
    const targetX = 0.03 + pointer.y * 0.1 + Math.sin(time * 0.45) * 0.015;
    const targetY = -0.22 + dragRotationY.current + pointer.x * 0.28 + Math.sin(time * 0.35) * 0.05;
    const targetZ = -0.05 - pointer.x * 0.035;

    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, targetX, 4.5, delta);
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, targetY, 4.5, delta);
    root.current.rotation.z = THREE.MathUtils.damp(root.current.rotation.z, targetZ, 4.5, delta);
  });

  return (
    <>
      <ambientLight intensity={1.15} color="#fff4e4" />
      <hemisphereLight args={["#ffecd2", "#261b12", 0.9]} />
      <directionalLight position={[3.5, 4.5, 6]} intensity={2.4} color="#ffe4bf" />
      <directionalLight position={[-4.5, 2, 3.5]} intensity={1.35} color="#e5b983" />
      <pointLight position={[2.5, -2.5, -3.5]} intensity={1.8} color="#d4a063" />

      {/* Local procedural studio reflections: zero external CDN fetches */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#fff1dc"
          position={[0, 4, 5]}
          scale={[8, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#d8a86e"
          position={[-5, 1, 2]}
          scale={[4, 7, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          color="#f7d8aa"
          position={[4, -1, 3]}
          scale={5}
          target={[0, 0, 0]}
        />
      </Environment>

      <Float speed={0.85} rotationIntensity={0} floatIntensity={0.08}>
        <group ref={root} position={[0, 0, 0]} rotation={[0.03, -0.22, -0.05]}>
          <primitive object={normalizedModel} />
        </group>
      </Float>

      <ContactShadows
        position={[0, -2.18, 0]}
        opacity={0.34}
        scale={4.2}
        blur={2.4}
        far={4}
        resolution={256}
        frames={1}
      />
    </>
  );
}

class ModelErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error) {
    console.error("Could not load the 3D dombra model:", error);
  }
  render() {
    if (this.state.failed) {
      return (
        <Html center>
          <div className="dombra-error">3D-МОДЕЛЬ НЕ ЗАГРУЗИЛАСЬ</div>
        </Html>
      );
    }
    return this.props.children;
  }
}

function SceneLoader() {
  return (
    <Html center>
      <div className="dombra-loading">LOADING DOMBYRA…</div>
    </Html>
  );
}

export default function RealDombra() {
  const [pointer, setPointer] = useState<Pointer>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRotationY = useRef(0);
  const lastX = useRef(0);

  useEffect(() => {
    const onWindowPointerUp = () => setDragging(false);
    window.addEventListener("pointerup", onWindowPointerUp);
    return () => window.removeEventListener("pointerup", onWindowPointerUp);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    lastX.current = event.clientX;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setPointer({
        x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
      });
    }
    if (dragging) {
      const dx = event.clientX - lastX.current;
      lastX.current = event.clientX;
      dragRotationY.current += dx * 0.012;
    }
  };

  const onPointerLeave = () => {
    setDragging(false);
    setPointer({ x: 0, y: 0 });
  };

  return (
    <div
      className="dombra-stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onPointerLeave={onPointerLeave}
    >
      <div className="stage-glow" />
      <Canvas
        style={{ position: "relative", zIndex: 2, width: "100%", height: "100%" }}
        camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "default" }}
      >
        <ModelErrorBoundary>
          <Suspense fallback={<SceneLoader />}>
            <DombraModel pointer={pointer} dragRotationY={dragRotationY} />
          </Suspense>
        </ModelErrorBoundary>
      </Canvas>
      <div className="drag-hint" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        DRAG TO ROTATE <MoveHorizontal size={13} />
      </div>
    </div>
  );
} 
