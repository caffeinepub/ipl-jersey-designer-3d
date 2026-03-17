import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import type { IPLTeam } from "../types/jersey";
import { JerseyMesh } from "./JerseyMesh";

interface JerseyViewerProps {
  team: IPLTeam;
  playerName: string;
  playerNumber: string;
}

function SceneContent({ team, playerName, playerNumber }: JerseyViewerProps) {
  return (
    <>
      {/* No ambient – directional lights for physically correct rendering */}

      {/* Key: warm top-front stadium floodlight */}
      <directionalLight
        position={[3, 8, 5]}
        intensity={2.0}
        color="#ffe8c0"
        castShadow
      />

      {/* Fill: cool left side */}
      <directionalLight position={[-5, 4, 3]} intensity={0.7} color="#c0d0ff" />

      {/* Rim: behind for silhouette edge light */}
      <directionalLight position={[0, 0, -4]} intensity={0.4} color="#ffffff" />

      {/* Ground bounce */}
      <directionalLight
        position={[0, -4, 2]}
        intensity={0.25}
        color="#c0a060"
      />

      {/* Team-colored accent point light */}
      <pointLight
        position={[0, 1, 3.5]}
        intensity={1.2}
        color={team.accent}
        distance={10}
        decay={2}
      />

      <JerseyMesh
        team={team}
        playerName={playerName}
        playerNumber={playerNumber}
      />

      {/* Soft shadow blob under jersey */}
      <mesh position={[0, -2.2, -0.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.5, 1.2]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.35} />
      </mesh>

      <fog attach="fog" args={["#0a0d12", 8, 20]} />

      <OrbitControls
        autoRotate
        autoRotateSpeed={1.2}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={(3 * Math.PI) / 4}
      />

      {/* Studio environment for crisp reflections */}
      <Environment preset="studio" />
    </>
  );
}

export function JerseyViewer({
  team,
  playerName,
  playerNumber,
}: JerseyViewerProps) {
  return (
    <div
      className="w-full h-full relative rounded-xl overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, #1a2535 0%, #0a0d12 70%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,220,100,0.04) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute top-0 left-0 w-32 h-32 pointer-events-none z-10"
        style={{
          background: `radial-gradient(circle, ${team.accent}20 0%, transparent 70%)`,
          transition: "background 0.5s ease",
        }}
      />
      <div
        className="absolute top-0 right-0 w-32 h-32 pointer-events-none z-10"
        style={{
          background: `radial-gradient(circle, ${team.accent}15 0%, transparent 70%)`,
          transition: "background 0.5s ease",
        }}
      />

      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 text-xs text-white/40 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        Drag to rotate
      </div>

      <Canvas
        camera={{ position: [0, 0.3, 4.2], fov: 38 }}
        style={{ width: "100%", height: "100%" }}
        gl={{
          antialias: true,
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        shadows
      >
        <Suspense fallback={null}>
          <SceneContent
            team={team}
            playerName={playerName}
            playerNumber={playerNumber}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
