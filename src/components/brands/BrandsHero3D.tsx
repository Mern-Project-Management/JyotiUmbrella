"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface BrandsHero3DProps {
  onReady?: () => void;
}

export default function BrandsHero3D({ onReady }: BrandsHero3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      onReady?.();
      return;
    }

    let isDisposed = false;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.14);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    camera.position.set(0, 1.05, 3.35);
    camera.lookAt(0, 0.55, 0);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambient);

    const mainSpot = new THREE.SpotLight(0xffffff, 18, 12, Math.PI / 5, 0.65, 1.2);
    mainSpot.position.set(0, 3.8, 1.8);
    mainSpot.castShadow = true;
    mainSpot.shadow.mapSize.set(1024, 1024);
    scene.add(mainSpot);

    const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.8);
    rimLight.position.set(-2.5, 2.2, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xf4f4f5, 0.9);
    fillLight.position.set(2.5, 1.5, 2.0);
    scene.add(fillLight);

    // Studio Floor with subtle shadow
    const floorGeo = new THREE.CircleGeometry(6, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.35,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.15;
    floor.receiveShadow = true;
    scene.add(floor);

    const loader = new GLTFLoader();
    const mixers: THREE.AnimationMixer[] = [];
    const actions: { action: THREE.AnimationAction; duration: number }[] = [];
    const groups: THREE.Group[] = [];

    const setupUmbrella = (
      gltfScene: THREE.Group,
      animations: THREE.AnimationClip[],
      colorHex: string,
      position: [number, number, number],
      scale: number
    ) => {
      const wrapper = new THREE.Group();
      wrapper.position.set(...position);
      wrapper.scale.setScalar(scale);

      gltfScene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          if (
            mesh.name.toLowerCase().includes("canopy") ||
            mesh.name.toLowerCase().includes("fabric") ||
            mesh.name.toLowerCase().includes("cloth")
          ) {
            const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
            mat.color.set(colorHex);
            mat.roughness = 0.45;
            mesh.material = mat;
          }
        }
      });

      wrapper.add(gltfScene);
      scene.add(wrapper);
      groups.push(wrapper);

      if (animations.length > 0) {
        const mixer = new THREE.AnimationMixer(gltfScene);
        const clip = animations[0];
        const action = mixer.clipAction(clip);
        action.play();
        action.paused = true;
        action.time = prefersReducedMotion ? clip.duration : 0;
        mixer.update(0);
        mixers.push(mixer);
        actions.push({ action, duration: clip.duration || 2.4 });
      }
    };

    // Load primary hero GLB and clone for the 3-brand composition
    loader.load(
      "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;

        // 1. Center Hero (E·Series — Obsidian Charcoal)
        setupUmbrella(
          gltf.scene,
          gltf.animations,
          "#18181b",
          [0, 0, 0.25],
          1.0
        );

        // 2. Left Depth (Kidrella — Vibrant Magenta/Rose)
        const leftClone = gltf.scene.clone(true);
        setupUmbrella(
          leftClone,
          gltf.animations,
          "#db2777",
          [-1.35, 0.08, -0.85],
          0.86
        );

        // 3. Right Depth (Vevey — Warm Champagne Slate)
        const rightClone = gltf.scene.clone(true);
        setupUmbrella(
          rightClone,
          gltf.animations,
          "#52525b",
          [1.35, 0.08, -0.85],
          0.86
        );

        if (!prefersReducedMotion && groups.length === 3) {
          groups[1].position.y = -2.2;
          groups[2].position.y = -2.2;
        }

        onReady?.();
      },
      undefined,
      () => {
        if (!isDisposed) {
          setWebglError(true);
          onReady?.();
        }
      }
    );

    const startTime = performance.now();
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || isDisposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const animate = () => {
      if (isDisposed) return;
      rafId = requestAnimationFrame(animate);

      const elapsed = (performance.now() - startTime) / 1000;

      if (!prefersReducedMotion && actions.length > 0) {
        // 0-2.2s: Open center umbrella
        const openProgress = Math.min(1, Math.max(0, (elapsed - 0.3) / 1.9));
        const easedOpen = 1 - Math.pow(1 - openProgress, 3);

        actions.forEach(({ action, duration }, idx) => {
          if (idx === 0) {
            action.time = easedOpen * duration;
          } else {
            const sideOpen = Math.min(1, Math.max(0, (elapsed - 1.5) / 1.6));
            action.time = sideOpen * duration;
          }
          mixers[idx]?.update(0);
        });

        // Introduce side umbrellas at different depths
        if (groups[1] && groups[2]) {
          const sideIn = Math.min(1, Math.max(0, (elapsed - 1.3) / 1.4));
          const easedSide = 1 - Math.pow(1 - sideIn, 3);
          const targetY = 0.08 * easedSide + -2.2 * (1 - easedSide);
          groups[1].position.y = targetY;
          groups[2].position.y = targetY;
        }
      }

      // Gentle continuous rotation + subtle pointer parallax
      groups.forEach((g, idx) => {
        const dir = idx === 1 ? -1 : 1;
        g.rotation.y =
          (prefersReducedMotion ? 0.3 : elapsed * 0.18 * dir) + pointerX * 0.15;
      });

      camera.position.x += (pointerX * 0.18 - camera.position.x) * 0.04;
      camera.position.y += (1.05 - pointerY * 0.08 - camera.position.y) * 0.04;
      camera.lookAt(0, 0.55, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  if (webglError) {
    return (
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center">
        <div className="w-72 h-72 rounded-full bg-white/5 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
