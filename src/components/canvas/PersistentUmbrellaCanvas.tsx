"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneModel } from "three/examples/jsm/utils/SkeletonUtils.js";

export default function PersistentUmbrellaCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  // Target and current interpolated transform state for the master/center umbrella
  const targetTransformRef = useRef({
    x: 0,
    y: 0,
    z: 0,
    rx: 0.15,
    ry: 0,
    rz: 0,
    scale: 1.0,
    opacity: 0,
    catSplit: 0, // 0 = single umbrella, 1 = divided into 3 umbrellas docked in categories
  });

  const currentTransformRef = useRef({
    x: 0,
    y: 0,
    z: 0,
    rx: 0.15,
    ry: 0,
    rz: 0,
    scale: 1.0,
    opacity: 0,
    catSplit: 0,
  });

  // Target positions for the 3 category umbrellas
  const catDocksRef = useRef({
    dock0: { x: -0.58, y: 0 },
    dock1: { x: 0, y: 0 },
    dock2: { x: 0.58, y: 0 },
  });

  const mouseOffsetRef = useRef({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  // Animation scrub refs for opening/closing the umbrella during scroll
  const centerMixerRef = useRef<THREE.AnimationMixer | null>(null);
  const centerActionRef = useRef<THREE.AnimationAction | null>(null);
  const clipDurationRef = useRef<number>(2.4);
  const targetOpenRef = useRef<number>(0.0); // 0 = closed, 1 = open
  const currentOpenRef = useRef<number>(0.0);
  const centerCanopyBindingsRef = useRef<{
    mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
    origColor: THREE.Color;
    targetColor: THREE.Color;
    origSheen?: THREE.Color;
    targetSheen?: THREE.Color;
  }[]>([]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;

    // 1. WebGLRenderer Setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Scene & Groups for 3-umbrella split
    const scene = new THREE.Scene();
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const groupCenter = new THREE.Group();
    const groupLeft = new THREE.Group();
    const groupRight = new THREE.Group();

    masterGroup.add(groupCenter);
    masterGroup.add(groupLeft);
    masterGroup.add(groupRight);

    groupLeft.scale.set(0, 0, 0);
    groupRight.scale.set(0, 0, 0);

    // 3. Camera Setup: looking towards center
    const camera = new THREE.PerspectiveCamera(
      35,
      window.innerWidth / window.innerHeight,
      0.01,
      30
    );
    camera.position.set(0, 0, 2.75);
    camera.lookAt(0, 0, 0);

    // 4. Studio Lighting Setup
    const hemiLight = new THREE.HemisphereLight(0xd1dbe1, 0x33343a, 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6f3ed, 4.2);
    keyLight.position.set(-1.2, 3.2, 2.2);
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

    const fillLight = new THREE.DirectionalLight(0xb4c5d2, 1.3);
    fillLight.position.set(3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf0f6fc, 3.8);
    rimLight.position.set(0, 2.2, -2.8);
    scene.add(rimLight);

    // 4b. Category dock accent lights (matching card shadow color under-glow)
    const dockLightLeft = new THREE.PointLight(0xd4a96a, 0, 3.5, 2.0);
    const dockLightCenter = new THREE.PointLight(0x6a9fd4, 0, 3.5, 2.0);
    const dockLightRight = new THREE.PointLight(0x6ad4a0, 0, 3.5, 2.0);
    scene.add(dockLightLeft);
    scene.add(dockLightCenter);
    scene.add(dockLightRight);

    // 5. Studio Reflection Cards
    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0x262b30);
    const cardGeom = new THREE.PlaneGeometry(2, 3);
    const card1 = new THREE.Mesh(
      cardGeom,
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
    scene.environmentIntensity = 0.45;
    pmrem.dispose();
    studio.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });

    // 6. Load aether-umbrella.glb and initialize 3 umbrella instances
    const loader = new GLTFLoader();
    loader.load(
      "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;
        const model = gltf.scene;

        // Center umbrella geometry
        model.position.set(0, -0.54, 0);

        // Configure shadows on all meshes
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            child.frustumCulled = false;
          }
        });

        // Category umbrella color palettes (matching each card's shadow / accent glow):
        // Series 01 (Left / Classic): Amber Gold
        const AMBER_PRIMARY = new THREE.Color("#d4a059");
        const AMBER_ALT = new THREE.Color("#b8833d");
        const AMBER_EDGE = new THREE.Color("#e5b674");

        // Series 02 (Center / Automatic): Ocean Cobalt Blue
        const BLUE_PRIMARY = new THREE.Color("#438edb");
        const BLUE_ALT = new THREE.Color("#3072b2");
        const BLUE_EDGE = new THREE.Color("#6bb2f5");

        // Series 03 (Right / Golf and Luxury): Emerald Jade Green
        const GREEN_PRIMARY = new THREE.Color("#40b87c");
        const GREEN_ALT = new THREE.Color("#2d925e");
        const GREEN_EDGE = new THREE.Color("#64e2b6");

        const cloneMeshMaterials = (mesh: THREE.Mesh) => {
          if (Array.isArray(mesh.material)) {
            mesh.material = mesh.material.map((m) => m.clone());
          } else if (mesh.material) {
            mesh.material = mesh.material.clone();
          }
        };

        // 1. Center umbrella materials setup:
        // Clone materials so center doesn't share instances with clones.
        // Record canopy materials to smoothly lerp between default obsidian black
        // and Series 02 blue shadow color strictly when in Product Categories!
        centerCanopyBindingsRef.current = [];
        model.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            cloneMeshMaterials(child);
            const mats = (Array.isArray(child.material) ? child.material : [child.material]) as (
              | THREE.MeshStandardMaterial
              | THREE.MeshPhysicalMaterial
            )[];
            mats.forEach((m) => {
              if (m.name === "canopy") {
                centerCanopyBindingsRef.current.push({
                  mat: m,
                  origColor: m.color.clone(),
                  targetColor: BLUE_PRIMARY.clone(),
                  origSheen: (m as THREE.MeshPhysicalMaterial).sheenColor?.clone(),
                  targetSheen: new THREE.Color("#a8d4ff"),
                });
              } else if (m.name === "alternate") {
                centerCanopyBindingsRef.current.push({
                  mat: m,
                  origColor: m.color.clone(),
                  targetColor: BLUE_ALT.clone(),
                });
              } else if (m.name === "edge" || m.name === "thread") {
                centerCanopyBindingsRef.current.push({
                  mat: m,
                  origColor: m.color.clone(),
                  targetColor: BLUE_EDGE.clone(),
                });
              }
            });
          }
        });

        groupCenter.add(model);

        // 2. Left umbrella clone: Series 01 Classic -> Amber Shadow Color
        const modelLeft = cloneModel(model);
        modelLeft.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            cloneMeshMaterials(child);
            const mats = (Array.isArray(child.material) ? child.material : [child.material]) as (
              | THREE.MeshStandardMaterial
              | THREE.MeshPhysicalMaterial
            )[];
            mats.forEach((m) => {
              if (m.name === "canopy") {
                m.color.copy(AMBER_PRIMARY);
                if ((m as THREE.MeshPhysicalMaterial).sheenColor) {
                  (m as THREE.MeshPhysicalMaterial).sheenColor.set("#ffd899");
                }
              } else if (m.name === "alternate") {
                m.color.copy(AMBER_ALT);
              } else if (m.name === "edge" || m.name === "thread") {
                m.color.copy(AMBER_EDGE);
              }
            });
          }
        });
        groupLeft.add(modelLeft);

        // 3. Right umbrella clone: Series 03 Golf and Luxury -> Emerald Green Shadow Color
        const modelRight = cloneModel(model);
        modelRight.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            cloneMeshMaterials(child);
            const mats = (Array.isArray(child.material) ? child.material : [child.material]) as (
              | THREE.MeshStandardMaterial
              | THREE.MeshPhysicalMaterial
            )[];
            mats.forEach((m) => {
              if (m.name === "canopy") {
                m.color.copy(GREEN_PRIMARY);
                if ((m as THREE.MeshPhysicalMaterial).sheenColor) {
                  (m as THREE.MeshPhysicalMaterial).sheenColor.set("#a3ffcf");
                }
              } else if (m.name === "alternate") {
                m.color.copy(GREEN_ALT);
              } else if (m.name === "edge" || m.name === "thread") {
                m.color.copy(GREEN_EDGE);
              }
            });
          }
        });
        groupRight.add(modelRight);

        // Setup Animation on center umbrella
        // By creating the mixer directly on model without reallocating morphTargetInfluences,
        // the mixer binds directly to the canopy morph targets, allowing 100% full closure.
        let centerAction: THREE.AnimationAction | null = null;
        let centerMixer: THREE.AnimationMixer | null = null;

        if (gltf.animations && gltf.animations.length > 0) {
          centerMixer = new THREE.AnimationMixer(model);
          const clip =
            THREE.AnimationClip.findByName(gltf.animations, "Open") ||
            gltf.animations[0];
          if (clip) {
            clipDurationRef.current = clip.duration;
            centerAction = centerMixer.clipAction(clip);
            centerAction.setLoop(THREE.LoopOnce, 1);
            centerAction.clampWhenFinished = true;
            centerAction.play();
            centerAction.paused = true;

            // Start closed at time=0 (weights[0]=1.0 closes the upper canopy completely)
            const isPastWho = typeof window !== "undefined" && window.scrollY > window.innerHeight * 1.8;
            centerAction.time = isPastWho ? clip.duration : 0;
            centerMixer.update(0);

            centerMixerRef.current = centerMixer;
            centerActionRef.current = centerAction;
          }
        }

        setIsLoaded(true);
      },
      undefined,
      (err) => {
        console.error("Error loading /models/aether-umbrella.glb:", err);
      }
    );

    // Calculate World Coordinates of a DOM element in Three.js PerspectiveCamera
    const getDockWorldPos = (el: HTMLElement | null) => {
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const px = rect.left + rect.width / 2;
      // Offset +18px down so umbrella sits comfortably centered inside the black card
      const py = rect.top + rect.height / 2 + 18;

      const ndcX = (px / window.innerWidth) * 2 - 1;
      const ndcY = -(py / window.innerHeight) * 2 + 1;

      const dist = camera.position.z; // 2.75
      const vH = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist;
      const vW = vH * (window.innerWidth / window.innerHeight);

      return {
        x: (ndcX * vW) / 2,
        y: (ndcY * vH) / 2,
      };
    };

    // 7. Scroll Choreography Calculation & Direction Tracking
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let scrollDir = 1; // 1 = forward (down), -1 = reverse (up)

    const handleScroll = () => {
      const windowH = window.innerHeight;
      const isMobile = window.innerWidth < 768;
      const xFactor = isMobile ? 0.0 : 1.0;

      const curScrollY = typeof window !== "undefined" ? window.scrollY : 0;
      const scrollDelta = curScrollY - lastScrollY;
      if (Math.abs(scrollDelta) > 1.5) {
        scrollDir = scrollDelta > 0 ? 1 : -1;
      }
      lastScrollY = curScrollY;

      const whoWeAreEl = document.getElementById("who-we-are");
      if (!whoWeAreEl) {
        targetTransformRef.current.opacity = 1;
        return;
      }

      const whoRect = whoWeAreEl.getBoundingClientRect();

      // In Hero: If whoWeAre is below viewport, opacity = 0
      if (whoRect.top >= windowH) {
        targetTransformRef.current.opacity = 0;
        targetTransformRef.current.catSplit = 0;
        targetOpenRef.current = 0.0;
        return;
      }

      // Smooth fade-in as Who We Are enters viewport
      const fadeIn = Math.min(1, Math.max(0, (windowH - whoRect.top) / (windowH * 0.4)));

      const waypoints = [
        { id: "who-we-are", x: 0.55 * xFactor, y: 0.0, z: 0, rx: 0.15, ry: 0.65, rz: -0.05, scale: 0.95, opacity: 1.0, catSplit: 0.0 },
        { id: "product-categories", x: 0.0, y: 0.0, z: 0, rx: 0.18, ry: 0.65, rz: 0.0, scale: 0.36, opacity: 1.0, catSplit: 1.0 },
        { id: "our-brands", x: 0.0, y: 0.0, z: 0.1, rx: 0.15, ry: 2.2, rz: 0, scale: 1.02, opacity: 0.0, catSplit: 0.0 },
        { id: "why-choose-us", x: 0.55 * xFactor, y: -0.05, z: 0, rx: 0.28, ry: 3.1, rz: -0.12, scale: 0.95, opacity: 1.0, catSplit: 0.0 },
        { id: "feature-products", x: -0.55 * xFactor, y: 0.0, z: 0.05, rx: 0.2, ry: 4.0, rz: 0.1, scale: 1.0, opacity: 0.0, catSplit: 0.0 },
        { id: "testimonials", x: 0.0, y: -0.1, z: -0.15, rx: 0.1, ry: 4.8, rz: 0, scale: 0.85, opacity: 1.0, catSplit: 0.0 },
        { id: "cta", x: 0.0, y: 0.0, z: 0.25, rx: 0.2, ry: 5.6, rz: 0, scale: 1.15, opacity: 1.0, catSplit: 0.0 },
        { id: "blogs", x: 0.55 * xFactor, y: -0.1, z: 0, rx: 0.25, ry: 6.4, rz: -0.08, scale: 0.90, opacity: 0.0, catSplit: 0.0 },
        { id: "footer", x: 0.0, y: -0.2, z: -0.3, rx: 0.1, ry: 7.2, rz: 0, scale: 0.75, opacity: 0.85, catSplit: 0.0 },
      ];

      // Measure section centers in current viewport space
      const sectionInfo: { id: string; center: number }[] = [];
      waypoints.forEach((wp) => {
        const el = document.getElementById(wp.id);
        if (el) {
          const r = el.getBoundingClientRect();
          sectionInfo.push({ id: wp.id, center: r.top + r.height / 2 });
        }
      });

      const sc = windowH / 2;
      let segIdx = 0;
      let segT = 0;

      if (sectionInfo.length > 0) {
        if (sc <= sectionInfo[0].center) {
          segIdx = 0;
          segT = 0;
        } else if (sc >= sectionInfo[sectionInfo.length - 1].center) {
          segIdx = sectionInfo.length - 1;
          segT = 0;
        } else {
          for (let i = 0; i < sectionInfo.length - 1; i++) {
            const cA = sectionInfo[i].center;
            const cB = sectionInfo[i + 1].center;
            if (sc >= cA && sc <= cB) {
              segIdx = i;
              segT = cB > cA ? (sc - cA) / (cB - cA) : 0;
              break;
            }
          }
        }
      }

      const wpA = waypoints[segIdx] || waypoints[0];
      const wpB = waypoints[Math.min(segIdx + 1, waypoints.length - 1)];
      const lerp = (a: number, b: number, factor: number) => a + (b - a) * factor;
      targetTransformRef.current.x = lerp(wpA.x, wpB.x, segT);
      targetTransformRef.current.y = lerp(wpA.y, wpB.y, segT);
      targetTransformRef.current.z = lerp(wpA.z, wpB.z, segT);
      targetTransformRef.current.rx = lerp(wpA.rx, wpB.rx, segT);
      targetTransformRef.current.ry = lerp(wpA.ry, wpB.ry, segT);
      targetTransformRef.current.rz = lerp(wpA.rz, wpB.rz, segT);
      targetTransformRef.current.scale = lerp(wpA.scale, wpB.scale, segT);
      targetTransformRef.current.opacity = lerp(wpA.opacity, wpB.opacity, segT) * fadeIn;

      // Special Choreography: Convert into 3 umbrellas strictly after reaching 30% of category section
      const catEl = document.getElementById("product-categories");
      if (catEl) {
        const catRect = catEl.getBoundingClientRect();
        const catProgress = (windowH - catRect.top) / catRect.height;

        if (catProgress < 0.30) {
          targetTransformRef.current.catSplit = 0.0;
        } else if (catProgress >= 0.30 && catProgress < 0.75) {
          const splitRaw = (catProgress - 0.30) / 0.45;
          const smoothSplit = splitRaw * splitRaw * (3 - 2 * splitRaw);
          targetTransformRef.current.catSplit = Math.min(1, Math.max(0, smoothSplit));
        } else if (catRect.bottom < windowH * 0.4) {
          const exitT = Math.min(1, Math.max(0, (windowH * 0.4 - catRect.bottom) / (windowH * 0.4)));
          targetTransformRef.current.catSplit = 1.0 - exitT;
        } else {
          targetTransformRef.current.catSplit = 1.0;
        }
      } else {
        targetTransformRef.current.catSplit = 0.0;
      }

      // Who We Are entry & umbrella opening logic:
      // Forward scroll: smoothly opens umbrella
      // Reverse scroll: smoothly closes umbrella ("if i scroll in reverse at that time umbrella should be also close")
      const whoEnteredProgress = (windowH - whoRect.top) / windowH;
      const whoPin =
        typeof window !== "undefined" && (window as any).ScrollTrigger
          ? (window as any).ScrollTrigger.getById("who-we-are-pin")
          : null;
      const pinProgress = whoPin
        ? whoPin.progress
        : typeof window !== "undefined"
          ? (window as any).__WHO_WE_ARE_PIN_PROGRESS
          : undefined;

      if (catEl && catEl.getBoundingClientRect().top <= windowH * 0.7) {
        // Inside Product Categories or beyond: umbrella stays 100% open
        targetOpenRef.current = 1.0;
      } else if (whoRect.top >= windowH * 0.75 || whoEnteredProgress < 0.25) {
        // Completely above Who We Are in Hero: closed
        targetOpenRef.current = 0.0;
      } else if (scrollDir === -1) {
        // User is scrolling in reverse (upwards): smoothly close umbrella!
        targetOpenRef.current = 0.0;
      } else {
        // User is scrolling forward (downwards): open umbrella once entering Who We Are
        if (pinProgress !== undefined) {
          targetOpenRef.current = pinProgress >= 0.08 || whoEnteredProgress >= 0.75 ? 1.0 : 0.0;
        } else {
          targetOpenRef.current = whoEnteredProgress >= 0.60 ? 1.0 : 0.0;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // 8. Subtle Mouse Parallax
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseOffsetRef.current.x = nx * 0.04;
      mouseOffsetRef.current.y = ny * 0.02;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 9. Resize Handling
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      handleScroll();
    };
    window.addEventListener("resize", handleResize);

    // 10. Smooth Render Loop
    let animId: number;
    let autoSpin = 0;

    const render = () => {
      if (isDisposed) return;
      animId = requestAnimationFrame(render);
      autoSpin += 0.0008; // very gentle ambient drift, no fast spinning

      const target = targetTransformRef.current;
      const cur = currentTransformRef.current;
      const damp = 0.08;

      cur.x += (target.x - cur.x) * damp;
      cur.y += (target.y - cur.y) * damp;
      cur.z += (target.z - cur.z) * damp;
      cur.rx += (target.rx - cur.rx) * damp;
      cur.ry += (target.ry - cur.ry) * damp;
      cur.rz += (target.rz - cur.rz) * damp;
      cur.scale += (target.scale - cur.scale) * damp;
      cur.opacity += (target.opacity - cur.opacity) * 0.12;
      cur.catSplit += (target.catSplit - cur.catSplit) * 0.1;

      // Scrub opening animation on center umbrella
      // Smooth blossom animation upon entering 20% of Who We Are
      const curOpen = currentOpenRef;
      const tgtOpen = targetOpenRef.current;
      curOpen.current += (tgtOpen - curOpen.current) * 0.068;

      if (centerActionRef.current && centerMixerRef.current) {
        centerActionRef.current.time = Math.max(
          0,
          Math.min(clipDurationRef.current, curOpen.current * clipDurationRef.current)
        );
        centerMixerRef.current.update(0);
      }

      if (container) {
        container.style.opacity = cur.opacity.toString();
        container.style.display = cur.opacity > 0.005 ? "block" : "none";
      }

      // Synchronize exact DOM dock positions on each frame when split is visible
      if (cur.catSplit > 0.005) {
        const d0 = document.getElementById("cat-umbrella-dock-0");
        const d1 = document.getElementById("cat-umbrella-dock-1");
        const d2 = document.getElementById("cat-umbrella-dock-2");
        const p0 = getDockWorldPos(d0);
        const p1 = getDockWorldPos(d1);
        const p2 = getDockWorldPos(d2);
        if (p0) catDocksRef.current.dock0 = p0;
        if (p1) catDocksRef.current.dock1 = p1;
        if (p2) catDocksRef.current.dock2 = p2;
      }

      const docks = catDocksRef.current;
      const split = cur.catSplit; // 0 to 1

      // 1. Center Umbrella (Series 02 · Automatic Umbrellas)
      if (groupCenter) {
        const posX = cur.x * (1 - split) + docks.dock1.x * split + mouseOffsetRef.current.x * (1 - split * 0.7);
        const posY = cur.y * (1 - split) + docks.dock1.y * split + mouseOffsetRef.current.y * (1 - split * 0.7);
        const posZ = cur.z * (1 - split);

        groupCenter.position.set(posX, posY, posZ);
        groupCenter.rotation.set(
          cur.rx * (1 - split) + 0.18 * split - mouseOffsetRef.current.y * 0.2,
          cur.ry + autoSpin * split + mouseOffsetRef.current.x * 0.3,
          cur.rz * (1 - split)
        );
        groupCenter.scale.setScalar(cur.scale);
      }

      // 2. Left Umbrella Clone (Series 01 · Classic Umbrellas)
      if (groupLeft) {
        const startX = cur.x;
        const startY = cur.y;
        const posX = startX * (1 - split) + docks.dock0.x * split;
        const posY = startY * (1 - split) + docks.dock0.y * split;

        groupLeft.position.set(posX, posY, cur.z * (1 - split));
        groupLeft.rotation.set(
          0.18,
          cur.ry + autoSpin * split - 0.25,
          0
        );
        groupLeft.scale.setScalar(cur.scale * split);
        groupLeft.visible = split > 0.02;
      }

      // 3. Right Umbrella Clone (Series 03 · Golf & Luxury)
      if (groupRight) {
        const startX = cur.x;
        const startY = cur.y;
        const posX = startX * (1 - split) + docks.dock2.x * split;
        const posY = startY * (1 - split) + docks.dock2.y * split;

        groupRight.position.set(posX, posY, cur.z * (1 - split));
        groupRight.rotation.set(
          0.18,
          cur.ry + autoSpin * split + 0.25,
          0
        );
        groupRight.scale.setScalar(cur.scale * split);
        groupRight.visible = split > 0.02;
      }

      // Dynamic color transformation for center umbrella:
      // Smoothly morphs from default black in Who We Are to Series 02 Blue shadow color
      // strictly during Product Categories section!
      if (centerCanopyBindingsRef.current.length > 0) {
        centerCanopyBindingsRef.current.forEach((b) => {
          b.mat.color.copy(b.origColor).lerp(b.targetColor, split);
          const physMat = b.mat as THREE.MeshPhysicalMaterial;
          if (physMat.sheenColor && b.origSheen && b.targetSheen) {
            physMat.sheenColor.copy(b.origSheen).lerp(b.targetSheen, split);
          }
        });
      }

      // Dock colored accent lighting
      if (dockLightLeft && groupLeft) {
        dockLightLeft.position.set(groupLeft.position.x, groupLeft.position.y - 0.22, 0.2);
        dockLightLeft.intensity = split * 2.8;
      }
      if (dockLightCenter && groupCenter) {
        dockLightCenter.position.set(groupCenter.position.x, groupCenter.position.y - 0.22, 0.2);
        dockLightCenter.intensity = split * 2.8;
      }
      if (dockLightRight && groupRight) {
        dockLightRight.position.set(groupRight.position.x, groupRight.position.y - 0.22, 0.2);
        dockLightRight.intensity = split * 2.8;
      }

      // Self-healing render: if morphTargetInfluences is undefined on any mesh,
      // Three.js r186 crashes internally. Catch it, normalize all broken meshes,
      // and the next frame renders correctly.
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
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      dockLightLeft.dispose();
      dockLightCenter.dispose();
      dockLightRight.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-20 transition-opacity duration-300"
      style={{ opacity: 0, display: "none" }}
    />
  );
}

