import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { IPLTeam } from "../types/jersey";

interface JerseyMeshProps {
  team: IPLTeam;
  playerName: string;
  playerNumber: string;
}

// Jersey silhouette alpha map - white shape on black
function createJerseyAlphaMap(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, 512, 512);

  const sx = 256;
  const sy = 260;
  const sw = 180;
  const sh = 240;

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(sx - sw, sy + sh);
  ctx.lineTo(sx + sw, sy + sh);
  ctx.lineTo(sx + sw - 10, sy - 60);
  ctx.quadraticCurveTo(sx + sw + 20, sy - 80, sx + sw + 60, sy - 100);
  ctx.quadraticCurveTo(sx + sw + 80, sy - 170, sx + 60, sy - 200);
  ctx.quadraticCurveTo(sx + 30, sy - 220, sx + 16, sy - 230);
  ctx.quadraticCurveTo(sx, sy - 210, sx - 16, sy - 230);
  ctx.quadraticCurveTo(sx - 30, sy - 220, sx - 60, sy - 200);
  ctx.quadraticCurveTo(sx - 80, sy - 170, sx - sw - 80, sy - 100);
  ctx.quadraticCurveTo(sx - sw - 20, sy - 80, sx - sw + 10, sy - 60);
  ctx.closePath();
  ctx.fill();

  return canvas;
}

function createJerseyTexture(
  team: IPLTeam,
  playerName: string,
  playerNumber: string,
): HTMLCanvasElement {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = team.primary;
  ctx.fillRect(0, 0, size, size);

  const leftPanel = ctx.createLinearGradient(0, 0, size * 0.28, 0);
  leftPanel.addColorStop(0, "rgba(0,0,0,0.28)");
  leftPanel.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = leftPanel;
  ctx.fillRect(0, 0, size * 0.28, size);

  const rightPanel = ctx.createLinearGradient(size * 0.72, 0, size, 0);
  rightPanel.addColorStop(0, "rgba(0,0,0,0)");
  rightPanel.addColorStop(1, "rgba(0,0,0,0.28)");
  ctx.fillStyle = rightPanel;
  ctx.fillRect(size * 0.72, 0, size * 0.28, size);

  ctx.strokeStyle = "rgba(0,0,0,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < size; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }

  const chestGrad = ctx.createRadialGradient(
    size / 2,
    size * 0.28,
    0,
    size / 2,
    size * 0.28,
    size * 0.4,
  );
  chestGrad.addColorStop(0, "rgba(255,255,255,0.13)");
  chestGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = chestGrad;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = team.accent;
  ctx.fillRect(0, size * 0.65, size, size * 0.1);

  const stripeGrad = ctx.createLinearGradient(0, size * 0.65, 0, size * 0.75);
  stripeGrad.addColorStop(0, "rgba(255,255,255,0.12)");
  stripeGrad.addColorStop(0.5, "rgba(255,255,255,0.06)");
  stripeGrad.addColorStop(1, "rgba(0,0,0,0.1)");
  ctx.fillStyle = stripeGrad;
  ctx.fillRect(0, size * 0.65, size, size * 0.1);

  ctx.save();
  ctx.font = `bold 200px 'Arial Black', Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = `${team.accent}25`;
  ctx.fillText(team.abbr, size / 2, size * 0.35);
  ctx.restore();

  if (playerName) {
    ctx.save();
    ctx.font = `bold 68px 'Arial Black', Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = team.accent;
    ctx.lineWidth = 3;
    ctx.strokeText(playerName.toUpperCase(), size / 2, size * 0.54);
    ctx.fillStyle = team.text;
    ctx.fillText(playerName.toUpperCase(), size / 2, size * 0.54);
    ctx.restore();
  }

  if (playerNumber) {
    ctx.save();
    ctx.font = `bold 190px 'Arial Black', Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = team.accent;
    ctx.lineWidth = 6;
    ctx.strokeText(playerNumber, size / 2, size * 0.76);
    ctx.fillStyle = team.text;
    ctx.fillText(playerNumber, size / 2, size * 0.76);
    ctx.restore();
  }

  return canvas;
}

function createEmissiveTexture(
  playerName: string,
  playerNumber: string,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, 512, 512);

  if (playerName) {
    ctx.save();
    ctx.fillStyle = "white";
    ctx.font = "Bold 56px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(playerName.toUpperCase(), 256, 150);
    ctx.restore();
  }

  if (playerNumber) {
    ctx.save();
    ctx.fillStyle = "white";
    ctx.font = "Bold 170px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(playerNumber, 256, 320);
    ctx.restore();
  }

  return canvas;
}

// 512x512 fine knit fabric normal map
function createFabricNormalMap(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "rgb(128, 128, 255)";
  ctx.fillRect(0, 0, 512, 512);

  const cellSize = 6;
  for (let y = 0; y < 512; y += cellSize) {
    for (let x = 0; x < 512; x += cellSize) {
      const cx = x + cellSize / 2;
      const cy = y + cellSize / 2;

      ctx.fillStyle = "rgba(170, 170, 255, 0.8)";
      ctx.fillRect(x, y, cellSize, 1);

      ctx.fillStyle = "rgba(80, 80, 220, 0.6)";
      ctx.fillRect(x, y, 1, cellSize);

      ctx.fillStyle = "rgba(200, 200, 255, 0.9)";
      ctx.beginPath();
      ctx.arc(cx, cy, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return canvas;
}

function createRoughnessMap(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  // Base: medium roughness
  ctx.fillStyle = "#aaaaaa";
  ctx.fillRect(0, 0, 512, 512);
  // Center chest: slightly smoother
  const grad = ctx.createRadialGradient(256, 180, 0, 256, 180, 220);
  grad.addColorStop(0, "rgba(60,60,60,0.5)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  // Stripe area (logos): shinier = darker roughness
  ctx.fillStyle = "rgba(30,30,30,0.7)";
  ctx.fillRect(0, 330, 512, 52);
  return canvas;
}

function createDisplacementMap(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);
  const imageData = ctx.getImageData(0, 0, 256, 256);
  for (let i = 0; i < imageData.data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 30;
    const val = Math.min(255, Math.max(0, 128 + noise));
    imageData.data[i] = val;
    imageData.data[i + 1] = val;
    imageData.data[i + 2] = val;
    imageData.data[i + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

function applyGTGoldEffect(mat: THREE.MeshStandardMaterial) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.envMapIntensity = { value: 1.5 };
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <output_fragment>",
      `
      #include <output_fragment>
      float goldMask = step(0.55, gl_FragColor.r) * step(0.4, gl_FragColor.g) * (1.0 - step(0.4, gl_FragColor.b));
      gl_FragColor.rgb += vec3(0.25, 0.15, 0.0) * goldMask * 0.8;
      `,
    );
  };
  mat.needsUpdate = true;
}

export function JerseyMesh({
  team,
  playerName,
  playerNumber,
}: JerseyMeshProps) {
  const textureRef = useRef<THREE.CanvasTexture | null>(null);
  const emissiveTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const leftSleeveRef = useRef<THREE.Mesh>(null);
  const rightSleeveRef = useRef<THREE.Mesh>(null);
  const collarRef = useRef<THREE.Mesh>(null);

  const fabricNormalMap = useMemo(() => {
    const canvas = createFabricNormalMap();
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(12, 12);
    tex.anisotropy = 16;
    return tex;
  }, []);

  const roughnessMap = useMemo(() => {
    const canvas = createRoughnessMap();
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 16;
    return tex;
  }, []);

  const displacementMap = useMemo(() => {
    const canvas = createDisplacementMap();
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 16;
    return tex;
  }, []);

  const alphaMap = useMemo(() => {
    const canvas = createJerseyAlphaMap();
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  // Inflated / volumetric PlaneGeometry body — 128x128 subdivisions for displacement
  const bodyGeometry = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(2.2, 3.2, 128, 128);
    const positions = geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const distFromCenter = Math.sqrt(x * x + y * 0.5 * (y * 0.5));
      const bulge = 0.38 * Math.exp((-distFromCenter * distFromCenter) / 1.2);
      positions.setZ(i, bulge);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  const leftSleeveGeometry = useMemo(
    () => new THREE.CylinderGeometry(0.18, 0.22, 0.75, 16),
    [],
  );
  const rightSleeveGeometry = useMemo(
    () => new THREE.CylinderGeometry(0.18, 0.22, 0.75, 16),
    [],
  );

  const collarGeometry = useMemo(
    () => new THREE.TorusGeometry(0.26, 0.055, 12, 32, Math.PI),
    [],
  );

  const isGT = team.id === "gt" || team.abbr === "GT";
  const metalness = isGT ? 0.45 : 0.05;

  const bodyMaterial = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      metalness,
      normalMap: fabricNormalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap,
      displacementMap,
      displacementScale: 0.08,
      displacementBias: 0.02,
      envMapIntensity: 1.5,
      alphaMap,
      alphaTest: 0.5,
      transparent: true,
      side: THREE.DoubleSide,
    });
    if (isGT) {
      applyGTGoldEffect(mat);
    }
    return mat;
  }, [
    metalness,
    fabricNormalMap,
    roughnessMap,
    displacementMap,
    alphaMap,
    isGT,
  ]);

  const sleeveMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        metalness,
        normalMap: fabricNormalMap,
        normalScale: new THREE.Vector2(0.5, 0.5),
        roughnessMap,
        envMapIntensity: 1.5,
        side: THREE.DoubleSide,
      }),
    [metalness, fabricNormalMap, roughnessMap],
  );

  const collarMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        metalness,
        normalMap: fabricNormalMap,
        normalScale: new THREE.Vector2(0.5, 0.5),
        roughnessMap,
        envMapIntensity: 1.5,
        side: THREE.DoubleSide,
      }),
    [metalness, fabricNormalMap, roughnessMap],
  );

  useEffect(() => {
    const canvas = createJerseyTexture(team, playerName, playerNumber);
    if (!textureRef.current) {
      textureRef.current = new THREE.CanvasTexture(canvas);
    } else {
      textureRef.current.image = canvas;
    }
    textureRef.current.needsUpdate = true;
    textureRef.current.colorSpace = THREE.SRGBColorSpace;
    textureRef.current.anisotropy = 16;

    const emissiveCanvas = createEmissiveTexture(playerName, playerNumber);
    if (!emissiveTextureRef.current) {
      emissiveTextureRef.current = new THREE.CanvasTexture(emissiveCanvas);
    } else {
      emissiveTextureRef.current.image = emissiveCanvas;
    }
    emissiveTextureRef.current.needsUpdate = true;
    emissiveTextureRef.current.colorSpace = THREE.SRGBColorSpace;

    const allMeshes = [
      bodyRef.current,
      leftSleeveRef.current,
      rightSleeveRef.current,
      collarRef.current,
    ];
    for (const mesh of allMeshes) {
      if (mesh) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.map = textureRef.current;
        mat.roughnessMap = roughnessMap;
        mat.needsUpdate = true;
      }
    }

    if (bodyRef.current) {
      const mat = bodyRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveMap = emissiveTextureRef.current;
      mat.emissive = new THREE.Color(0xffffff);
      mat.emissiveIntensity = 0.2;
      mat.needsUpdate = true;
    }
  }, [team, playerName, playerNumber, roughnessMap]);

  return (
    <group position={[0, -0.1, 0]}>
      {/* Inflated body plane */}
      <mesh
        ref={bodyRef}
        geometry={bodyGeometry}
        material={bodyMaterial}
        position={[0, 0, 0]}
      />

      {/* Left cylindrical sleeve */}
      <mesh
        ref={leftSleeveRef}
        geometry={leftSleeveGeometry}
        material={sleeveMaterial}
        position={[-1.18, 0.72, 0.08]}
        rotation={[0, 0, Math.PI * 0.38]}
      />

      {/* Right cylindrical sleeve */}
      <mesh
        ref={rightSleeveRef}
        geometry={rightSleeveGeometry}
        material={sleeveMaterial}
        position={[1.18, 0.72, 0.08]}
        rotation={[0, 0, -Math.PI * 0.38]}
      />

      {/* Half-torus V-neck collar */}
      <mesh
        ref={collarRef}
        geometry={collarGeometry}
        material={collarMaterial}
        position={[0, 1.42, 0.25]}
        rotation={[0, 0, Math.PI]}
      />
    </group>
  );
}
