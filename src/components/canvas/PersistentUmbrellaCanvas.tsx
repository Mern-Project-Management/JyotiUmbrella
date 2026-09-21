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

  // Animation scrub refs for opening/closing the umbrella during scroll
  const centerMixerRef = useRef<THREE.AnimationMixer | null>(null);
  const centerActionRef = useRef<THREE.AnimationAction | null>(null);
  const clipDurationRef = useRef<number>(2.4);
  const targetOpenRef = useRef<number>(0.0); // 0 = closed, 1 = open
  const currentOpenRef = useRef<number>(0.0);

  // Canopy color management across sections
  const canopyMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const targetCanopyColorRef = useRef(new THREE.Color("#141416"));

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
    renderer.toneMappingExposure = 1.18;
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

    // 4. Studio Lighting Setup - Darker for Our Brands section
    const hemiLight = new THREE.HemisphereLight(0xd1dbe1, 0x33343a, 0.6);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6f3ed, 2.0);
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

    const fillLight = new THREE.DirectionalLight(0xb4c5d2, 0.7);
    fillLight.position.set(3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf0f6fc, 1.8);
    rimLight.position.set(0, 2.2, -2.8);
    scene.add(rimLight);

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

        // Configure shadows and clone canopy materials for dynamic color transitions
        const canopyMats: THREE.MeshStandardMaterial[] = [];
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
              });
            }
          }
        });
        canopyMaterialsRef.current = canopyMats;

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
      const whyEl = document.getElementById("why-choose-us");

      const catRect = catEl ? catEl.getBoundingClientRect() : null;
      const brandsRect = brandsEl ? brandsEl.getBoundingClientRect() : null;
      const whyRect = whyEl ? whyEl.getBoundingClientRect() : null;

      const lerp = (a: number, b: number, factor: number) => a + (b - a) * factor;

      // ── Section Choreography (exclusive if/else-if chain) ──
      // Compute Our Brands world position once (used by multiple blocks)
      const orbitEl = document.getElementById("brand-orbit-center");
      const orbitPos = getDockWorldPos(orbitEl);
      const defaultBrandsX = 0.52 * xFactor;
      const defaultBrandsY = 0.0; // Changed from 0.24 to center vertically
      const brandsWorldX = orbitPos ? orbitPos.x : defaultBrandsX;
      // Position umbrella 5% higher (negative Y moves up) to match requirement
      const brandsWorldY = orbitPos ? orbitPos.y + 0.15 : defaultBrandsY;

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
      // B. Inside Product Categories (cat scrolled past top, brands not yet entering viewport)
      else if (brandsRect && brandsRect.top > windowH) {
        // Categories section has its own 3D canvas — persistent canvas hidden
        targetTransformRef.current.opacity = 0.0;
      }
      // C. Transition from Categories into Our Brands (brands entering viewport from below)
      else if (brandsRect && brandsRect.top > 0 && brandsRect.top <= windowH) {
        targetCanopyColorRef.current.set("#ca8a04"); // Yellow
        const p = Math.max(0, Math.min(1, (windowH - brandsRect.top) / windowH));
        targetTransformRef.current.x = lerp(0.12 * xFactor, brandsWorldX, p);
        targetTransformRef.current.y = lerp(0.75, brandsWorldY, p);
        targetTransformRef.current.z = 0.0;
        targetTransformRef.current.rx = lerp(0.08, 0.15, p);
        targetTransformRef.current.ry = lerp(0.3, 1.2, p);
        targetTransformRef.current.rz = 0.0;
        targetTransformRef.current.scale = lerp(0.86, 0.92, p);
        targetTransformRef.current.opacity = p;
      }
      // D. Inside Our Brands: Completely fixed at orbit center - no movement at all
      else if (brandsRect && brandsRect.top <= 0 && brandsRect.bottom > 0) {
        targetCanopyColorRef.current.set("#ca8a04"); // Premium category yellow
        // Lock position completely - no interpolation, no updates during scroll
        targetTransformRef.current.x = brandsWorldX;
        targetTransformRef.current.y = brandsWorldY;
        targetTransformRef.current.z = 0.0;
        targetTransformRef.current.rx = 0.15;
        targetTransformRef.current.ry = 1.2; // This will be overridden in render loop for continuous rotation
        targetTransformRef.current.rz = 0.0;
        targetTransformRef.current.scale = 0.92;
        targetTransformRef.current.opacity = 1.0;
      }
      // E. Transitioning to Why Choose Us (umbrella moves to left side)
      else if (whyRect && whyRect.top > 0 && whyRect.top <= windowH) {
        targetCanopyColorRef.current.set("#141416"); // Black for Why Choose Us
        const p = Math.max(0, Math.min(1, (windowH - whyRect.top) / windowH));
        targetTransformRef.current.x = lerp(brandsWorldX, -0.6 * xFactor, p);
        targetTransformRef.current.y = lerp(brandsWorldY, -0.05, p);
        targetTransformRef.current.z = 0.0;
        targetTransformRef.current.rx = lerp(0.15, 0.28, p);
        targetTransformRef.current.ry = lerp(1.2, 3.1, p);
        targetTransformRef.current.rz = lerp(0.0, -0.12, p);
        targetTransformRef.current.scale = lerp(0.92, 0.95, p);
        targetTransformRef.current.opacity = 1.0;
      }
      // F. Inside Why Choose Us and beyond
      else if (whyRect && whyRect.top <= 0) {
        targetCanopyColorRef.current.set("#141416");
        targetTransformRef.current.x = -0.6 * xFactor;
        targetTransformRef.current.y = -0.05;
        targetTransformRef.current.z = 0.0;
        targetTransformRef.current.rx = 0.28;
        targetTransformRef.current.ry = 3.1;
        targetTransformRef.current.rz = -0.12;
        targetTransformRef.current.scale = 0.95;
        targetTransformRef.current.opacity = 1.0;
      }
      // G. Fallback
      else {
        targetTransformRef.current.opacity = 0.0;
      }

      // Who We Are entry & umbrella opening logic:
      // Forward scroll: smoothly opens umbrella
      // Reverse scroll: smoothly closes umbrella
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
          mat.color.lerp(targetCanopyColorRef.current, 0.08);
          mat.roughness = 0.35;
          mat.metalness = 0.35;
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

      if (groupCenter) {
        groupCenter.visible = cur.opacity > 0.01;
        
        // Check which section we're in
        const whoWeAreEl = document.getElementById("who-we-are");
        const brandsEl = document.getElementById("our-brands");
        const whoRect = whoWeAreEl ? whoWeAreEl.getBoundingClientRect() : null;
        const brandsRect = brandsEl ? brandsEl.getBoundingClientRect() : null;
        
        const isInWhoWeAre = whoRect && whoRect.top < window.innerHeight && whoRect.bottom > 0;
        const isInBrands = brandsRect && brandsRect.top <= 0 && brandsRect.bottom > 0;
        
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
        // In Our Brands: completely fix position (no mouse parallax, no interpolation, no movement)
        else if (isInBrands) {
          // Completely locked position - using the orbit center position directly
          const xFactor = window.innerWidth < 768 ? 0.0 : 1.0;
          const orbitEl = document.getElementById("brand-orbit-center");
          const orbitPos = getDockWorldPos(orbitEl);
          const fixedX = orbitPos ? orbitPos.x : 0.52 * xFactor;
          // Position 5% higher than orbit center for upper sticky placement
          const fixedY = orbitPos ? orbitPos.y + 0.15 : 0.0;
          
          groupCenter.position.set(fixedX, fixedY, 0.0);
          groupCenter.rotation.set(
            0.15, // Fixed tilt
            elapsed * 0.3, // Continuous 360° Y-axis rotation like the sun
            0
          );
          groupCenter.scale.setScalar(0.92);
        }
        // Other sections: use smooth interpolation with mouse parallax
        else {
          groupCenter.position.set(
            cur.x + mouseOffsetRef.current.x,
            cur.y + mouseOffsetRef.current.y,
            cur.z
          );
          groupCenter.rotation.set(
            cur.rx - mouseOffsetRef.current.y * 0.15,
            cur.ry + mouseOffsetRef.current.x * 0.25,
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

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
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

