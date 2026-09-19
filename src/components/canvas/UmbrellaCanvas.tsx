"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface UmbrellaCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  currentColor: string;
  showCanvas?: boolean;
}

export default function UmbrellaCanvas({
  scrollProgressRef,
  currentColor,
  showCanvas = true,
}: UmbrellaCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canopyMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);

  // Update color dynamically when changed
  useEffect(() => {
    if (canopyMaterialRef.current) {
      canopyMaterialRef.current.color.set(currentColor);
    }
  }, [currentColor]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf3f3f3, 0.02);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    const isMobileInitial = container.clientWidth < 768;
    camera.position.set(0, isMobileInitial ? 0.3 : 0.5, isMobileInitial ? 9.6 : 7.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    // ROOT UMBRELLA GROUP
    const umbrellaGroup = new THREE.Group();
    scene.add(umbrellaGroup);

    // MATERIALS
    const canopyMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(currentColor),
      roughness: 0.28,
      metalness: 0.12,
      clearcoat: 0.7,
      clearcoatRoughness: 0.15,
      side: THREE.DoubleSide,
      flatShading: false,
    });
    canopyMaterialRef.current = canopyMaterial;

    const darkMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      metalness: 0.9,
      roughness: 0.25,
    });

    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.95,
      roughness: 0.15,
    });

    const rubberGripMaterial = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.8,
      metalness: 0.05,
    });

    const pinkAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0xed2690,
      metalness: 0.85,
      roughness: 0.2,
    });

    // 1. CANOPY (8-PANEL HYDRODYNAMIC DOME)
    const ribCount = 8;
    const canopyRadius = 2.4;
    const canopyDepth = 1.35;
    const canopyGroup = new THREE.Group();

    for (let i = 0; i < ribCount; i++) {
      const angleStart = (i * Math.PI * 2) / ribCount;
      const angleEnd = ((i + 1) * Math.PI * 2) / ribCount;

      const panelGeo = new THREE.BufferGeometry();
      const vertices: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      const rings = 18;
      for (let r = 0; r <= rings; r++) {
        const t = r / rings;
        const rad = Math.sin(t * Math.PI * 0.5) * canopyRadius;
        const y = -Math.pow(t, 1.25) * canopyDepth;
        const scallop = 1 - Math.sin(t * Math.PI) * 0.08;

        const segments = 4;
        for (let s = 0; s <= segments; s++) {
          const st = s / segments;
          const currentAngle = angleStart + (angleEnd - angleStart) * st;
          const midScallop = 1 - Math.sin(st * Math.PI) * 0.07 * t;
          const px = Math.cos(currentAngle) * rad * midScallop;
          const pz = Math.sin(currentAngle) * rad * midScallop;

          vertices.push(px, y, pz);
          uvs.push(st, t);
        }
      }

      const segments = 4;
      for (let r = 0; r < rings; r++) {
        for (let s = 0; s < segments; s++) {
          const row1 = r * (segments + 1);
          const row2 = (r + 1) * (segments + 1);

          indices.push(row1 + s, row2 + s, row1 + s + 1);
          indices.push(row1 + s + 1, row2 + s, row2 + s + 1);
        }
      }

      panelGeo.setIndex(indices);
      panelGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(vertices, 3)
      );
      panelGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      panelGeo.computeVertexNormals();

      const panelMesh = new THREE.Mesh(panelGeo, canopyMaterial);
      panelMesh.castShadow = true;
      panelMesh.receiveShadow = true;
      canopyGroup.add(panelMesh);
    }
    umbrellaGroup.add(canopyGroup);

    // 2. EXTERNAL RIBS (SKELETON HIGHLIGHTS)
    const ribsGroup = new THREE.Group();
    for (let i = 0; i < ribCount; i++) {
      const angle = (i * Math.PI * 2) / ribCount;
      const points: THREE.Vector3[] = [];
      for (let t = 0; t <= 1; t += 0.05) {
        const rad = Math.sin(t * Math.PI * 0.5) * (canopyRadius + 0.015);
        const y = -Math.pow(t, 1.25) * canopyDepth;
        points.push(
          new THREE.Vector3(
            Math.cos(angle) * rad,
            y,
            Math.sin(angle) * rad
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const ribGeo = new THREE.TubeGeometry(curve, 20, 0.014, 6, false);
      const ribMesh = new THREE.Mesh(ribGeo, darkMetalMaterial);
      ribsGroup.add(ribMesh);
    }
    umbrellaGroup.add(ribsGroup);

    // 3. TOP CAP & ACCENT FINIAL
    const topCapGeo = new THREE.CylinderGeometry(0.04, 0.07, 0.16, 16);
    const topCap = new THREE.Mesh(topCapGeo, darkMetalMaterial);
    topCap.position.y = 0.08;
    umbrellaGroup.add(topCap);

    const finialTipGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const finialTip = new THREE.Mesh(finialTipGeo, pinkAccentMaterial);
    finialTip.position.y = 0.17;
    umbrellaGroup.add(finialTip);

    // 4. CENTRAL SHAFT
    const shaftLength = 3.6;
    const shaftGeo = new THREE.CylinderGeometry(0.038, 0.038, shaftLength, 20);
    const shaft = new THREE.Mesh(shaftGeo, darkMetalMaterial);
    shaft.position.y = -shaftLength / 2 + 0.08;
    shaft.castShadow = true;
    umbrellaGroup.add(shaft);

    // 5. INTERNAL STRETCHERS & RUNNER RING
    const runnerRingGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.12, 16);
    const runnerRing = new THREE.Mesh(runnerRingGeo, chromeMaterial);
    runnerRing.position.y = -0.9;
    umbrellaGroup.add(runnerRing);

    const stretchersGroup = new THREE.Group();
    for (let i = 0; i < ribCount; i++) {
      const angle = (i * Math.PI * 2) / ribCount;
      const startPoint = new THREE.Vector3(0, -0.9, 0);
      const endPoint = new THREE.Vector3(
        Math.cos(angle) * (canopyRadius * 0.62),
        -0.65,
        Math.sin(angle) * (canopyRadius * 0.62)
      );

      const strCurve = new THREE.LineCurve3(startPoint, endPoint);
      const strGeo = new THREE.TubeGeometry(strCurve, 4, 0.01, 6, false);
      const strMesh = new THREE.Mesh(strGeo, darkMetalMaterial);
      stretchersGroup.add(strMesh);
    }
    umbrellaGroup.add(stretchersGroup);

    // 6. ERGONOMIC HANDLE & ACCENT COLLAR
    const handleGroup = new THREE.Group();
    handleGroup.position.y = -shaftLength + 0.08;

    // Handle collar with subtle pink signature ring
    const collarGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.14, 16);
    const collar = new THREE.Mesh(collarGeo, pinkAccentMaterial);
    collar.position.y = 0.07;
    handleGroup.add(collar);

    // Main grip
    const gripGeo = new THREE.CylinderGeometry(0.062, 0.058, 0.65, 24);
    const grip = new THREE.Mesh(gripGeo, rubberGripMaterial);
    grip.position.y = -0.28;
    handleGroup.add(grip);

    // Handle base cap
    const baseCapGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.08, 20);
    const baseCap = new THREE.Mesh(baseCapGeo, darkMetalMaterial);
    baseCap.position.y = -0.63;
    handleGroup.add(baseCap);

    umbrellaGroup.add(handleGroup);

    // 7. ATMOSPHERIC RAIN DROPLETS (Soft grey against light background)
    const dropletCount = 350;
    const dropletGeo = new THREE.BufferGeometry();
    const dropletPos = new Float32Array(dropletCount * 3);
    const dropletSpeeds = new Float32Array(dropletCount);

    for (let i = 0; i < dropletCount; i++) {
      dropletPos[i * 3] = (Math.random() - 0.5) * 14;
      dropletPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      dropletPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      dropletSpeeds[i] = 0.04 + Math.random() * 0.08;
    }

    dropletGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(dropletPos, 3)
    );

    const dropletMat = new THREE.PointsMaterial({
      color: 0xa1a1aa,
      size: 0.04,
      transparent: true,
      opacity: 0.45,
    });

    const dropletParticles = new THREE.Points(dropletGeo, dropletMat);
    scene.add(dropletParticles);

    // STUDIO LIGHTING SETUP FOR LIGHT THEME
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf4f4f5, 1.5);
    fillLight.position.set(-6, 4, 4);
    scene.add(fillLight);

    const subtlePinkRim = new THREE.DirectionalLight(0xed2690, 0.8);
    subtlePinkRim.position.set(0, -3, -4);
    scene.add(subtlePinkRim);

    // INITIAL ORIENTATION
    umbrellaGroup.position.set(0, 0.4, 0);
    umbrellaGroup.rotation.set(0.35, -0.4, 0.15);

    // MOUSE PARALLAX
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.4;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // ANIMATION & SCROLL RENDER LOOP
    let animationFrameId: number;
    const startTime = performance.now();

    const render = () => {
      const elapsedTime = (performance.now() - startTime) * 0.001;
      const progress = scrollProgressRef.current || 0;

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      let targetRotX = 0.35;
      let targetRotY = -0.4 + elapsedTime * 0.15;
      let targetRotZ = 0.15;
      let targetPosX = 1.1;
      let targetPosY = 0.4;
      let targetPosZ = 0;

      if (progress < 0.25) {
        const t = progress / 0.25;
        targetRotX = 0.35 + t * 0.5;
        targetRotY = -0.4 + t * 1.5;
        targetRotZ = 0.15 - t * 0.2;
        targetPosX = 1.2 - t * 0.4;
        targetPosY = 0.3 - t * 0.2;
        targetPosZ = 0;
      } else if (progress < 0.55) {
        const t = (progress - 0.25) / 0.3;
        targetRotX = 0.85 + t * 0.75;
        targetRotY = 1.1 + t * 2.2;
        targetRotZ = -0.05 + t * 0.3;
        targetPosX = 0.8 - t * 1.6;
        targetPosY = 0.1 + t * 0.2;
        targetPosZ = 0.4;
      } else if (progress < 0.8) {
        const t = (progress - 0.55) / 0.25;
        targetRotX = 1.6 - t * 1.2;
        targetRotY = 3.3 + t * 1.8;
        targetRotZ = 0.25 - t * 0.8;
        targetPosX = -0.8 + t * 1.8;
        targetPosY = 0.3 - t * 0.4;
        targetPosZ = 0.2;
      } else {
        const t = (progress - 0.8) / 0.2;
        targetRotX = 0.4 - t * 0.2;
        targetRotY = 5.1 + t * 1.2;
        targetRotZ = -0.55 + t * 0.7;
        targetPosX = 1.0 - t * 1.0;
        targetPosY = -0.1 + t * 0.3;
        targetPosZ = 0.3;
      }

      const hoverY = Math.sin(elapsedTime * 1.8) * 0.08;
      const hoverRot = Math.cos(elapsedTime * 1.2) * 0.04;

      umbrellaGroup.rotation.x +=
        (targetRotX + mouseY + hoverRot - umbrellaGroup.rotation.x) * 0.08;
      umbrellaGroup.rotation.y +=
        (targetRotY + mouseX - umbrellaGroup.rotation.y) * 0.08;
      umbrellaGroup.rotation.z +=
        (targetRotZ - umbrellaGroup.rotation.z) * 0.08;

      umbrellaGroup.position.x +=
        (targetPosX + mouseX * 0.5 - umbrellaGroup.position.x) * 0.08;
      umbrellaGroup.position.y +=
        (targetPosY + hoverY - mouseY * 0.3 - umbrellaGroup.position.y) * 0.08;
      umbrellaGroup.position.z +=
        (targetPosZ - umbrellaGroup.position.z) * 0.08;

      // Animate raindrops
      const positions = dropletGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < dropletCount; i++) {
        positions[i * 3 + 1] -= dropletSpeeds[i];
        if (positions[i * 3 + 1] < -6) {
          positions[i * 3 + 1] = 6;
          positions[i * 3] = (Math.random() - 0.5) * 14;
        }
      }
      dropletGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      const isMob = width < 768;
      camera.aspect = width / height;
      camera.position.z = isMob ? 9.6 : 7.5;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [scrollProgressRef, currentColor]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none z-10 w-full h-full transition-opacity duration-700 ${
        showCanvas ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform" }}
    />
  );
}
