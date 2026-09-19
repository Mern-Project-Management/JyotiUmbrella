"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface CategoryUmbrellaViewerProps {
  /** Slow Y-rotation offset so each card umbrella faces a different angle */
  rotationOffset?: number;
  accentColor?: string;
}

export default function CategoryUmbrellaViewer({
  rotationOffset = 0,
  accentColor = "#ffffff",
}: CategoryUmbrellaViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;
    let animId: number;

    // ── Renderer (transparent BG) ──────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const w = container.clientWidth || 300;
    const h = container.clientHeight || 220;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // ── Scene & Camera ─────────────────────────────────────────────
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.01, 30);
    camera.position.set(0, 0.55, 2.2);
    camera.lookAt(0, 0.1, 0);

    // ── Lighting (studio quality) ──────────────────────────────────
    scene.add(new THREE.HemisphereLight(0xd1dbe1, 0x33343a, 1.2));

    const key = new THREE.DirectionalLight(0xf6f3ed, 4.2);
    key.position.set(-1.2, 3.2, 2.2);
    key.castShadow = true;
    key.shadow.mapSize.set(512, 512);
    key.shadow.camera.near = 0.1;
    key.shadow.camera.far = 8;
    key.shadow.normalBias = 0.002;
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xb4c5d2, 1.3);
    fill.position.set(3, 1, 2);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xf0f6fc, 3.5);
    rim.position.set(0, 2.2, -2.8);
    scene.add(rim);

    // ── Studio PMREM environment ───────────────────────────────────
    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0x1a1c20);
    const card1 = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 3),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    card1.position.set(-2, 1, 2);
    card1.lookAt(0, 0.5, 0);
    studio.add(card1);
    const card2 = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 3),
      new THREE.MeshBasicMaterial({ color: 0xcccccc, side: THREE.DoubleSide })
    );
    card2.position.set(2, 2, 0);
    card2.lookAt(0, 0.5, 0);
    studio.add(card2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(studio, 0.02);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.5;
    pmrem.dispose();

    // ── Load GLB ──────────────────────────────────────────────────
    const pivot = new THREE.Group();
    scene.add(pivot);

    const loader = new GLTFLoader();
    loader.load(
      "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;
        const model = gltf.scene;
        model.position.set(0, -0.54, 0);

        // Safe morph init on all meshes
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            child.frustumCulled = false;
            child.updateMorphTargets();
          }
        });

        // Play open animation to fully open
        if (gltf.animations?.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          const clip =
            THREE.AnimationClip.findByName(gltf.animations, "Open") ||
            gltf.animations[0];
          if (clip) {
            const action = mixer.clipAction(clip);
            action.setLoop(THREE.LoopOnce, 1);
            action.clampWhenFinished = true;
            action.play();
            action.time = clip.duration;
            mixer.update(0);
          }
        }

        pivot.add(model);
        pivot.rotation.y = rotationOffset;
      },
      undefined,
      (err) => console.error("CategoryUmbrellaViewer: GLB load error", err)
    );

    // ── Resize ────────────────────────────────────────────────────
    const resizeObserver = new ResizeObserver(() => {
      if (!container || isDisposed) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObserver.observe(container);

    // ── Render loop (slow auto-spin) ──────────────────────────────
    const render = () => {
      if (isDisposed) return;
      animId = requestAnimationFrame(render);
      pivot.rotation.y += 0.004;
      try {
        renderer.render(scene, camera);
      } catch {
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh && o.morphTargetInfluences === undefined) {
            o.updateMorphTargets();
          }
        });
      }
    };
    render();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      renderer.dispose();
      env.texture.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [rotationOffset]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
