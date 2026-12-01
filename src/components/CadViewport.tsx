import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type {
  AssemblySummary,
  CalibrationParams,
  ModuleId,
  ModuleSpec,
} from "../data/thingbotSpecs";
import { createCadMaterials, type CadMaterialLibrary } from "../three/materials";
import { createProceduralTextures } from "../three/textures";
import {
  buildThingBotAssembly,
  MM,
  type BuiltRobotAssembly,
} from "../three/geometryBuilders";

export type CameraPreset = "iso" | "top" | "front" | "side" | "joint";

export interface CadViewportProps {
  calibration: CalibrationParams;
  modulesSpec: ModuleSpec[];
  summary: AssemblySummary;
  explodeFactor: number; // 0..1
  activeAssemblyStage: number | null; // null = full robot, 1..7 = step-by-step stage
  selectedModuleId: ModuleId | null;
  isolatedModuleId: ModuleId | null;
  cameraPreset: CameraPreset;
  cameraPresetNonce: number;
  showDimensions: boolean;
  showGuideLines: boolean;
  showLimitBox: boolean;
  xRayMode: boolean;
  onSelectModule: (id: ModuleId | null) => void;
}

interface DimensionCalloutDef {
  id: string;
  label: string;
  sublabel?: string;
  worldPos: [number, number, number];
  moduleId?: ModuleId;
}

// Pre-allocated module-scope scratch objects (zero GC in render loop)
const _targetPos = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _projVec = new THREE.Vector3();

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  iso: { pos: [26, 20, 27], target: [0, 5.2, 1.0] },
  top: { pos: [0.01, 42, 0.01], target: [0, 4.0, 0.5] },
  front: { pos: [0, 8.5, 36], target: [0, 5.5, 1.0] },
  side: { pos: [36, 8.5, 0.5], target: [0, 5.5, 0.5] },
  joint: { pos: [14.5, 6.2, 13.5], target: [5.4, 2.8, 5.2] },
};

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const CadViewport: React.FC<CadViewportProps> = ({
  calibration,
  modulesSpec,
  summary,
  explodeFactor,
  activeAssemblyStage,
  selectedModuleId,
  isolatedModuleId,
  cameraPreset,
  cameraPresetNonce,
  showDimensions,
  showGuideLines,
  showLimitBox,
  xRayMode,
  onSelectModule,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelsContainerRef = useRef<HTMLDivElement | null>(null);
  const labelElsRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const [contextLost, setContextLost] = useState(false);

  // Refs synced from props so the Three.js loop never tears down on React updates
  const stateRef = useRef({
    explodeTarget: explodeFactor,
    explodeCurrent: explodeFactor,
    activeStage: activeAssemblyStage,
    selectedId: selectedModuleId,
    isolatedId: isolatedModuleId,
    hoveredId: null as ModuleId | null,
    showDimensions,
    showGuideLines,
    showLimitBox,
    xRayMode,
    summary,
    calibration,
    onSelectModule,
  });

  stateRef.current.explodeTarget = explodeFactor;
  stateRef.current.activeStage = activeAssemblyStage;
  stateRef.current.selectedId = selectedModuleId;
  stateRef.current.isolatedId = isolatedModuleId;
  stateRef.current.showDimensions = showDimensions;
  stateRef.current.showGuideLines = showGuideLines;
  stateRef.current.showLimitBox = showLimitBox;
  stateRef.current.xRayMode = xRayMode;
  stateRef.current.summary = summary;
  stateRef.current.calibration = calibration;
  stateRef.current.onSelectModule = onSelectModule;

  // Imperative handles exposed from the WebGL setup effect
  const engineRef = useRef<{
    rebuildAssembly: (cal: CalibrationParams) => void;
    triggerCameraPreset: (preset: CameraPreset) => void;
    requestRender: () => void;
    applyMaterialStates: () => void;
  } | null>(null);

  // Dimension callouts computed from live parametric state
  const calloutDefs: DimensionCalloutDef[] = React.useMemo(() => {
    const upperY = 20 + calibration.micaThicknessMm + 46 + calibration.micaThicknessMm;
    const totalH = summary.totalHeightMm;
    return [
      {
        id: "dim-length",
        label: `Dài ${summary.totalLengthMm.toFixed(0)} mm`,
        sublabel: "Giới hạn ≤300",
        worldPos: [12.5, 1.0, 2.0],
      },
      {
        id: "dim-width",
        label: `Rộng ${summary.totalWidthMm.toFixed(0)} mm`,
        sublabel: "Phủ bì lốp",
        worldPos: [0, 0.8, 15.6],
      },
      {
        id: "dim-height",
        label: `Cao ${totalH.toFixed(1)} mm`,
        sublabel: "Gầm 18.3 mm",
        worldPos: [-12.2, totalH * MM * 0.65, -8.5],
      },
      {
        id: "dim-wheel",
        label: "Ø65.0 × 26 mm",
        sublabel: "Khớp chữ D Ø5.4/3.7",
        worldPos: [11.6, 5.2, 5.3],
        moduleId: "wheels-4x",
      },
      {
        id: "dim-dovetail",
        label: "Đuôi én 60°",
        sublabel: `Khe hở ±${calibration.fdmClearanceMm.toFixed(2)} mm`,
        worldPos: [7.6, 2.6, 5.2],
        moduleId: "motor-pod-right",
      },
      {
        id: "dim-tslot",
        label: "Mộng T-Slot M3",
        sublabel: `Mica ${calibration.micaThicknessMm.toFixed(1)} mm`,
        worldPos: [-5.2, 5.0, 6.8],
        moduleId: "vertical-ribs",
      },
      {
        id: "dim-pcb",
        label: `ThingBot ${calibration.shieldLengthMm}×${calibration.shieldWidthMm} mm`,
        sublabel: "Ray trượt chữ thập ±11 mm",
        worldPos: [0, (upperY + calibration.stackHeightMm + 12) * MM, 0],
        moduleId: "thingbot-stack",
      },
    ];
  }, [calibration, summary]);

  const calloutDefsRef = useRef<DimensionCalloutDef[]>(calloutDefs);
  calloutDefsRef.current = calloutDefs;

  // Initialize Three.js WebGL scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    const scene = new THREE.Scene();
    const bgHex = 0xe8edf3;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.0085);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.2, 260);
    camera.position.set(...CAMERA_PRESETS.iso.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Studio IBL reflections via RoomEnvironment + PMREMGenerator
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced 3-point studio lighting with warm/cool temperature contrast
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0xcbd5e1, 0.85);
    hemiLight.position.set(0, 40, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.9);
    keyLight.position.set(22, 34, 24);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 4;
    keyLight.shadow.camera.far = 90;
    const d = 22;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.75);
    rimLight.position.set(-26, 18, -22);
    scene.add(rimLight);

    // Procedural textures & PBR materials
    const textures = createProceduralTextures(renderer);
    const materials: CadMaterialLibrary = createCadMaterials(textures, isSoftwareGl);

    // Ground drafting mat (600 x 600 mm = 60 x 60 units) with crisp millimeter grid
    const floorGeo = new THREE.PlaneGeometry(60, 60);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: textures.floorGridMap,
      roughness: 0.92,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.receiveShadow = true;
    floorMesh.position.y = 0;
    scene.add(floorMesh);

    // Soft radial contact shadow plane directly beneath the robot
    const contactGeo = new THREE.PlaneGeometry(26, 28);
    contactGeo.rotateX(-Math.PI / 2);
    const contactMat = new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const contactPlane = new THREE.Mesh(contactGeo, contactMat);
    contactPlane.position.set(0, 0.02, 0.6);
    scene.add(contactPlane);

    // OrbitControls with smooth damping on GPU
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.iso.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 7;
    controls.maxDistance = 80;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.update();

    // Build initial robot assembly
    let assembly: BuiltRobotAssembly = buildThingBotAssembly(
      stateRef.current.calibration,
      materials
    );
    scene.add(assembly.root);

    // Selection outline wireframe box helper for crisp CAD part feedback
    const selectionBoxHelper = new THREE.Box3Helper(
      new THREE.Box3(),
      new THREE.Color(0x1d4ed8)
    );
    selectionBoxHelper.visible = false;
    scene.add(selectionBoxHelper);

    const hoverBoxHelper = new THREE.Box3Helper(
      new THREE.Box3(),
      new THREE.Color(0x0284c7)
    );
    hoverBoxHelper.visible = false;
    scene.add(hoverBoxHelper);

    // Scripted camera transition state (cancelled immediately on user OrbitControls 'start')
    let camTransitionActive = false;
    const camGoalPos = new THREE.Vector3(...CAMERA_PRESETS.iso.pos);
    const camGoalTarget = new THREE.Vector3(...CAMERA_PRESETS.iso.target);

    // On-demand coalesced rendering + software-GL fenceSync pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== "function") {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateProjectedLabels() {
      const s = stateRef.current;
      const w = container?.clientWidth || window.innerWidth;
      const h = container?.clientHeight || window.innerHeight;
      const defs = calloutDefsRef.current;

      for (const def of defs) {
        const el = labelElsRef.current.get(def.id);
        if (!el) continue;

        if (!s.showDimensions) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        // Offset callout if attached to a module that is exploded
        _projVec.set(def.worldPos[0], def.worldPos[1], def.worldPos[2]);
        if (def.moduleId) {
          const node = assembly.modules.get(def.moduleId);
          if (node) {
            if (!node.group.visible) {
              el.style.opacity = "0";
              continue;
            }
            _projVec.addScaledVector(node.explodeDelta, s.explodeCurrent);
          }
        }

        _projVec.project(camera);
        if (_projVec.z > 1 || _projVec.z < -1) {
          el.style.opacity = "0";
          continue;
        }
        const sx = (_projVec.x * 0.5 + 0.5) * w;
        const sy = (-_projVec.y * 0.5 + 0.5) * h;

        if (sx < 16 || sx > w - 16 || sy < 56 || sy > h - 120) {
          el.style.opacity = "0";
          continue;
        }

        el.style.opacity = "1";
        el.style.transform = `translate3d(${Math.round(sx)}px, ${Math.round(sy)}px, 0) translate(-50%, -50%)`;
      }
    }

    function updateAssemblyTransforms(dt: number): boolean {
      const s = stateRef.current;
      let stillAnimating = false;

      // Exponentially damp explode factor
      const prevExplode = s.explodeCurrent;
      if (isSoftwareGl) {
        s.explodeCurrent = s.explodeTarget;
      } else {
        s.explodeCurrent = THREE.MathUtils.damp(
          s.explodeCurrent,
          s.explodeTarget,
          8.5,
          dt
        );
        if (Math.abs(s.explodeCurrent - s.explodeTarget) < 0.0008) {
          s.explodeCurrent = s.explodeTarget;
        } else {
          stillAnimating = true;
        }
      }
      if (Math.abs(prevExplode - s.explodeCurrent) > 0.0001) {
        stillAnimating = true;
      }

      // Apply module visibility (assembly stage + isolation) & explode offsets
      assembly.modules.forEach((node) => {
        const stageVisible =
          s.activeStage === null || node.assemblyStage <= s.activeStage;
        const isoVisible =
          s.isolatedId === null || node.id === s.isolatedId;
        node.group.visible = stageVisible && isoVisible;

        // If in active assembly stage mode, highlight the newly added stage with a slight slide-in offset when exploded
        const localExplode =
          s.activeStage !== null && node.assemblyStage === s.activeStage
            ? s.explodeCurrent
            : s.activeStage !== null
            ? s.explodeCurrent * 0.25
            : s.explodeCurrent;

        _targetPos
          .copy(node.assembledPosition)
          .addScaledVector(node.explodeDelta, localExplode);
        node.group.position.copy(_targetPos);

        if (node.radialChildren) {
          for (const rc of node.radialChildren) {
            _targetPos
              .copy(rc.assembledPos)
              .addScaledVector(rc.explodeDelta, localExplode);
            rc.obj.position.copy(_targetPos);
          }
        }
      });

      // Guide lines & competition boundary box visibility
      assembly.guideLinesGroup.visible =
        s.showGuideLines && (s.explodeCurrent > 0.03 || s.activeStage !== null);
      assembly.limitBoxGroup.visible = s.showLimitBox;

      // Update CAD selection & hover bounding box highlights
      const selNode = s.selectedId ? assembly.modules.get(s.selectedId) : null;
      if (selNode && selNode.group.visible) {
        selectionBoxHelper.box.setFromObject(selNode.group);
        selectionBoxHelper.visible = true;
      } else {
        selectionBoxHelper.visible = false;
      }

      const hovNode =
        s.hoveredId && s.hoveredId !== s.selectedId
          ? assembly.modules.get(s.hoveredId)
          : null;
      if (hovNode && hovNode.group.visible) {
        hoverBoxHelper.box.setFromObject(hovNode.group);
        hoverBoxHelper.visible = true;
      } else {
        hoverBoxHelper.visible = false;
      }

      // Smoothly damp scripted camera preset transitions
      if (camTransitionActive) {
        if (isSoftwareGl) {
          camera.position.copy(camGoalPos);
          controls.target.copy(camGoalTarget);
          camTransitionActive = false;
        } else {
          const alpha = 1 - Math.exp(-7.5 * dt);
          camera.position.lerp(camGoalPos, alpha);
          controls.target.lerp(camGoalTarget, alpha);
          if (
            camera.position.distanceTo(camGoalPos) < 0.04 &&
            controls.target.distanceTo(camGoalTarget) < 0.04
          ) {
            camera.position.copy(camGoalPos);
            controls.target.copy(camGoalTarget);
            camTransitionActive = false;
          } else {
            stillAnimating = true;
          }
        }
      }

      return stillAnimating;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        renderDirty = false;

        const needsNext = updateAssemblyTransforms(dt);
        const controlsMoved = controls.update();
        renderer.render(scene, camera);
        updateProjectedLabels();

        const done = () => {
          if (disposed) return;
          renderBusy = false;
          if (renderDirty || needsNext || (!isSoftwareGl && controlsMoved)) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    // Cancel camera preset transitions immediately when user grabs OrbitControls
    const handleControlsStart = () => {
      camTransitionActive = false;
    };
    const handleControlsChange = () => {
      requestRender();
    };
    controls.addEventListener("start", handleControlsStart);
    controls.addEventListener("change", handleControlsChange);

    // Raycasting for module hover & click inspection (throttled on pointermove)
    const raycaster = new THREE.Raycaster();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    function pickModule(clientX: number, clientY: number): ModuleId | null {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);

      const hits = raycaster.intersectObjects(assembly.root.children, true);
      for (const hit of hits) {
        if (!hit.object.visible) continue;
        // Walk up to ensure parent group is visible
        let curr: THREE.Object3D | null = hit.object;
        let visible = true;
        while (curr && curr !== assembly.root) {
          if (!curr.visible) {
            visible = false;
            break;
          }
          curr = curr.parent;
        }
        if (!visible) continue;

        const modId = hit.object.userData?.moduleId as ModuleId | undefined;
        if (modId) return modId;
      }
      return null;
    }

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (dist > 6) return; // Was an orbit drag, not a click
      const picked = pickModule(e.clientX, e.clientY);
      stateRef.current.onSelectModule(picked);
      requestRender();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 45) return;
      lastHoverCheck = now;
      const picked = pickModule(e.clientX, e.clientY);
      if (picked !== stateRef.current.hoveredId) {
        stateRef.current.hoveredId = picked;
        renderer.domElement.style.cursor = picked ? "pointer" : "grab";
        requestRender();
      }
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);

    // WebGL context lost / restored resilience
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      handleContextRestored
    );

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    // Pre-compile shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Expose imperative hooks to React effect triggers
    engineRef.current = {
      rebuildAssembly: (cal: CalibrationParams) => {
        scene.remove(assembly.root);
        assembly.dispose();
        assembly = buildThingBotAssembly(cal, materials);
        scene.add(assembly.root);
        requestRender();
      },
      triggerCameraPreset: (preset: CameraPreset) => {
        const cfg = CAMERA_PRESETS[preset];
        camGoalPos.set(...cfg.pos);
        camGoalTarget.set(...cfg.target);
        camTransitionActive = true;
        requestRender();
      },
      requestRender,
      applyMaterialStates: () => {
        materials.setXRayMode(stateRef.current.xRayMode);
        requestRender();
      },
    };

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener("start", handleControlsStart);
      controls.removeEventListener("change", handleControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        handleContextRestored
      );
      assembly.dispose();
      materials.dispose();
      textures.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      engineRef.current = null;
    };
  }, []);

  // Rebuild parametric geometry when user calibrates real-world measurements
  useEffect(() => {
    engineRef.current?.rebuildAssembly(calibration);
  }, [calibration]);

  // Trigger smooth camera preset transitions
  useEffect(() => {
    if (cameraPresetNonce === 0) return;
    engineRef.current?.triggerCameraPreset(cameraPreset);
  }, [cameraPreset, cameraPresetNonce]);

  // Trigger render on explode, selection, stage, or overlay changes
  useEffect(() => {
    engineRef.current?.applyMaterialStates();
  }, [xRayMode]);

  useEffect(() => {
    engineRef.current?.requestRender();
  }, [
    explodeFactor,
    activeAssemblyStage,
    selectedModuleId,
    isolatedModuleId,
    showDimensions,
    showGuideLines,
    showLimitBox,
    modulesSpec,
  ]);

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* Dedicated isolated WebGL canvas container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Projected 2D Millimeter Dimension Callouts (Zero React state churn per frame) */}
      <div
        ref={labelsContainerRef}
        className="pointer-events-none absolute inset-0 overflow-hidden z-10"
        aria-hidden={!showDimensions}
      >
        {calloutDefs.map((def) => (
          <div
            key={def.id}
            ref={(el) => {
              if (el) labelElsRef.current.set(def.id, el);
              else labelElsRef.current.delete(def.id);
            }}
            style={{ opacity: 0 }}
            className="absolute top-0 left-0 will-change-transform transition-opacity duration-150"
          >
            <div className="px-2 py-1 rounded bg-slate-900/88 text-white border border-slate-700/80 shadow-sm whitespace-nowrap">
              <div className="text-[11px] font-semibold font-mono-tabular leading-tight">
                {def.label}
              </div>
              {def.sublabel && (
                <div className="text-[10px] text-slate-300 leading-tight">
                  {def.sublabel}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Graceful WebGL fallback */}
      {contextLost && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#e8edf3] p-6">
          <div className="max-w-md rounded-xl bg-white border border-slate-200 p-6 text-center shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Ngữ cảnh đồ họa WebGL tạm gián đoạn
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Trình duyệt đang khôi phục bộ tăng tốc 3D. Các bảng thông số chế tạo và bản vẽ BOM vẫn hoạt động bình thường.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
