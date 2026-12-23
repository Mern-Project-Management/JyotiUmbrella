"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Play, RotateCcw, Sparkles } from "lucide-react";

interface GlbUmbrellaViewerProps {
  className?: string;
  initialColor?: string;
  modelUrl?: string;
  hideControls?: boolean;
  onColorChange?: (colorHex: string) => void;
}

export default function GlbUmbrellaViewer({
  className = "",
  initialColor = "#1a1a1a",
  modelUrl,
  hideControls = false,
}: GlbUmbrellaViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionRef = useRef<THREE.AnimationAction | null>(null);
  const durationRef = useRef<number>(2.4);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const canopyMeshesRef = useRef<THREE.Mesh[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [openingProgress, setOpeningProgress] = useState<number>(1.0); // 0 (closed) to 1 (fully open)
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [selectedCanopyColor, setSelectedCanopyColor] = useState<string>(initialColor);

  const CANOPY_COLORS = [
    { name: "Obsidian Noir", hex: "#18181b", label: "Classic Black" },
    { name: "Monsoon Navy", hex: "#1e293b", label: "Deep Blue" },
    { name: "Storm Magenta", hex: "#831843", label: "Jyoti Signature" },
    { name: "Forest Cypress", hex: "#14532d", label: "Alpine Olive" },
    { name: "Titanium Slate", hex: "#475569", label: "Industrial Gray" },
  ];

  // Apply canopy color to meshes
  const applyColor = useCallback((colorHex: string) => {
    setSelectedCanopyColor(colorHex);
    canopyMeshesRef.current.forEach((mesh) => {
      if (mesh.material) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.color.set(colorHex);
        mat.needsUpdate = true;
      }
    });
  }, []);

  // Update opening progress
  const applyOpening = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setOpeningProgress(clamped);
    if (actionRef.current && mixerRef.current) {
      actionRef.current.time = clamped * durationRef.current;
      mixerRef.current.update(0);
    }
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;

    // 1. Renderer Setup matching glb-preview.html
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 550;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 2. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 3. Camera
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.01, 30);
    camera.position.set(1.4, 1.1, 2.6);
    cameraRef.current = camera;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.54, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 1.0;
    controls.maxDistance = 5.5;
    controls.maxPolarAngle = Math.PI * 0.88;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controlsRef.current = controls;

    // 5. Lighting Setup from glb-preview.html
    const hemiLight = new THREE.HemisphereLight(0xd1dbe1, 0x33343a, 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6f3ed, 4.0);
    keyLight.position.set(-1, 3, 2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.1;
    keyLight.shadow.camera.far = 8;
    keyLight.shadow.camera.left = -1.2;
    keyLight.shadow.camera.right = 1.2;
    keyLight.shadow.camera.top = 1.5;
    keyLight.shadow.camera.bottom = -1.0;
    keyLight.shadow.normalBias = 0.002;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb4c5d2, 1.2);
    fillLight.position.set(3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf0f6fc, 3.8);
    rimLight.position.set(0, 2, -3);
    scene.add(rimLight);

    // 6. Floor Shadow
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.18 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    floor.receiveShadow = true;
    scene.add(floor);

    // 7. Studio Reflection Environment via PMREM
    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0x262b30);
    const cardGeom = new THREE.PlaneGeometry(2, 3);
    const cardMat1 = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const card1 = new THREE.Mesh(cardGeom, cardMat1);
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
    scene.environmentIntensity = 0.45;
    pmrem.dispose();
    studio.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });

    // 8. Load GLB Model
    const loader = new GLTFLoader();
    loader.load(
      modelUrl || "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;
        const model = gltf.scene;
        scene.add(model);

        const canopyMeshes: THREE.Mesh[] = [];
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;

            const name = (child.name || "").toLowerCase();
            const matName = (child.material?.name || "").toLowerCase();
            if (
              name.includes("canopy") ||
              name.includes("fabric") ||
              matName.includes("canopy") ||
              matName.includes("fabric") ||
              matName.includes("cloth")
            ) {
              canopyMeshes.push(child);
            }
          }
        });
        canopyMeshesRef.current = canopyMeshes;

        // Setup Animation
        const mixer = new THREE.AnimationMixer(model);
        mixerRef.current = mixer;

        const clip =
          THREE.AnimationClip.findByName(gltf.animations, "Open") ||
          gltf.animations[0];

        if (clip) {
          durationRef.current = clip.duration;
          const action = mixer.clipAction(clip);
          action.setLoop(THREE.LoopOnce, 1);
          action.clampWhenFinished = true;
          action.play();
          action.paused = true;
          action.time = clip.duration; // Start fully open
          actionRef.current = action;
          mixer.update(0);
        }

        setIsLoading(false);
      },
      undefined,
      (err) => {
        console.error("Failed to load /models/aether-umbrella.glb", err);
        setLoadError("Unable to load 3D GLB model.");
        setIsLoading(false);
      }
    );

    // 9. Resize observer for container
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // 10. Animation Render Loop (with Visibility Observer to preserve GPU)
    let animId: number;
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const render = () => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      if (controlsRef.current) {
        controlsRef.current.update();
      }
      renderer.render(scene, camera);
    };

    render();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (controlsRef.current) controlsRef.current.dispose();
      if (rendererRef.current) {
        rendererRef.current.dispose();
        if (rendererRef.current.domElement.parentNode) {
          rendererRef.current.domElement.parentNode.removeChild(
            rendererRef.current.domElement
          );
        }
      }
    };
  }, []);

  // Update auto rotate
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = isAutoRotating;
    }
  }, [isAutoRotating]);

  return (
    <div
      className={`relative w-full rounded-3xl overflow-hidden bg-gradient-to-b from-zinc-100 to-zinc-200/90 border border-zinc-300 shadow-xl ${className}`}
    >
      {/* 3D Canvas Mount Point */}
      <div
        ref={mountRef}
        className="w-full h-[450px] sm:h-[550px] md:h-[620px] cursor-grab active:cursor-grabbing relative"
      />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-zinc-100/90 backdrop-blur-md flex flex-col items-center justify-center z-20">
          <div className="w-12 h-12 rounded-full border-2 border-zinc-300 border-t-[#ed2690] animate-spin mb-3" />
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-600">
            Initializing 3D Storm Model...
          </p>
        </div>
      )}

      {/* Error Fallback */}
      {loadError && (
        <div className="absolute inset-0 bg-zinc-100 flex flex-col items-center justify-center p-6 text-center z-20">
          <p className="text-sm font-semibold text-rose-600 mb-2">{loadError}</p>
          <p className="text-xs text-zinc-500 max-w-sm">
            Please make sure <code>/models/aether-umbrella.glb</code> is in the public directory.
          </p>
        </div>
      )}

      {/* Interactive Controls Overlay */}
      <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 z-10">
        {!hideControls && (
        <div className="bg-white/95 backdrop-blur-xl border border-zinc-200/80 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col gap-4">
          {/* Top Row: Quick Open / Close & Rotation toggles */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black text-white text-[10px] font-mono tracking-wider uppercase">
                <Sparkles className="w-3 h-3 text-[#ed2690]" />
                GLB 3D Physics
              </span>
              <span className="text-xs text-zinc-500 font-medium hidden sm:inline">
                Drag to orbit · Scroll to zoom
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoRotating(!isAutoRotating)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  isAutoRotating
                    ? "bg-[#ed2690]/10 border-[#ed2690] text-[#ed2690]"
                    : "bg-zinc-100 border-zinc-200 text-zinc-600 hover:bg-zinc-200"
                }`}
                title="Toggle 360° Auto-Rotation"
              >
                <RotateCcw className={`w-3.5 h-3.5 ${isAutoRotating ? "animate-spin" : ""}`} />
                <span>360° Spin</span>
              </button>

              <button
                type="button"
                onClick={() => applyOpening(0)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  openingProgress < 0.1
                    ? "bg-zinc-900 text-white border-zinc-900"
                    : "bg-zinc-100 text-zinc-700 border-zinc-200 hover:bg-zinc-200"
                }`}
              >
                Folded
              </button>

              <button
                type="button"
                onClick={() => applyOpening(1)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  openingProgress > 0.9
                    ? "bg-zinc-900 text-white border-zinc-900"
                    : "bg-zinc-100 text-zinc-700 border-zinc-200 hover:bg-zinc-200"
                }`}
              >
                Deploys
              </button>
            </div>
          </div>

          {/* Middle Row: Continuous Opening Scrubber Slider */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-600">
              <span className="flex items-center gap-1">
                <Play className="w-3 h-3 text-[#ed2690]" />
                Canopy Deployment Scrub
              </span>
              <span className="font-mono font-bold text-zinc-900">
                {Math.round(openingProgress * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={openingProgress}
              onChange={(e) => applyOpening(parseFloat(e.target.value))}
              className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-[#ed2690]"
              aria-label="Umbrella deployment scrub"
            />
          </div>

          {/* Bottom Row: Real-Time Canopy Color Swatches */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-100">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Fabric Finish
            </span>
            <div className="flex items-center gap-2">
              {CANOPY_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => applyColor(c.hex)}
                  title={`${c.name} - ${c.label}`}
                  className={`w-6 h-6 rounded-full border-2 transition-all relative cursor-pointer ${
                    selectedCanopyColor === c.hex
                      ? "border-[#ed2690] scale-110 shadow-md"
                      : "border-white hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {selectedCanopyColor === c.hex && (
                    <span className="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
