import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";

function Model({ src }) {
  const { scene } = useGLTF(src);
  const model = useMemo(() => scene.clone(true), [scene]);

  // Remove Blender's large studio floor so Bounds fits only the object. Use
  // geometry size as a fallback because exported node names can vary.
  const sceneFloor = model.getObjectByName("White Studio Floor");
  if (sceneFloor) {
    sceneFloor.removeFromParent();
  } else {
    const oversizedMeshes = [];
    model.traverse((object) => {
      if (!object.isMesh || !object.geometry) return;
      object.geometry.computeBoundingBox();
      const bounds = object.geometry.boundingBox;
      if (!bounds) return;
      const size = [
        bounds.max.x - bounds.min.x,
        bounds.max.y - bounds.min.y,
        bounds.max.z - bounds.min.z,
      ];
      if (Math.max(...size) > 20) oversizedMeshes.push(object);
    });
    oversizedMeshes.forEach((object) => object.removeFromParent());
  }

  return (
    <Bounds fit clip observe margin={1.05}>
      <Center>
        <primitive object={model} />
      </Center>
    </Bounds>
  );
}

const viewerStyle = {
  position: "relative",
  width: "100%",
  overflow: "hidden",
  borderRadius: "12px",
  background: "#fffad8",
};

const messageStyle = {
  color: "#45443e",
  font: "500 14px system-ui, sans-serif",
  whiteSpace: "nowrap",
  pointerEvents: "none",
};

const hintStyle = {
  position: "absolute",
  bottom: "12px",
  left: "50%",
  transform: "translateX(-50%)",
  padding: "7px 10px",
  background: "rgba(8, 246, 8, 0.82)",
  color: "#45443e",
  fontFamily: '"mini", sans-serif',
  fontSize: "0.75rem",
  whiteSpace: "nowrap",
  pointerEvents: "none",
};

function LoadingMessage() {
  return (
    <Html center>
      <div style={messageStyle} role="status">Loading 3D model…</div>
    </Html>
  );
}

/** Display a Blender model exported as .glb. */
export default function ModelViewer({
  src,
  height = "min(70vh, 640px)",
  className = "",
}) {
  if (!src) {
    return (
      <div className={`model-viewer ${className}`} style={{ ...viewerStyle, height }}>
        <div style={messageStyle}>
          Add a model path, for example <code>/models/object-one.glb</code>.
        </div>
      </div>
    );
  }

  return (
    <div className={`model-viewer ${className}`} style={{ ...viewerStyle, height }}>
      <Canvas
        camera={{ position: [3.5, 3, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#f4f1e8"]} />
        <Environment preset="studio" environmentIntensity={0.9} />
        <hemisphereLight args={["#fffaf2", "#70645b", 0.8]} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} />
        <directionalLight position={[-4, 2, -3]} intensity={0.6} />
        <Suspense fallback={<LoadingMessage />}>
          <Model src={src} />
        </Suspense>
        <OrbitControls
          makeDefault
          enableDamping
          enablePan
          enableZoom
          minDistance={1.2}
          maxDistance={12}
        />
      </Canvas>
      <div style={hintStyle}>Drag to rotate · Scroll or pinch to zoom</div>
    </div>
  );
}
