import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  BOT2_MODULES,
  type Bot2ParametricConfig,
  type ModuleId,
  type SimulationState,
} from "../data/bot2ModelBSpecs";
import {
  buildBot2ModelBAssembly,
  type Bot2ModelBAssembly,
  type CollisionScanResult,
  type ScaleCheckResult,
  type SimulationReadout,
} from "../three/bot2ModelBBuilder";
import { createCadMaterials } from "../three/materials";
import { createProceduralTextures } from "../three/textures";

export type CameraPreset =
  | "iso"
  | "auger"
  | "hopper"
  | "turret"
  | "climb"
  | "top"
  | "arena";

export interface CadViewportHandle {
  exportModuleStl: (id: ModuleId) => string;
  runCollisionSuite: () => CollisionScanResult[];
  getScaleChecks: () => ScaleCheckResult[];
  startRecordingWebm: () => boolean;
  stopRecordingWebm: () => void;
}

interface CadViewportProps {
  explodeProgress: number;
  assemblyStage: number;
  selectedModuleId: ModuleId | null;
  isolateSelected: boolean;
  xrayMode: boolean;
  showEnvelope: boolean;
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  simulation: SimulationState;
  parametricConfig: Bot2ParametricConfig;
  onSelectModule: (id: ModuleId | null) => void;
  onSimTimeTick: (nextSec: number, readout: SimulationReadout) => void;
  onSimFinished: () => void;
  onRecordingChange: (recording: boolean) => void;
  onReadyDiagnostics?: (
    scales: ScaleCheckResult[],
    collisions: CollisionScanResult[]
  ) => void;
}

// 1 unit = 1 mm camera presets
const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  iso: { pos: [470, 390, 520], target: [0, 185, 10] },
  auger: { pos: [-370, 230, 260], target: [-94, 175, 76] },
  hopper: { pos: [-310, 415, 210], target: [-97, 330, 30] },
  turret: { pos: [290, 310, 290], target: [18, 200, -10] },
  climb: { pos: [410, 360, 220], target: [110, 260, 50] },
  top: { pos: [0, 820, 40], target: [0, 120, 0] },
  arena: { pos: [760, 740, 1180], target: [40, 180, 310] },
};

export const CadViewport = forwardRef<CadViewportHandle, CadViewportProps>(
  function CadViewport(
    {
      explodeProgress,
      assemblyStage,
      selectedModuleId,
      isolateSelected,
      xrayMode,
      showEnvelope,
      cameraPreset,
      cameraTrigger,
      simulation,
      parametricConfig,
      onSelectModule,
      onSimTimeTick,
      onSimFinished,
      onRecordingChange,
      onReadyDiagnostics,
    },
    ref
  ) {
    const mountRef = useRef<HTMLDivElement>(null);
    const assemblyRef = useRef<Bot2ModelBAssembly | null>(null);
    const materialsRef = useRef<ReturnType<typeof createCadMaterials> | null>(
      null
    );
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);

    const simStateRef = useRef<SimulationState>(simulation);
    simStateRef.current = simulation;

    const onSelectRef = useRef(onSelectModule);
    onSelectRef.current = onSelectModule;

    const onSimTickRef = useRef(onSimTimeTick);
    onSimTickRef.current = onSimTimeTick;

    const onSimFinishedRef = useRef(onSimFinished);
    onSimFinishedRef.current = onSimFinished;

    const onRecordingChangeRef = useRef(onRecordingChange);
    onRecordingChangeRef.current = onRecordingChange;

    const onReadyDiagRef = useRef(onReadyDiagnostics);
    onReadyDiagRef.current = onReadyDiagnostics;

    const cameraLerpRef = useRef<{
      active: boolean;
      goalPos: THREE.Vector3;
      goalTarget: THREE.Vector3;
    }>({
      active: false,
      goalPos: new THREE.Vector3(),
      goalTarget: new THREE.Vector3(),
    });

    useImperativeHandle(ref, () => ({
      exportModuleStl: (id: ModuleId) => {
        return assemblyRef.current?.exportModuleStl(id) ?? "";
      },
      runCollisionSuite: () => {
        if (!assemblyRef.current) return [];
        return [0, 25, 50, 75].map((pct) =>
          assemblyRef.current!.scanCollisions(pct)
        );
      },
      getScaleChecks: () => {
        return assemblyRef.current?.verifyScaleChecks() ?? [];
      },
      startRecordingWebm: () => {
        const canvas = rendererRef.current?.domElement;
        if (!canvas || typeof MediaRecorder === "undefined") return false;
        try {
          const stream = canvas.captureStream(30);
          const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
            ? "video/webm;codecs=vp9"
            : "video/webm";
          const recorder = new MediaRecorder(stream, { mimeType });
          recordedChunksRef.current = [];
          recorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) recordedChunksRef.current.push(ev.data);
          };
          recorder.onstop = () => {
            const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "BOT2_MAU_B_FANROC_180S_SIMULATION.webm";
            a.click();
            URL.revokeObjectURL(url);
            onRecordingChangeRef.current(false);
          };
          recorder.start(250);
          mediaRecorderRef.current = recorder;
          onRecordingChangeRef.current(true);
          return true;
        } catch {
          return false;
        }
      },
      stopRecordingWebm: () => {
        if (
          mediaRecorderRef.current &&
          mediaRecorderRef.current.state !== "inactive"
        ) {
          mediaRecorderRef.current.stop();
        }
      },
    }));

    // Initialize Three.js WebGL scene once
    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      const gl = renderer.getContext();
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      const rendererStr = debugInfo
        ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
        : "";
      const isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(rendererStr);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xeef3f8);
      scene.fog = new THREE.FogExp2(0xeef3f8, 0.00028);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 0.72;

      const camera = new THREE.PerspectiveCamera(36, width / height, 2, 7500);
      camera.position.set(...CAMERA_PRESETS.iso.pos);
      cameraRef.current = camera;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(...CAMERA_PRESETS.iso.target);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 120;
      controls.maxDistance = 2600;
      controls.maxPolarAngle = Math.PI / 2 - 0.02;
      controls.update();
      controlsRef.current = controls;

      // Studio CAD 3-point lighting scaled to millimeter world
      const hemi = new THREE.HemisphereLight(0xf8fafc, 0xcbd5e1, 0.9);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.0);
      keyLight.position.set(520, 920, 620);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(isSoftwareGl ? 1024 : 2048, isSoftwareGl ? 1024 : 2048);
      keyLight.shadow.camera.near = 100;
      keyLight.shadow.camera.far = 2600;
      const d = 820;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.85);
      fillLight.position.set(-540, 460, -480);
      scene.add(fillLight);

      // Procedural textures & PBR materials
      const textures = createProceduralTextures(renderer);
      const materials = createCadMaterials(textures, isSoftwareGl);
      materialsRef.current = materials;

      // 2400 mm × 2400 mm calibrated CAD engineering floor
      const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2400, 2400),
        new THREE.MeshStandardMaterial({
          map: textures.floorGridMap,
          roughness: 0.92,
          metalness: 0.0,
        })
      );
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.y = -0.5;
      floorMesh.receiveShadow = true;
      scene.add(floorMesh);

      // Soft contact shadow under robot at origin
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(340, 340),
        new THREE.MeshBasicMaterial({
          map: textures.contactShadowMap,
          transparent: true,
          opacity: 0.65,
          depthWrite: false,
        })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = 0.2;
      scene.add(shadowPlane);

      // Build complete 1:1 mm Model B assembly
      const assembly = buildBot2ModelBAssembly(materials);
      assemblyRef.current = assembly;
      scene.add(assembly.root);

      // Compute initial real diagnostics (scale check + 0/25/50/75% AABB collision scan)
      const scaleResults = assembly.verifyScaleChecks();
      const collisionResults = [0, 25, 50, 75].map((pct) =>
        assembly.scanCollisions(pct)
      );
      onReadyDiagRef.current?.(scaleResults, collisionResults);

      // Raycasting for click-to-select any of the 13 modules
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let pointerDownPos = { x: 0, y: 0 };

      const handlePointerDown = (ev: PointerEvent) => {
        pointerDownPos = { x: ev.clientX, y: ev.clientY };
        cameraLerpRef.current.active = false;
      };

      const handlePointerUp = (ev: PointerEvent) => {
        const dx = ev.clientX - pointerDownPos.x;
        const dy = ev.clientY - pointerDownPos.y;
        if (Math.hypot(dx, dy) > 6) return;

        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(
          Object.values(assembly.moduleGroups),
          true
        );
        const firstHit = hits.find(
          (h) => h.object.visible && h.object.userData?.moduleId
        );
        if (firstHit) {
          onSelectRef.current(firstHit.object.userData.moduleId as ModuleId);
        } else {
          onSelectRef.current(null);
        }
      };

      renderer.domElement.addEventListener("pointerdown", handlePointerDown);
      renderer.domElement.addEventListener("pointerup", handlePointerUp);

      // Resize observer
      const resizeObserver = new ResizeObserver(() => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      // Animation loop
      let rafId = 0;
      let lastTs = performance.now();
      let lastUiEmitTs = 0;
      let simTimeLocal = simStateRef.current.timeSec;

      const animate = (now: number) => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;

        // Smooth camera preset transition
        if (cameraLerpRef.current.active) {
          const alpha = 1 - Math.exp(-dt * 7.5);
          camera.position.lerp(cameraLerpRef.current.goalPos, alpha);
          controls.target.lerp(cameraLerpRef.current.goalTarget, alpha);
          if (
            camera.position.distanceTo(cameraLerpRef.current.goalPos) < 2 &&
            controls.target.distanceTo(cameraLerpRef.current.goalTarget) < 2
          ) {
            cameraLerpRef.current.active = false;
          }
        }

        // Simulation playback
        const sim = simStateRef.current;
        if (sim.playing) {
          simTimeLocal += dt * sim.speed;
          if (simTimeLocal >= 180) {
            simTimeLocal = 180;
            const readout = assembly.updateSimulationAtTime(180);
            onSimTickRef.current(180, readout);
            onSimFinishedRef.current();
          } else {
            const readout = assembly.updateSimulationAtTime(simTimeLocal);
            if (now - lastUiEmitTs > 85) {
              lastUiEmitTs = now;
              onSimTickRef.current(simTimeLocal, readout);
            }
          }
        } else {
          if (Math.abs(simTimeLocal - sim.timeSec) > 0.001) {
            simTimeLocal = sim.timeSec;
            const readout = assembly.updateSimulationAtTime(simTimeLocal);
            onSimTickRef.current(simTimeLocal, readout);
          }
        }

        // Sync contact shadow position with robot floor footprint
        shadowPlane.position.x = assembly.robotRoot.position.x;
        shadowPlane.position.z = assembly.robotRoot.position.z;
        shadowPlane.material.opacity = Math.max(
          0.12,
          0.65 - assembly.robotRoot.position.y * 0.0035
        );

        controls.update();
        renderer.render(scene, camera);
      };

      rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
        renderer.domElement.removeEventListener("pointerup", handlePointerUp);
        controls.dispose();
        assembly.dispose();
        materials.dispose();
        textures.dispose();
        floorMesh.geometry.dispose();
        (floorMesh.material as THREE.Material).dispose();
        shadowPlane.geometry.dispose();
        (shadowPlane.material as THREE.Material).dispose();
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
      };
    }, []);

    // Sync explode progress
    useEffect(() => {
      assemblyRef.current?.setExplodeProgress(explodeProgress);
    }, [explodeProgress]);

    // Sync assembly stage
    useEffect(() => {
      assemblyRef.current?.setAssemblyStage(assemblyStage);
    }, [assemblyStage]);

    // Sync selected module & isolate mode
    useEffect(() => {
      assemblyRef.current?.setSelectedModule(selectedModuleId, isolateSelected);
    }, [selectedModuleId, isolateSelected]);

    // Sync X-ray mode
    useEffect(() => {
      materialsRef.current?.setXRayMode(xrayMode);
    }, [xrayMode]);

    // Sync R01 envelope & arena visibility
    useEffect(() => {
      assemblyRef.current?.setEnvelopeVisible(showEnvelope);
    }, [showEnvelope]);

    useEffect(() => {
      assemblyRef.current?.setArenaVisible(simulation.showArena);
    }, [simulation.showArena]);

    // Sync Lệnh 02 parametric configuration (12 adjustable parts & T4 climb switch)
    useEffect(() => {
      if (!assemblyRef.current) return;
      assemblyRef.current.setParametricConfig(parametricConfig);
      if (!simStateRef.current.playing) {
        const readout = assemblyRef.current.updateSimulationAtTime(
          simStateRef.current.timeSec
        );
        onSimTickRef.current(simStateRef.current.timeSec, readout);
      }
    }, [parametricConfig]);

    // Trigger smooth camera preset change
    useEffect(() => {
      if (cameraTrigger === 0) return;
      const preset = CAMERA_PRESETS[cameraPreset];
      if (!preset) return;
      cameraLerpRef.current.goalPos.set(...preset.pos);
      cameraLerpRef.current.goalTarget.set(...preset.target);
      cameraLerpRef.current.active = true;
    }, [cameraPreset, cameraTrigger]);

    // Selected module quick floating HUD card (solid surface, zero backdrop-filter)
    const selectedSpec = selectedModuleId
      ? BOT2_MODULES.find((m) => m.id === selectedModuleId)
      : null;

    return (
      <div className="relative h-full w-full overflow-hidden bg-[#eef3f8]">
        <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

        {selectedSpec && (
          <div className="pointer-events-auto absolute top-16 left-4 z-10 w-84 rounded-lg border border-slate-300 bg-white p-3.5 shadow-md">
            <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-2">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-semibold text-cyan-800">
                  <span>{selectedSpec.code}</span>
                  <span>·</span>
                  <span>[{selectedSpec.b24Codes.join(", ")}]</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      selectedSpec.measureStatus.startsWith("ĐÃ CHỐT")
                        ? "bg-emerald-100 text-emerald-900"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {selectedSpec.measureStatus}
                  </span>
                </div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {selectedSpec.name}
                </div>
              </div>
              <button
                onClick={() => onSelectModule(null)}
                className="rounded px-1.5 py-0.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                title="Đóng chọn mảnh"
              >
                ✕
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 font-mono text-[11px]">
              <div className="rounded bg-slate-50 p-1.5">
                <div className="text-slate-500">Kích thước</div>
                <div className="font-semibold text-slate-900">
                  {selectedSpec.dimensionsMm.length}×{selectedSpec.dimensionsMm.width}×
                  {selectedSpec.dimensionsMm.height}
                </div>
              </div>
              <div className="rounded bg-slate-50 p-1.5">
                <div className="text-slate-500">Độ dày</div>
                <div className="font-semibold text-slate-900">
                  {selectedSpec.thicknessMm}
                </div>
              </div>
              <div className="rounded bg-slate-50 p-1.5">
                <div className="text-slate-500">Khối lượng</div>
                <div className="font-semibold text-slate-900">
                  {selectedSpec.massGrams} g
                </div>
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              <span className="font-semibold text-slate-800">Khớp nối: </span>
              {selectedSpec.jointMechanism}
            </p>
            <div className="mt-1.5 font-mono text-[11px] text-slate-500">
              Ốc/Bu-lông: {selectedSpec.fasteners}
            </div>
          </div>
        )}
      </div>
    );
  }
);
