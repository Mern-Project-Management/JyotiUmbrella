"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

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
  });

  const mouseOffsetRef = useRef({ x: 0, y: 0 });
  const ctaDragRotationRef = useRef<number>(0);

  // Animation scrub refs for opening/closing the umbrella during scroll
  const centerMixerRef = useRef<THREE.AnimationMixer | null>(null);
  const centerActionRef = useRef<THREE.AnimationAction | null>(null);
  const clipDurationRef = useRef<number>(2.4);
  const targetOpenRef = useRef<number>(0.0); // 0 = closed, 1 = open
  const currentOpenRef = useRef<number>(0.0);

  // Canopy color management across sections
  const canopyMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const fabricMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const activeCanvasTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const targetCanopyColorRef = useRef(new THREE.Color("#111215"));

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;

    // 1. WebGLRenderer Setup with safe error boundary
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      });
    } catch (err) {
      console.warn("Could not create WebGL context in PersistentUmbrellaCanvas:", err);
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.34;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Scene & Groups for single persistent umbrella
    const scene = new THREE.Scene();
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const groupCenter = new THREE.Group();
    masterGroup.add(groupCenter);

    // 3. Camera Setup: looking towards center
    const camera = new THREE.PerspectiveCamera(
      35,
      window.innerWidth / window.innerHeight,
      0.01,
      30
    );
    camera.position.set(0, 0, 2.75);
    camera.lookAt(0, 0, 0);

    // 4. Studio Lighting Setup - Matching Feature Products luxury studio illumination
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x333333, 1.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.2);
    keyLight.position.set(-1.2, 3.6, 2.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 1.4);
    fillLight.position.set(3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 3.6);
    rimLight.position.set(0, 2, -2.8);
    scene.add(rimLight);

    // Floor contact shadow receiver
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.75;
    floor.receiveShadow = true;
    scene.add(floor);

    // 5. Studio Reflection Cards - Crisp light luxury studio environment
    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0xf1f5f9);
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
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0, side: THREE.DoubleSide })
    );
    card2.position.set(2, 2, 0);
    card2.lookAt(0, 0.5, 0);
    studio.add(card2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(studio, 0.02);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.7;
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

        // Configure shadows and clone canopy materials for dynamic color transitions
        const canopyMats: THREE.MeshStandardMaterial[] = [];
        const fabricMats: THREE.MeshStandardMaterial[] = [];
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            child.frustumCulled = false;

            if (child.material) {
              if (Array.isArray(child.material)) {
                child.material = child.material.map((m) => m.clone());
              } else {
                child.material = child.material.clone();
              }

              const mats = Array.isArray(child.material) ? child.material : [child.material];
              mats.forEach((m) => {
                const name = (m.name || "").toLowerCase();
                const childName = (child.name || "").toLowerCase();
                if (
                  name.includes("canopy") ||
                  name.includes("alternate") ||
                  name.includes("edge") ||
                  name.includes("thread") ||
                  name.includes("fabric") ||
                  childName.includes("canopy") ||
                  childName.includes("fabric")
                ) {
                  canopyMats.push(m as THREE.MeshStandardMaterial);
                }
                // Specifically fabric canopy panels that receive custom print texture
                if (
                  name.includes("canopy") ||
                  name.includes("alternate") ||
                  childName.includes("canopypanel")
                ) {
                  fabricMats.push(m as THREE.MeshStandardMaterial);
                }
              });
            }
          }
        });
        canopyMaterialsRef.current = canopyMats;
        fabricMaterialsRef.current = fabricMats;

        groupCenter.add(model);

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

        // Always apply brand name (defaults to "JYOTI UMBRELLA")
        const initialCustomName =
          (typeof window !== "undefined" && (window as any).__CTA_CUSTOM_NAME) || "JYOTI UMBRELLA";
        applyCustomNameToCanopy(initialCustomName);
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
      const px = rect.width > 0 ? rect.left + rect.width / 2 : rect.left;
      const py = rect.height > 0 ? rect.top + rect.height / 2 : rect.top;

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

      // In Hero: If whoWeAre is below viewport, hide the canvas
      if (whoRect.top >= windowH) {
        // Section not reached yet – keep canvas hidden
        targetTransformRef.current.opacity = 0;
        targetOpenRef.current = 0.0;
        return;
      }

      const fadeIn = Math.min(1, Math.max(0, (windowH - whoRect.top) / (windowH * 0.4)));

      const catEl = document.getElementById("product-categories");
      const brandsEl = document.getElementById("our-brands");
      const whyEl = document.getElementById("why-choose-us") || document.getElementById("why-choose-us-2");
      const ctaEl = document.getElementById("cta");
      const ctaDockEl = document.getElementById("cta-umbrella-dock");

      const catRect = catEl ? catEl.getBoundingClientRect() : null;
      const brandsRect = brandsEl ? brandsEl.getBoundingClientRect() : null;
      const whyRect = whyEl ? whyEl.getBoundingClientRect() : null;
      const ctaRect = ctaEl ? ctaEl.getBoundingClientRect() : null;

      const lerp = (a: number, b: number, factor: number) => a + (b - a) * factor;

      // ── Section Choreography ──
      // Compute Our Brands world position once (used by multiple blocks)
      const orbitEl = document.getElementById("brand-orbit-center");
      const orbitPos = getDockWorldPos(orbitEl);
      const defaultBrandsX = 0.48 * xFactor;
      const defaultBrandsY = -0.14;
      const brandsWorldX = orbitPos ? orbitPos.x : defaultBrandsX;
      const brandsWorldY = orbitPos ? orbitPos.y : defaultBrandsY;

      // Section scroll progress inside Our Brands (0 = top reached, 1 = unpinned / leaving)
      const maxPinnedScroll = brandsRect ? brandsRect.height - windowH : 0;
      const scrolledInBrands = brandsRect ? Math.max(0, -brandsRect.top) : 0;
      const sectionP = maxPinnedScroll > 0 ? Math.max(0, Math.min(1, scrolledInBrands / maxPinnedScroll)) : 0;

      // A. In Who We Are (catRect.top > 0 means Categories section hasn't reached top yet)
      if (catRect && catRect.top > 0) {
        targetCanopyColorRef.current.set("#141416"); // Classic black for Who We Are
        if (catRect.top < windowH) {
          // Approaching categories: fade out persistent canvas (categories has its own 3D canvas)
          const p = Math.max(0, Math.min(1, catRect.top / (windowH * 0.6)));
          targetTransformRef.current.x = 0.55 * xFactor;
          targetTransformRef.current.y = 0.0;
          targetTransformRef.current.scale = 0.95;
          targetTransformRef.current.rx = 0.15;
          targetTransformRef.current.ry = 0.65;
          targetTransformRef.current.opacity = p * fadeIn;
        } else {
          // Fully in Who We Are: umbrella open and clearly visible on the right
          targetTransformRef.current.x = 0.55 * xFactor;
          targetTransformRef.current.y = 0.0;
          targetTransformRef.current.scale = 0.95;
          targetTransformRef.current.rx = 0.15;
          targetTransformRef.current.ry = 0.65;
          targetTransformRef.current.rz = -0.05;
          targetTransformRef.current.opacity = fadeIn;
        }
      }
      // B. Inside Product Categories (before Brands approaches)
      else if (brandsRect && brandsRect.top > windowH * 0.8) {
        // Umbrella primed at the UPPER SIDE ready to descend
        targetCanopyColorRef.current.set("#ca8a04");
        targetTransformRef.current.x = brandsWorldX;
        targetTransformRef.current.y = 2.4; // Upper side above screen
        targetTransformRef.current.scale = 0.92;
        targetTransformRef.current.opacity = 0.0;
      }
      // C. Transition into Our Brands (Approaching: umbrella descends from upper side)
      else if (brandsRect && brandsRect.top > 0) {
        targetCanopyColorRef.current.set("#ca8a04"); // Luxury Gold/Yellow
        const enterProgress = Math.max(0, Math.min(1, (windowH * 0.8 - brandsRect.top) / (windowH * 0.8)));
        targetTransformRef.current.x = brandsWorldX;
        // Descends smoothly from UPPER SIDE (y = 2.4 down to brandsWorldY + 0.35)
        targetTransformRef.current.y = lerp(2.4, brandsWorldY + 0.35, enterProgress);
        targetTransformRef.current.z = 0.0;
        targetTransformRef.current.rx = 0.15;
        targetTransformRef.current.ry = 1.2;
        targetTransformRef.current.rz = 0.0;
        targetTransformRef.current.scale = 0.92;
        targetTransformRef.current.opacity = Math.min(1.0, enterProgress * 1.5);
      }
      // D. Inside Our Brands: Reached section, docks into orbit, stays fixed and NEVER hides when passing!
      else if (brandsRect && brandsRect.top <= 0 && brandsRect.bottom > 0) {
        targetCanopyColorRef.current.set("#ca8a04");
        targetTransformRef.current.x = brandsWorldX;
        targetTransformRef.current.y = brandsWorldY;
        targetTransformRef.current.scale = 0.92;
        targetTransformRef.current.rx = 0.15;
        targetTransformRef.current.ry = 1.2;
        targetTransformRef.current.rz = 0.0;
        targetTransformRef.current.opacity = 1.0;
      }
      // E. Inside CTA Section: Reached CTA, docks into cta-umbrella-dock with open/close animation!
      else if (ctaRect && ctaRect.top < windowH && ctaRect.bottom > 0) {
        const ctaPos = getDockWorldPos(ctaDockEl);
        const isMobile = window.innerWidth < 1024;
        const defaultCtaX = isMobile ? 0 : -0.52;
        const defaultCtaY = 0.0;

        targetTransformRef.current.x = ctaPos ? ctaPos.x : defaultCtaX;
        targetTransformRef.current.y = ctaPos ? ctaPos.y : defaultCtaY;
        targetTransformRef.current.z = 0.0;
        targetTransformRef.current.scale = isMobile ? 0.78 : 0.92;
        targetTransformRef.current.rx = 0.18;
        targetTransformRef.current.rz = 0.0;

        // Smooth fade-in on arrival, fade-out when leaving
        const enterProgress = Math.max(0, Math.min(1, (windowH - ctaRect.top) / (windowH * 0.35)));
        const exitProgress = Math.max(0, Math.min(1, ctaRect.bottom / (windowH * 0.35)));
        targetTransformRef.current.opacity = Math.min(enterProgress, exitProgress);

        // Canopy color in CTA: default to active chosen color
        const activeColor =
          (typeof window !== "undefined" && (window as any).__CTA_UMBRELLA_COLOR) ||
          "#111215";
        targetCanopyColorRef.current.set(activeColor);

        // Ensure default brand texture ("JYOTI UMBRELLA") is active in CTA
        if (!activeCanvasTextureRef.current) {
          const activeName =
            (typeof window !== "undefined" && (window as any).__CTA_CUSTOM_NAME) || "JYOTI UMBRELLA";
          applyCustomNameToCanopy(activeName);
        }
      }
      // F. Completely outside active sections
      else {
        targetTransformRef.current.opacity = 0.0;
      }

      // Who We Are entry & umbrella opening logic across sections:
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

      if (ctaRect && ctaRect.top < windowH && ctaRect.bottom > 0) {
        // In CTA Section:
        if (typeof (window as any).__CTA_UMBRELLA_TARGET_OPEN === "number") {
          targetOpenRef.current = (window as any).__CTA_UMBRELLA_TARGET_OPEN;
        } else {
          // Automatic scroll-triggered open: smoothly opens when entering CTA
          const ctaProgress = (windowH - ctaRect.top) / windowH;
          targetOpenRef.current = ctaProgress >= 0.30 ? 1.0 : 0.0;
        }
      } else if (catEl && catEl.getBoundingClientRect().top <= windowH * 0.7) {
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
    let startTime = Date.now();

    const render = () => {
      if (isDisposed) return;
      animId = requestAnimationFrame(render);

      const elapsed = (Date.now() - startTime) * 0.001; // time in seconds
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

      // Smooth color transition for canopy (Yellow just like in premium category)
      if (canopyMaterialsRef.current.length > 0) {
        canopyMaterialsRef.current.forEach((mat) => {
          if (mat.map) {
            // When custom print texture is active, base material color must be pure white
            // so texture colors (the fabric color + custom name) are rendered accurately without darkening!
            mat.color.set(0xffffff);
          } else {
            mat.color.lerp(targetCanopyColorRef.current, 0.08);
          }
          // Exact luxury hydrophobic pongee satin sheen from Feature Products section
          mat.roughness = 0.38;
          mat.metalness = 0.26;
        });
      }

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

      // Check which section we're in
      const whoWeAreEl = document.getElementById("who-we-are");
      const brandsEl = document.getElementById("our-brands");
      const ctaEl = document.getElementById("cta");
      const whoRect = whoWeAreEl ? whoWeAreEl.getBoundingClientRect() : null;
      const brandsRect = brandsEl ? brandsEl.getBoundingClientRect() : null;
      const ctaRect = ctaEl ? ctaEl.getBoundingClientRect() : null;
      
      const isInWhoWeAre = whoRect && whoRect.top < window.innerHeight && whoRect.bottom > 0;
      const isInBrands = brandsRect && brandsRect.top <= 0 && brandsRect.bottom > 0;
      const isInCta = ctaRect && ctaRect.top < window.innerHeight && ctaRect.bottom > 0;

      // Consume any drag rotation delta emitted from CTA dock interaction
      if (typeof (window as any).__CTA_DRAG_DELTA === "number") {
        ctaDragRotationRef.current += (window as any).__CTA_DRAG_DELTA;
        (window as any).__CTA_DRAG_DELTA = 0;
      }

      const maxPinnedScroll = brandsRect ? brandsRect.height - window.innerHeight : 0;
      const scrolledInBrands = brandsRect ? Math.max(0, -brandsRect.top) : 0;
      const sectionP = maxPinnedScroll > 0 ? Math.max(0, Math.min(1, scrolledInBrands / maxPinnedScroll)) : 0;

      if (floor) {
        // Floor shadow only in Who We Are; disabled in Brands and Why Choose Us
        floor.visible = cur.opacity > 0.01 && !!isInWhoWeAre;
      }

      if (groupCenter) {
        groupCenter.visible = cur.opacity > 0.01;
        
        // In Who We Are: rotate continuously but follow interpolated position
        if (isInWhoWeAre) {
          groupCenter.position.set(
            cur.x + mouseOffsetRef.current.x,
            cur.y + mouseOffsetRef.current.y,
            cur.z
          );
          groupCenter.rotation.set(
            cur.rx - mouseOffsetRef.current.y * 0.15,
            elapsed * 0.25, // Continuous Y-axis rotation
            cur.rz
          );
          groupCenter.scale.setScalar(cur.scale);
        }
        // In Our Brands: firmly locked at orbit center, tracking orbitPos so it stays fixed to the brand section!
        else if (isInBrands) {
          const orbitEl = document.getElementById("brand-orbit-center");
          const orbitPos = getDockWorldPos(orbitEl);
          const fixedX = orbitPos ? orbitPos.x : 0.48 * (window.innerWidth < 768 ? 0.0 : 1.0);
          const fixedY = orbitPos ? orbitPos.y : -0.14;
          
          groupCenter.position.set(fixedX, fixedY, 0.0);
          groupCenter.rotation.set(
            0.15, // Fixed tilt
            elapsed * 0.3, // Continuous 360° Y-axis rotation like the sun
            0
          );
          groupCenter.scale.setScalar(0.92);
        }
        // In CTA Section: firmly docked to cta-umbrella-dock with open/close mechanism & user rotation
        else if (isInCta) {
          const ctaDockEl = document.getElementById("cta-umbrella-dock");
          const ctaPos = getDockWorldPos(ctaDockEl);
          const isMobile = window.innerWidth < 1024;
          const fixedX = ctaPos ? ctaPos.x : (isMobile ? 0 : -0.52);
          const fixedY = ctaPos ? ctaPos.y : 0.0;

          groupCenter.position.set(fixedX, fixedY, 0.0);
          groupCenter.rotation.order = "YXZ";
          groupCenter.rotation.set(
            cur.rx,
            elapsed * 0.18 + ctaDragRotationRef.current,
            0.0 // Level horizontally: left and right rims at identical height!
          );
          groupCenter.scale.setScalar(cur.scale);
        }
        // Other sections and transitions (including descent from upper side and smooth exit):
        else {
          groupCenter.position.set(
            cur.x + (isInBrands ? 0 : mouseOffsetRef.current.x),
            cur.y,
            cur.z
          );
          groupCenter.rotation.set(
            cur.rx,
            isInBrands ? elapsed * 0.3 : cur.ry + mouseOffsetRef.current.x * 0.25,
            cur.rz
          );
          groupCenter.scale.setScalar(cur.scale);
        }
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

    // Apply custom name onto the 3D umbrella canopy as a dynamic CanvasTexture
    function applyCustomNameToCanopy(text: string) {
      const targetMats =
        fabricMaterialsRef.current.length > 0
          ? fabricMaterialsRef.current
          : canopyMaterialsRef.current;
      if (!targetMats || targetMats.length === 0) return;

      // Always default to "JYOTI UMBRELLA" when text is empty
      const trimmed = (text || "").trim() || "JYOTI UMBRELLA";

      // Create a 2048x2048 ultra-crisp canvas texture with bespoke luxury typography
      const canvas = document.createElement("canvas");
      canvas.width = 2048;
      canvas.height = 2048;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // 1. Fill background with current selected canopy color
      const curColorHex = "#" + targetCanopyColorRef.current.getHexString().toLowerCase();
      ctx.fillStyle = curColorHex;
      ctx.fillRect(0, 0, 2048, 2048);

      // 2. Custom name color: White on Black umbrella, Black on all other umbrella colors
      const hsl = { h: 0, s: 0, l: 0 };
      targetCanopyColorRef.current.getHSL(hsl);

      // Check specifically if the canopy is black (e.g. #141416 Obsidian Black)
      const isBlackUmbrella =
        curColorHex === "#111215" ||
        curColorHex === "#141416" ||
        curColorHex === "#000000" ||
        curColorHex === "#111111" ||
        curColorHex === "#18181b" ||
        hsl.l < 0.18;

      const printColor = isBlackUmbrella ? "#FFFFFF" : "#000000";
      const goldAccent = isBlackUmbrella ? "#F59E0B" : "#000000";
      const subtitleColor = isBlackUmbrella ? "rgba(255, 255, 255, 0.85)" : "rgba(0, 0, 0, 0.78)";

      // 3. Imprint location: centered horizontally on the lower panel gore
      // In GLTF UV space with flipY = false:
      // V = 0 is apex (top, Y = 0), V = 1.0 is rim (bottom, Y = 2048).
      // Y ≈ 1360 is the wide, flat, prominent lower section of the gore!
      const cx = 1024;
      const cy = 1360;

      ctx.save();
      // Un-mirror: The 3D umbrella mesh outer canopy UV coordinates run right-to-left.
      // Mirroring horizontally around center cx ensures the custom name reads normally left-to-right!
      ctx.translate(cx, cy);
      ctx.scale(-1, 1);
      ctx.translate(-cx, -cy);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // A. Luxury Jyoti Arch Emblem
      ctx.fillStyle = goldAccent;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 145);
      ctx.lineTo(cx + 22, cy - 124);
      ctx.lineTo(cx, cy - 103);
      ctx.lineTo(cx - 22, cy - 124);
      ctx.closePath();
      ctx.fill();

      // Flanking wings/lines
      ctx.strokeStyle = goldAccent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 150, cy - 124);
      ctx.lineTo(cx - 36, cy - 124);
      ctx.moveTo(cx + 36, cy - 124);
      ctx.lineTo(cx + 150, cy - 124);
      ctx.stroke();

      // B. Custom Name Typography (Increased size for bold, unmistakable prominence)
      const nameUpper = trimmed.toUpperCase();
      let fontSize = 126;
      if (nameUpper.length > 18) {
        fontSize = 82;
      } else if (nameUpper.length > 12) {
        fontSize = 102;
      }

      ctx.font = `900 ${fontSize}px "Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillStyle = printColor;
      ctx.shadowColor = isBlackUmbrella ? "rgba(0, 0, 0, 0.9)" : "rgba(255, 255, 255, 0.35)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      ctx.fillText(nameUpper, cx, cy);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // C. Premium underline divider
      ctx.strokeStyle = goldAccent;
      ctx.lineWidth = 5;
      const barHalfW = Math.min(380, Math.max(160, nameUpper.length * fontSize * 0.33));
      ctx.beginPath();
      ctx.moveTo(cx - barHalfW, cy + fontSize * 0.58 + 14);
      ctx.lineTo(cx + barHalfW, cy + fontSize * 0.58 + 14);
      ctx.stroke();

      // Center diamond
      ctx.fillStyle = goldAccent;
      ctx.beginPath();
      ctx.arc(cx, cy + fontSize * 0.58 + 14, 7, 0, Math.PI * 2);
      ctx.fill();

      // D. Edition Tagline
      ctx.fillStyle = subtitleColor;
      ctx.font = `800 32px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      const isDefaultBrand = nameUpper === "JYOTI UMBRELLA" || nameUpper === "JYOTI";
      const tagline = isDefaultBrand
        ? "ORIGINAL HERITAGE • SINCE 1968"
        : "BESPOKE EDITION • JYOTI";
      ctx.fillText(tagline, cx, cy + fontSize * 0.58 + 58);

      ctx.restore();

      // 4. Create Three.js Texture with GLTF-compatible mapping
      if (activeCanvasTextureRef.current) {
        activeCanvasTextureRef.current.dispose();
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.flipY = false; // GLTF meshes expect top-left = (0,0), flipY must be false!
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      if (renderer) {
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      }
      texture.needsUpdate = true;
      activeCanvasTextureRef.current = texture;

      targetMats.forEach((mat) => {
        mat.map = texture;
        mat.color.set(0xffffff);
        mat.needsUpdate = true;
      });
    };

    // Event listeners for CTA interactivity
    const onCtaOpenChange = (e: Event) => {
      const custom = e as CustomEvent;
      if (typeof custom.detail?.open === "number") {
        targetOpenRef.current = custom.detail.open;
      }
    };
    const onCtaColorChange = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail?.color) {
        targetCanopyColorRef.current.set(custom.detail.color);
        const activeName = (window as any).__CTA_CUSTOM_NAME || "";
        if (activeName) {
          setTimeout(() => applyCustomNameToCanopy(activeName), 30);
        }
      }
    };
    const onCtaNameChange = (e: Event) => {
      const custom = e as CustomEvent;
      const name = custom.detail?.name ?? "";
      (window as any).__CTA_CUSTOM_NAME = name;
      applyCustomNameToCanopy(name);
    };

    window.addEventListener("cta-umbrella-open-change", onCtaOpenChange);
    window.addEventListener("cta-umbrella-color-change", onCtaColorChange);
    window.addEventListener("cta-umbrella-name-change", onCtaNameChange);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("cta-umbrella-open-change", onCtaOpenChange);
      window.removeEventListener("cta-umbrella-color-change", onCtaColorChange);
      window.removeEventListener("cta-umbrella-name-change", onCtaNameChange);
      if (renderer) {
        try {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
        } catch (err) {
          console.warn("Error cleaning up WebGL context in PersistentUmbrellaCanvas:", err);
        }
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

