"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneModel } from "three/examples/jsm/utils/SkeletonUtils.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProductCategory } from "@/data/productCategoriesData";
import { ALL_PRODUCTS } from "@/data/productsData";

const gentsProducts = ALL_PRODUCTS.filter((p) => p.categoryName === "GENTS");
const ladiesProducts = ALL_PRODUCTS.filter((p) => p.categoryName === "LADIES");

const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "01",
    name: "GENTS",
    slug: "gents",
    headline: "ESERIES & ARYA BY VEVEY",
    description: `Explore ${gentsProducts.length} gents umbrella models including 3 Fold Windproof, 2 Fold Windproof, and Long Windproof collections.`,
    productCount: gentsProducts.length,
    tag: "GENTS",
    link: "/brands/eseries/gents",
    images: {
      duo: gentsProducts[0]?.images[1]?.src || gentsProducts[0]?.images[0]?.src || "",
      open: gentsProducts[0]?.images[0]?.src || "",
      closed: gentsProducts[1]?.images[0]?.src || "",
    },
    gallery: [],
    specs: ["3 Fold Windproof", "2 Fold Windproof", "Long Windproof"],
    theme: { color: "#18181b", scale: 0.85, metalness: 0.25, roughness: 0.38 },
  },
  {
    id: "02",
    name: "LADIES",
    slug: "ladies",
    headline: "ESERIES LADIES COLLECTION",
    description: `Explore ${ladiesProducts.length} ladies umbrella models featuring 10 Ribs, Oversize prints, and UV-coated canopies.`,
    productCount: ladiesProducts.length,
    tag: "LADIES",
    link: "/brands/eseries/ladies",
    images: {
      duo: ladiesProducts[0]?.images[1]?.src || ladiesProducts[0]?.images[0]?.src || "",
      open: ladiesProducts[0]?.images[0]?.src || "",
      closed: ladiesProducts[1]?.images[0]?.src || "",
    },
    gallery: [],
    specs: ["10 Ribs", "Oversize", "Automatic Open"],
    theme: { color: "#ed2690", scale: 0.85, metalness: 0.2, roughness: 0.35 },
  },
];
import InquireButton from "@/components/ui/InquireButton";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

gsap.registerPlugin(ScrollTrigger);

interface SlotMaterials {
  canopyPanels: THREE.MeshPhysicalMaterial[];
  alternatePanels: THREE.MeshPhysicalMaterial[];
  edgeMats: (THREE.MeshPhysicalMaterial | THREE.LineBasicMaterial)[];
  threadMats: (THREE.MeshPhysicalMaterial | THREE.LineBasicMaterial)[];
  metalMats: THREE.MeshPhysicalMaterial[];
  shaftMats: THREE.MeshPhysicalMaterial[];
  gripMats: THREE.MeshPhysicalMaterial[];
}

interface ProductCategoriesSectionProps {
  content?: {
    categories?: {
      id: string;
      name: string;
      headline: string;
      description: string;
      tag: string;
      link: string;
      modelPath?: string;
      modelColor?: string;
    }[];
  };
}

export default function ProductCategoriesSection({
  content,
}: ProductCategoriesSectionProps = {}) {
  const [dbCategories, setDbCategories] = useState<ProductCategory[] | null>(null);

  useEffect(() => {
    fetch("/api/categories?limit=50", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const rows = json?.data;
        if (Array.isArray(rows) && rows.length > 0) {
          setDbCategories(
            rows.map((c: { name: string; slug: string; tagline?: string; shortDescription?: string; type?: string; productCount?: number; heroImage?: string; cardImage?: string; technicalHighlights?: string[] }, idx: number) => ({
              id: String(idx + 1).padStart(2, "0"),
              name: c.name,
              slug: c.slug,
              headline: c.tagline || c.name,
              description: c.shortDescription || `Explore ${c.name} umbrella collection.`,
              productCount: c.productCount || 0,
              tag: c.type || c.name,
              link: `/${c.slug}`,
              images: {
                duo: c.cardImage || c.heroImage || "",
                open: c.heroImage || c.cardImage || "",
                closed: c.cardImage || c.heroImage || "",
              },
              gallery: [],
              specs: c.technicalHighlights?.slice(0, 3) || [],
              theme: {
                color: idx % 2 === 0 ? "#18181b" : "#ed2690",
                scale: 0.85,
                metalness: 0.25,
                roughness: 0.38,
              },
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const categoriesList: ProductCategory[] =
    dbCategories && dbCategories.length > 0
      ? dbCategories
      : content?.categories && content.categories.length > 0
      ? content.categories.map((c, idx) => ({
          id: c.id || String(idx + 1).padStart(2, "0"),
          name: c.name,
          slug: c.name.toLowerCase().replace(/\s+/g, "-"),
          headline: c.headline,
          description: c.description,
          productCount: 0,
          tag: c.tag,
          link: c.link,
          images: { duo: "", open: "", closed: "" },
          gallery: [],
          specs: [],
          theme: {
            color: c.modelColor || "#18181b",
            scale: 0.85,
            metalness: 0.25,
            roughness: 0.38,
          },
        }))
      : PRODUCT_CATEGORIES;
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);

  // Active category index (0 to 7)
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeIndexRef = useRef<number>(0);
  activeIndexRef.current = activeIndex;

  // Dual-slot conveyor for right-to-left smooth transition
  const activeUmbrellaSlotRef = useRef<"A" | "B">("A");

  // Transition smoothing and scroll debouncing refs
  const isTransitioningRef = useRef<boolean>(false);
  const targetIndexRef = useRef<number>(0);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const groupARef = useRef<THREE.Group | null>(null);
  const groupBRef = useRef<THREE.Group | null>(null);
  const mixerARef = useRef<THREE.AnimationMixer | null>(null);
  const mixerBRef = useRef<THREE.AnimationMixer | null>(null);
  const openClipRef = useRef<THREE.AnimationClip | null>(null);

  // Material registries for Umbrella A and Umbrella B
  const materialsARef = useRef<SlotMaterials>({
    canopyPanels: [],
    alternatePanels: [],
    edgeMats: [],
    threadMats: [],
    metalMats: [],
    shaftMats: [],
    gripMats: [],
  });

  const materialsBRef = useRef<SlotMaterials>({
    canopyPanels: [],
    alternatePanels: [],
    edgeMats: [],
    threadMats: [],
    metalMats: [],
    shaftMats: [],
    gripMats: [],
  });

  // Three.js animation & transform state
  const threeStateRef = useRef<{
    renderer?: THREE.WebGLRenderer;
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    groupA?: THREE.Group;
    groupB?: THREE.Group;
    baseX: number;
    baseY: number;
    mouseOffset: { x: number; y: number };
  }>({
    baseX: 0.38,
    baseY: 0.0,
    mouseOffset: { x: 0, y: 0 },
  });

  // Helper to apply rich category-specific theme, materials, and open pose
  const applyThemeToGroup = useCallback((slot: "A" | "B", catIndex: number) => {
    const cat = categoriesList[catIndex];
    if (!cat) return;

    const theme = cat.theme;
    const reg = slot === "A" ? materialsARef.current : materialsBRef.current;
    const isTransparent = Boolean(theme.transparent && (theme.transmission ?? 0) > 0.5);

    // 1. Primary Canopy Panels
    reg.canopyPanels.forEach((mat) => {
      if (isTransparent) {
        mat.color.set(0xffffff);
        mat.transmission = theme.transmission ?? 0.96;
        mat.transparent = true;
        mat.opacity = 1.0;
        mat.roughness = theme.roughness ?? 0.03;
        mat.metalness = theme.metalness ?? 0.05;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.02;
        mat.ior = 1.48;
        mat.depthWrite = false;
      } else {
        mat.color.set(theme.color);
        mat.transmission = 0;
        mat.transparent = false;
        mat.opacity = 1.0;
        mat.roughness = theme.roughness;
        mat.metalness = theme.metalness;
        mat.clearcoat = theme.clearcoat ?? 0.08;
        mat.depthWrite = true;
      }
      mat.needsUpdate = true;
    });

    // 2. Alternating Panels (dual canopy for Golf, two-tone for Compact/Windproof)
    reg.alternatePanels.forEach((mat) => {
      const altColor = theme.alternateColor || theme.color;
      if (isTransparent) {
        mat.color.set(0xffffff);
        mat.transmission = theme.transmission ?? 0.96;
        mat.transparent = true;
        mat.opacity = 1.0;
        mat.roughness = theme.roughness ?? 0.03;
        mat.metalness = theme.metalness ?? 0.05;
        mat.clearcoat = 1.0;
        mat.clearcoatRoughness = 0.02;
        mat.ior = 1.48;
        mat.depthWrite = false;
      } else {
        mat.color.set(altColor);
        mat.transmission = 0;
        mat.transparent = false;
        mat.opacity = 1.0;
        mat.roughness = theme.roughness;
        mat.metalness = theme.metalness;
        mat.clearcoat = theme.clearcoat ?? 0.08;
        mat.depthWrite = true;
      }
      mat.needsUpdate = true;
    });

    // 3. Edge Border Trim
    reg.edgeMats.forEach((mat) => {
      mat.color.set(theme.edgeColor || theme.color);
      if ("transmission" in mat) (mat as THREE.MeshPhysicalMaterial).transmission = 0;
      if ("transparent" in mat) mat.transparent = false;
      if ("opacity" in mat) mat.opacity = 1.0;
      if ("roughness" in mat) (mat as THREE.MeshPhysicalMaterial).roughness = isTransparent ? 0.2 : theme.roughness;
      if ("metalness" in mat) (mat as THREE.MeshPhysicalMaterial).metalness = theme.handleType === "premium" ? 0.9 : 0.2;
      if ("depthWrite" in mat) (mat as THREE.MeshPhysicalMaterial).depthWrite = true;
      mat.needsUpdate = true;
    });

    // 4. Thread / Rib Stitching
    reg.threadMats.forEach((mat) => {
      mat.color.set(theme.threadColor || theme.color);
      mat.needsUpdate = true;
    });

    // 5. Hardware (Shaft, Ribs, Runner, Ferrule)
    const hwColor = theme.metalColor || "#18181b";
    const isGoldHw = theme.handleType === "premium";
    reg.metalMats.forEach((mat) => {
      mat.color.set(hwColor);
      mat.metalness = isGoldHw ? 0.95 : 0.85;
      mat.roughness = isGoldHw ? 0.15 : 0.25;
      mat.needsUpdate = true;
    });
    reg.shaftMats.forEach((mat) => {
      mat.color.set(hwColor);
      mat.metalness = isGoldHw ? 0.95 : 0.75;
      mat.roughness = isGoldHw ? 0.15 : 0.3;
      mat.needsUpdate = true;
    });

    // 6. Handle Grip
    const gripCol = theme.gripColor || "#09090b";
    reg.gripMats.forEach((mat) => {
      mat.color.set(gripCol);
      if (theme.handleType === "premium") {
        mat.roughness = 0.25;
        mat.metalness = 0.1;
        mat.clearcoat = 0.85;
        mat.clearcoatRoughness = 0.15;
      } else if (theme.handleType === "transparent") {
        mat.roughness = 0.05;
        mat.metalness = 0.1;
        mat.clearcoat = 1.0;
      } else if (theme.handleType === "golf") {
        mat.roughness = 0.75;
        mat.metalness = 0.05;
        mat.clearcoat = 0;
      } else {
        mat.roughness = 0.45;
        mat.metalness = 0.15;
        mat.clearcoat = 0.2;
      }
      mat.needsUpdate = true;
    });

    // 7. Pose Open Mechanism via AnimationMixer
    const mixer = slot === "A" ? mixerARef.current : mixerBRef.current;
    if (mixer && openClipRef.current) {
      const action = mixer.clipAction(openClipRef.current);
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
      action.play();
      action.paused = true;
      const ratio = theme.openRatio ?? 1.0;
      action.time = openClipRef.current.duration * ratio;
      mixer.update(0);
    }
  }, []);

  // Smooth RIGHT-TO-LEFT conveyor movement:
  // Outgoing umbrella moves from center to left.
  // Incoming umbrella enters from right to center.
  // Both move continuously with smooth easing and queued updates to eliminate abrupt jumps!
  const selectCategory = useCallback(
    (nextIdx: number, force: boolean = false) => {
      if (nextIdx === activeIndexRef.current && !force) return;

      // If already transitioning and not a manual click override, queue the latest target index
      if (isTransitioningRef.current && !force) {
        targetIndexRef.current = nextIdx;
        return;
      }

      isTransitioningRef.current = true;
      targetIndexRef.current = nextIdx;
      activeIndexRef.current = nextIdx;

      const state = threeStateRef.current;
      const currentSlot = activeUmbrellaSlotRef.current;
      const nextSlot = currentSlot === "A" ? "B" : "A";

      // Immediately track the new active slot
      activeUmbrellaSlotRef.current = nextSlot;

      const currentGroup = currentSlot === "A" ? state.groupA : state.groupB;
      const nextGroup = nextSlot === "A" ? state.groupA : state.groupB;

      // Conveyor flow: ALWAYS from RIGHT to LEFT
      const enterFromRightX = state.baseX + 2.75; // Starts on the right
      const exitToLeftX      = state.baseX - 2.75; // Exits to the left

      // 1. Prepare next umbrella at the RIGHT entry point
      applyThemeToGroup(nextSlot, nextIdx);

      if (nextGroup) {
        const cat = categoriesList[nextIdx];
        const isMobile = window.innerWidth < 1024;
        const targetScale = 0.85 * (isMobile ? 0.76 : 1.0) * 1.4;
        const targetRotX = cat?.theme.tiltX ?? 0.24;
        const targetRotZ = cat?.theme.tiltZ ?? 0.06;

        gsap.killTweensOf(nextGroup.position);
        gsap.killTweensOf(nextGroup.rotation);

        nextGroup.scale.setScalar(targetScale);
        nextGroup.position.set(enterFromRightX, state.baseY, 0.45);
        nextGroup.rotation.set(targetRotX, -0.15, targetRotZ);
        nextGroup.visible = true;

        // Smoothly glide in from RIGHT to CENTER
        gsap.to(nextGroup.position, {
          x: state.baseX,
          duration: 0.85,
          ease: "power2.out",
        });

        gsap.to(nextGroup.rotation, {
          x: targetRotX,
          y: -0.32,
          z: targetRotZ,
          duration: 0.85,
          ease: "power2.out",
        });
      }

      // 2. Outgoing umbrella smoothly glides from CENTER to LEFT
      if (currentGroup) {
        gsap.killTweensOf(currentGroup.position);
        gsap.killTweensOf(currentGroup.rotation);

        gsap.to(currentGroup.position, {
          x: exitToLeftX,
          duration: 0.85,
          ease: "power2.inOut",
          onComplete: () => {
            currentGroup.visible = false;
          },
        });

        gsap.to(currentGroup.rotation, {
          y: -0.5,
          duration: 0.85,
          ease: "power2.inOut",
        });
      }

      // 3. Card content smooth slide transition with NO text snapping:
      // The card smoothly drifts and fades out, updates state while invisible, then glides back in!
      const cardEl = cardContainerRef.current;
      if (cardEl) {
        gsap.killTweensOf(cardEl);
        gsap.to(cardEl, {
          x: -22,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            // Update React state while completely invisible
            setActiveIndex(nextIdx);
            gsap.fromTo(
              cardEl,
              { x: 28, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.38, ease: "power2.out" }
            );
          },
        });
      } else {
        setActiveIndex(nextIdx);
      }

      // Unlock after transition settles and trigger queued scroll index if changed
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = setTimeout(() => {
        isTransitioningRef.current = false;
        const pending = targetIndexRef.current;
        if (pending !== activeIndexRef.current) {
          selectCategory(pending);
        }
      }, 520);
    },
    [applyThemeToGroup]
  );

  // 1. Three.js Scene Setup (Smooth 2-Slot Conveyor)
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    let isDisposed = false;
    let animId: number;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (err) {
      console.error("WebGL initialization error in ProductCategories:", err);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.01, 30);
    camera.position.set(0, 0, 2.75);
    camera.lookAt(0, 0, 0);

    // Balanced Luxury Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcdd6df, 1.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbf5, 2.2);
    keyLight.position.set(-1.2, 3.2, 2.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.1;
    keyLight.shadow.camera.far = 8;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd9e5f0, 1.4);
    fillLight.position.set(3, 1.2, 2.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.8);
    rimLight.position.set(0, 2.4, -2.8);
    scene.add(rimLight);

    // Floor shadow plate
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.ShadowMaterial({ opacity: 0.18 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.85;
    floor.receiveShadow = true;
    scene.add(floor);

    // Studio Reflection Environment via PMREM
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
    scene.environmentIntensity = 0.75;
    pmrem.dispose();

    // Two dedicated groups for the right-to-left conveyor
    const groupA = new THREE.Group();
    const groupB = new THREE.Group();
    scene.add(groupA);
    scene.add(groupB);
    groupARef.current = groupA;
    groupBRef.current = groupB;

    threeStateRef.current.renderer = renderer;
    threeStateRef.current.scene = scene;
    threeStateRef.current.camera = camera;
    threeStateRef.current.groupA = groupA;
    threeStateRef.current.groupB = groupB;

    // Helper to map and convert model materials
    const setupMaterialsForModel = (model: THREE.Object3D, isSlotA: boolean) => {
      const reg = isSlotA ? materialsARef.current : materialsBRef.current;
      reg.canopyPanels = [];
      reg.alternatePanels = [];
      reg.edgeMats = [];
      reg.threadMats = [];
      reg.metalMats = [];
      reg.shaftMats = [];
      reg.gripMats = [];

      model.traverse((child) => {
        const anyChild = child as any;
        if (anyChild.isMesh || anyChild.isLineSegments || anyChild.isLine) {
          anyChild.castShadow = true;
          anyChild.receiveShadow = true;
          anyChild.frustumCulled = false;

          // Safe morph target initialization
          if (anyChild.geometry?.morphAttributes?.position) {
            const morphCount = anyChild.geometry.morphAttributes.position.length;
            if (!anyChild.morphTargetInfluences || anyChild.morphTargetInfluences.length !== morphCount) {
              anyChild.morphTargetInfluences = new Array(morphCount).fill(0);
            }
          }

          if (anyChild.material) {
            const origMats = Array.isArray(anyChild.material) ? anyChild.material : [anyChild.material];
            const newMats = origMats.map((m: THREE.Material) => {
              const name = (m.name || "").toLowerCase();

              if (anyChild.isLineSegments || anyChild.isLine) {
                const lineMat = new THREE.LineBasicMaterial({
                  name: m.name,
                  color: (m as any).color ? (m as any).color.clone() : new THREE.Color(0xffffff),
                  transparent: (m as any).transparent ?? false,
                  opacity: (m as any).opacity ?? 1.0,
                });
                if (name === "edge") {
                  reg.edgeMats.push(lineMat);
                } else if (name === "thread") {
                  reg.threadMats.push(lineMat);
                }
                return lineMat;
              }

              const physMat = new THREE.MeshPhysicalMaterial({
                name: m.name,
                color: (m as any).color ? (m as any).color.clone() : new THREE.Color(0xffffff),
                roughness: (m as any).roughness ?? 0.4,
                metalness: (m as any).metalness ?? 0.1,
                side: THREE.DoubleSide,
              });

              if (name === "canopy" || name.includes("canopypanel")) {
                reg.canopyPanels.push(physMat);
              } else if (name === "alternate") {
                reg.alternatePanels.push(physMat);
              } else if (name === "edge") {
                reg.edgeMats.push(physMat);
              } else if (name === "thread") {
                reg.threadMats.push(physMat);
              } else if (name === "metal" || name === "runner" || name === "ferrule") {
                reg.metalMats.push(physMat);
              } else if (name === "shaft") {
                reg.shaftMats.push(physMat);
              } else if (name === "grip" || name === "softtouchgrip") {
                reg.gripMats.push(physMat);
              }
              return physMat;
            });

            anyChild.material = Array.isArray(anyChild.material) ? newMats : newMats[0];
          }
        }
      });
    };

    // Load persistent GLB model
    const loader = new GLTFLoader();
    loader.load(
      "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;

        // Store Open clip
        const openClip = gltf.animations.find((a) => a.name === "Open") || gltf.animations[0];
        openClipRef.current = openClip;

        // Model A
        const modelA = gltf.scene;
        modelA.position.set(0, -0.54, 0);
        setupMaterialsForModel(modelA, true);
        groupA.add(modelA);

        mixerARef.current = new THREE.AnimationMixer(modelA);

        // Model B (Clone for smooth conveyor slide)
        const modelB = cloneModel(modelA);
        modelB.position.set(0, -0.54, 0);

        // Copy morphTargetInfluences & morphTargetDictionary to LineSegments
        const modelAObjMap = new Map<string, THREE.Object3D>();
        modelA.traverse((obj) => {
          if (obj.name) modelAObjMap.set(obj.name, obj);
        });

        modelB.traverse((child: any) => {
          const src = modelAObjMap.get(child.name) as any;
          if (src?.morphTargetInfluences) {
            child.morphTargetInfluences = [...src.morphTargetInfluences];
          }
          if (src?.morphTargetDictionary) {
            child.morphTargetDictionary = { ...src.morphTargetDictionary };
          }
        });

        setupMaterialsForModel(modelB, false);
        groupB.add(modelB);

        mixerBRef.current = new THREE.AnimationMixer(modelB);

        const w = window.innerWidth;
        const isPhone = w < 640;
        const isTablet = w >= 640 && w < 1024;
        const isMobile = w < 1024;
        threeStateRef.current.baseX = isPhone ? 0 : (isTablet ? 0.6 : 0.75); // Shifted right on desktop
        threeStateRef.current.baseY = isPhone ? 0.1 : 0.0;

        const currentCat = categoriesList[activeIndexRef.current] || categoriesList[0];
        const targetRotX = currentCat.theme.tiltX ?? 0.24;
        const targetRotZ = currentCat.theme.tiltZ ?? 0.06;

        // Group A: Start directly in place (Centered)
        groupA.position.set(threeStateRef.current.baseX, threeStateRef.current.baseY, 0.45);
        groupA.rotation.set(targetRotX, -0.32, targetRotZ);
        groupA.scale.setScalar(0.85 * (isMobile ? 0.76 : 1.0) * 1.4);
        groupA.visible = true;

        // Group B: Standby off-screen
        groupB.position.set(threeStateRef.current.baseX + 2.75, threeStateRef.current.baseY, 0.45);
        groupB.rotation.set(targetRotX, -0.15, targetRotZ);
        groupB.scale.setScalar(0.85 * (isMobile ? 0.76 : 1.0) * 1.4);
        groupB.visible = false;

        // Apply theme immediately
        applyThemeToGroup("A", activeIndexRef.current);

        if (canvasMountRef.current) {
          canvasMountRef.current.style.opacity = "1";
        }
        if (cardContainerRef.current) {
          gsap.set(cardContainerRef.current, { x: 0, opacity: 1 });
        }
      },
      undefined,
      (err) => console.error("Error loading umbrella model in ProductCategories:", err)
    );

    // Desktop Pointer Parallax
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      threeStateRef.current.mouseOffset.x = nx * 0.1;
      threeStateRef.current.mouseOffset.y = ny * 0.05;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Resize handling
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const isPhone = w < 640;
      const isTablet = w >= 640 && w < 1024;
      threeStateRef.current.baseX = isPhone ? 0 : (isTablet ? 0.4 : 0.55); // Shifted right on desktop
      threeStateRef.current.baseY = isPhone ? 0.1 : 0.0;
    };
    window.addEventListener("resize", handleResize);

    // Self-healing Continuous Animation Loop
    let startTime = Date.now();
    const renderLoop = () => {
      if (isDisposed) return;
      animId = requestAnimationFrame(renderLoop);

      const elapsed = (Date.now() - startTime) * 0.001;
      const state = threeStateRef.current;
      const activeSlot = activeUmbrellaSlotRef.current;
      const activeGroup = activeSlot === "A" ? state.groupA : state.groupB;
      const floatY = Math.sin(elapsed * 1.5) * 0.015;

      if (activeGroup) {
        // Continuous watchdog: ensure active umbrella is visible
        activeGroup.visible = true;

        const cat = categoriesList[activeIndexRef.current];
        const baseRotX = cat?.theme.tiltX ?? 0.24;
        const baseRotZ = cat?.theme.tiltZ ?? 0.06;

        // If not actively tweening X, smoothly anchor to baseX
        if (!gsap.isTweening(activeGroup.position)) {
          activeGroup.position.x += (state.baseX - activeGroup.position.x) * 0.15;
        }

        activeGroup.position.y = state.baseY + floatY;
        activeGroup.position.z = 0.45;

        // Parallax and gentle showcase spin when not in transition
        activeGroup.rotation.x = baseRotX - state.mouseOffset.y;
        if (!gsap.isTweening(activeGroup.rotation)) {
          activeGroup.rotation.y += 0.0025; // Gentle ambient luxury rotation
        }
        activeGroup.rotation.z = baseRotZ;
      }

      try {
        renderer.render(scene, camera);
      } catch (err) {
        console.error("Render loop error in ProductCategories:", err);
      }
    };

    renderLoop();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (renderer) {
        try {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
        } catch (err) {
          console.warn("Error cleaning up WebGL in ProductCategoriesSection:", err);
        }
      }
    };
  }, [applyThemeToGroup]);

  // 2. GSAP ScrollTrigger Choreography
  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    const cardEl = cardContainerRef.current;
    if (!section || !pinContainer) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP: SCROLL-DRIVEN EXPERIENCE
      mm.add("(min-width: 1024px)", () => {
        // PHASE A: Scroll-driven ENTRANCE from Who We Are into Pin position
        ScrollTrigger.create({
          trigger: section,
          start: "top 85%",
          end: "top top",
          scrub: 0.5,
          onUpdate: (self) => {
          const p = self.progress;
          const state = threeStateRef.current;
          const activeGroup = activeUmbrellaSlotRef.current === "A" ? state.groupA : state.groupB;
          if (activeGroup && !gsap.isTweening(activeGroup.position)) {
            activeGroup.visible = true;
            // Smoothly glide in from the right into the center
            const startX = state.baseX + 1.2;
            activeGroup.position.x = startX + (state.baseX - startX) * p;
          }

          if (cardEl && !gsap.isTweening(cardEl)) {
            const cardP = Math.max(0, (p - 0.2) / 0.8);
            gsap.set(cardEl, {
              x: 40 * (1 - cardP),
              opacity: Math.min(1, cardP * 1.2),
            });
          }

          if (canvasMountRef.current) {
            canvasMountRef.current.style.opacity = "1";
          }
        },
        onLeave: () => {
          const state = threeStateRef.current;
          const activeGroup = activeUmbrellaSlotRef.current === "A" ? state.groupA : state.groupB;
          if (activeGroup && !gsap.isTweening(activeGroup.position)) {
            activeGroup.position.x = state.baseX;
            activeGroup.visible = true;
          }
          if (cardEl && !gsap.isTweening(cardEl)) {
            gsap.set(cardEl, { x: 0, opacity: 1 });
          }
          if (canvasMountRef.current) {
            canvasMountRef.current.style.opacity = "1";
          }
        },
        onEnterBack: () => {
          const state = threeStateRef.current;
          const activeGroup = activeUmbrellaSlotRef.current === "A" ? state.groupA : state.groupB;
          if (activeGroup && !gsap.isTweening(activeGroup.position)) {
            activeGroup.position.x = state.baseX;
            activeGroup.visible = true;
          }
          if (cardEl && !gsap.isTweening(cardEl)) {
            gsap.set(cardEl, { x: 0, opacity: 1 });
          }
          if (canvasMountRef.current) {
            canvasMountRef.current.style.opacity = "1";
          }
        },
      });

      // PHASE B: PINNED SLIDER (Cycle through all 8 categories during scroll with smooth right-to-left conveyor and hysteresis)
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=420%",
        pin: pinContainer,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const count = categoriesList.length;
          // Scale progress across the 8 categories (0 to 7)
          const rawIdx = progress * (count - 1);
          const current = activeIndexRef.current;

          // Hysteresis deadband: Require scrolling at least Â±0.62 past current to commit to next category
          let nextTarget = current;
          if (rawIdx > current + 0.62) {
            nextTarget = Math.min(count - 1, Math.round(rawIdx));
          } else if (rawIdx < current - 0.62) {
            nextTarget = Math.max(0, Math.round(rawIdx));
          }

          if (nextTarget !== current) {
            selectCategory(nextTarget);
          }

          if (canvasMountRef.current && canvasMountRef.current.style.opacity !== "1") {
            canvasMountRef.current.style.opacity = "1";
          }
        },
      });

      // PHASE C: EXIT FADE Handover to OurBrandsSection
      ScrollTrigger.create({
        trigger: section,
        start: "bottom-=80vh top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (canvasMountRef.current) {
            canvasMountRef.current.style.opacity = Math.max(0, 1 - p * 1.5).toFixed(3);
          }
        },
        onLeaveBack: () => {
          if (canvasMountRef.current) {
            canvasMountRef.current.style.opacity = "1";
          }
        },
      });
      });

      // MOBILE/TABLET: CONTINUOUS AUTO-SLIDER (No pinning)
      mm.add("(max-width: 1023px)", () => {
        if (canvasMountRef.current) {
          canvasMountRef.current.style.opacity = "1";
        }
        
        // Simple entrance animation for the card
        if (cardEl) {
          gsap.set(cardEl, { x: 0, opacity: 1 });
        }

        const interval = setInterval(() => {
          const nextTarget = (activeIndexRef.current + 1) % categoriesList.length;
          selectCategory(nextTarget);
        }, 3500); // Auto-advance every 3.5 seconds

        return () => clearInterval(interval);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [selectCategory]);

  const activeCategory: ProductCategory = categoriesList[activeIndex] || categoriesList[0];

  return (
    <section
      ref={sectionRef}
      id="product-categories"
      className="relative w-full bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white min-h-[100svh] lg:h-[520vh]"
    >
      {/* â”€â”€ PINNED 3D SHOWCASE VIEWPORT â”€â”€ */}
      <div
        ref={pinContainerRef}
        className="relative w-full min-h-[100svh] lg:h-screen lg:overflow-hidden flex flex-col justify-between bg-[#f8fafc]"
      >
        {/* Soft Ambient Background Lighting */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 55% 50%, rgba(255,255,255,0.95) 0%, rgba(241,245,249,0.85) 75%, #f8fafc 100%)",
          }}
        />

        {/* Faint Oversized Architectural Watermark */}
        <div className="absolute hidden sm:block inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden px-4">
          <span className="text-[clamp(2.5rem,8.5vw,8.5rem)] font-black text-zinc-900/[0.035] tracking-[0.1em] sm:tracking-[0.15em] uppercase whitespace-nowrap select-none text-center">
            COLLECTION
          </span>
        </div>

        {/* Precision Architectural Gridlines */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.035) 1px, transparent 1px)," +
              "linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* â”€â”€ TOP SECTION HEADER â”€â”€ */}
        <header className="relative z-20 w-full max-w-7xl mx-auto px-6 pt-16 sm:pt-18 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse transition-colors duration-500 shadow-xs flex-shrink-0"
            
            />
            <div>
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-zinc-500 font-bold block">
                02 â€” Product Categories
              </span>
              <h2 className="text-4xl sm:text-4xl font-light tracking-tight text-zinc-950 leading-tight mb-8">
                <AnimatedTextTitle text="Made for" textColor="#18181b" />{" "}
                <strong className="font-black text-black">
                  <AnimatedTextTitle text="every forecast." textColor="#09090b" delay={0.3} />
                </strong>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className="hidden md:block text-[11px] font-mono uppercase tracking-widest text-zinc-400 text-right leading-tight">
              Precision engineered architecture
            </p>
            {/* Active Category Indicator */}
            {/* <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200 bg-white/90 backdrop-blur-md shadow-xs">
              <span className="text-xs font-mono font-bold text-zinc-900">{activeCategory.id}</span>
              <span className="text-[10px] font-mono text-zinc-400">/ 08</span>
            </div> */}
          </div>
        </header>

        {/* â”€â”€ MAIN STAGE: UMBRELLA + SLIDER CARD â”€â”€ */}
        <div className="relative flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 flex items-center z-10 lg:overflow-hidden pt-12 pb-2 lg:py-0">
          {/* Dedicated Three.js WebGL Canvas */}
          <div
            ref={canvasMountRef}
            className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center transition-opacity duration-300"
          />

          {/* 2-Column Responsive Layout: Left Active Card, Right Umbrella Stage */}
          <div className="relative z-20 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-center pointer-events-none self-end sm:self-center pb-2 sm:pb-0">
            {/* â”€â”€ LEFT COLUMN: Compact Card (Tablet/Desktop) â”€â”€ */}
            <div className="hidden sm:block sm:col-span-1 lg:col-span-5 pointer-events-auto">
              <div
                ref={cardContainerRef}
                className="relative flex flex-col p-5 lg:p-6 rounded-2xl bg-white/95 border border-zinc-200/90 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.07)] backdrop-blur-2xl transition-none w-full"
              >
                {/* Meta Top Line (Hidden on Phone) */}
                <div className="hidden sm:flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs font-black text-white transition-colors duration-500 shadow-xs"
                      style={{ backgroundColor: activeCategory.theme.color }}
                    >
                      {activeCategory.id}
                    </span>
                    <span className="text-[9.5px] font-mono tracking-[0.24em] uppercase font-bold text-zinc-500">
                      {activeCategory.slug.replace(/-/g, " ")}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-800 font-bold">
                    {activeCategory.tag}
                  </span>
                </div>

                {/* Category Name */}
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 font-mono uppercase leading-tight text-left">
                  {activeCategory.name}
                </h3>

                {/* Headline */}
                <p className="text-xs font-mono uppercase tracking-wider text-[#ed2690] mt-1 mb-2 font-medium">
                  {activeCategory.headline}
                </p>

                {/* Description */}
                <p className="text-[12.5px] text-zinc-600 leading-relaxed mb-3.5 font-normal line-clamp-3">
                  {activeCategory.description}
                </p>

                {/* Key Technical Specs */}
                {/* <div className="flex flex-wrap gap-1.5 mb-4">
                  {activeCategory.specs.map((spec) => (
                    <span
                      key={spec}
                      className="text-[9.5px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-50 border border-zinc-200 text-zinc-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div> */}

                {/* High-Contrast CTA Button */}
                <div className="mt-2">
                  <InquireButton
                    href={activeCategory.link}
                    text="Explore Collection"
                    size="md"
                    variant="dark"
                    className="w-1/2 justify-between"
                  />
                </div>
              </div>
            </div>

            {/* â”€â”€ RIGHT COLUMN: Breathing Room for the 3D Umbrella â”€â”€ */}
            <div className="hidden lg:block lg:col-span-7 h-[480px]" />
          </div>
        </div>

        {/* Spacer to provide bottom padding without affecting UI layout */}
        <div className="h-10 sm:h-10 w-full flex-shrink-0 pointer-events-none" />

        {/* â”€â”€ MOBILE ONLY TITLE (Absolute Bottom) â”€â”€ */}
        <div className="absolute bottom-8 left-0 right-0 z-30 flex flex-col items-center justify-center pointer-events-none sm:hidden px-4">
          <h3 className="text-[17px] font-black tracking-widest text-zinc-900 font-mono uppercase text-center drop-shadow-sm">
            {activeCategory.name}
          </h3>
          <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#ed2690] mt-1.5 font-bold">
            {activeCategory.tag}
          </span>
        </div>

        {/* â”€â”€ SLIDE INDICATORS (DOTS) FOR MOBILE/TABLET â”€â”€ */}
        <div className="absolute bottom-2 left-0 right-0 z-30 flex justify-center items-center gap-1.5 lg:hidden">
          {categoriesList.map((_, idx) => (
            <button
              key={idx}
              onClick={() => selectCategory(idx)}
              className={`transition-all duration-500 rounded-full ${
                activeIndex === idx
                  ? "w-6 h-1.5 bg-[#ed2690]"
                  : "w-1.5 h-1.5 bg-zinc-300/80 hover:bg-zinc-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
