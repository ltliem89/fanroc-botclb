import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ARM_LEN_MM,
  TRENCH_SPECS,
  type RobotPose,
} from '../data/robotSpec';
import {
  buildRobotAssembly,
  sampleScrewPositionLocal,
  TURRET_AXIS_THREE,
  type CollisionAndScaleReport,
  type RobotAssemblyHandle,
} from '../three/buildRobot';
import {
  sampleChuteRoll,
  simulateChuteRoll,
  specToThreePos,
  type ChuteRollResult,
} from '../three/chutePhysics';
import { createRobotMaterials } from '../three/materials';
import { exportObject3DToSTL } from '../utils/exporters';

/**
 * Telemetry mô phỏng trận 180 s — Mẫu B (§B.5). Robot 100đ (10 cam + 2 R1 + 2 R2 + cờ);
 * trận dự kiến = robot 100đ + đồng minh 120đ = 220đ (hoãn leo, ×1,00 — Lệnh 03);
 * 242đ (×1,10) chỉ là dự phòng khi T4 ĐẠT + ông chủ quyết lại.
 */
export interface SimTelemetry {
  timeSec: number;
  totalSec: number;
  phaseLabel: string;
  activeStepLabel: string;
  score: number;
  matchScore: number;
  flagPlanted: boolean;
  ballsScored: number;
  r1Count: number;
  r2Count: number;
  fireCount: number;
  trayCount: number;
  screwStoppedByFullTray: boolean;
  tcsReading: '—' | 'cam' | 'xanh' | 'đang đọc';
  flapDir: '—' | 'trái' | 'phải';
  climbState: 'chưa leo' | 'hoãn leo';
  interlockOk: boolean;
}

export interface RobotViewportHandle {
  exportPartSTL: (partId: string) => string | null;
  getCollisionAndScaleReport: () => CollisionAndScaleReport | null;
  toggleRecording: () => boolean;
}

export interface RobotViewportProps {
  pose: RobotPose;
  explodePercent: number;
  showDimensions: boolean;
  showGrid: boolean;
  micaWireframe: boolean;
  autoRotate: boolean;
  selectedPartId: string | null;
  highlightedPartIds: string[] | null;
  resetSignal: number;
  simMode: boolean;
  simPlaying: boolean;
  simSpeed: 0.5 | 1 | 2;
  simResetSignal: number;
  t8TestMode: boolean;
  onSelectPart: (partId: string | null) => void;
  onSimTelemetry?: (telemetry: SimTelemetry) => void;
  onRecordingChange?: (recording: boolean) => void;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL));
      if (/SwiftShader|llvmpipe|Software|Mesa|Microsoft Basic/i.test(rendererStr)) {
        return true;
      }
    }
    return false;
  } catch {
    return true;
  }
}

const DEFAULT_CAM_POS = new THREE.Vector3(-590, 445, -650);
const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 210, -25);

const SIM_CAM_POS = new THREE.Vector3(-700, 520, -680);
const SIM_CAM_TARGET = new THREE.Vector3(20, 165, -155);

/** Lỗ cờ: spec Y=-204,5, miệng Z=160 → three z=-344,5. */
const PEAK_HOLE_Z_THREE = -140 - TRENCH_SPECS.PEAK.frontDistMm;

/** Điểm chờ lấy bóng/cờ: spec (140,−188,5,200) → three (0,200,−328,5). */
const WAIT_POINT = new THREE.Vector3(0, 200, -328.5);

const ZONE_SCORE: Record<'fire' | 'R1' | 'R2', number> = {
  fire: 5,
  R1: TRENCH_SPECS.R1.score,
  R2: TRENCH_SPECS.R2.score,
};

/** Góc tay (yaw, elev) theo tư thế — tay cứng 350 mm, trục tháp (140,140,318).
 * Cất elev −59,0° (không phải −58°): −58° cho bao 301,1 mm — VI PHẠM R01 1,1 mm;
 * −59,5° đáy cốc chạm sàn −1,07 mm ở trục 318 (Lệnh 03, hiệu chỉnh Lệnh 04). */
const POSE_ANGLES: Record<RobotPose, { yawDeg: number; elevDeg: number }> = {
  stowed: { yawDeg: 45, elevDeg: -59.0 },
  exploded: { yawDeg: 45, elevDeg: -59.0 },
  flag: { yawDeg: 0, elevDeg: -19.8 },
  reach_r2: { yawDeg: 0, elevDeg: -40.0 },
};

/** Góc đặt bóng theo vùng (yaw 0°): lửa −53,7° · R1 −55,0° · R2 −40,0°.
 * R1 −55,0° (thật −55,02° = atan(293/205); Lệnh 04 — cũ −53,9° sai 1,1°): cốc cách
 * tâm bóng 7,6 mm (tới gần nhất), thả rơi 6,3 mm < 13,8 mm nên đặt được. Góc cũ
 * −53,9° cho 10,28 mm / rơi 10,2 mm — ghi chú cũ ghi "7,6 mm" ở góc đó là SAI.
 * Lửa −53,7°: thả rơi 15,9 mm xuống sàn — CHƯA CÓ giới hạn rơi cho Vùng lửa. */
const PLACE_ELEV: Record<'fire' | 'R1' | 'R2', number> = {
  fire: -53.7,
  R1: -55.0,
  R2: -40.0,
};

/**
 * Lịch bóng 14 bóng (§B.5, nhịp 4,5 s/bóng — vít tải 133,3 rpm, 3 s/bóng qua ống):
 * Lượt 1 (10–35 s): 4 cam → lửa · Lượt 2 (35–75 s): 3 cam + 1 xanh R1 ·
 * Lượt 3 (75–120 s): 3 cam + 1 xanh R1 · Lượt 4 (120–160 s): 2 xanh R2 + cờ ·
 * 160–180 s: lượt bóng bổ sung / kết thúc sớm (leo HOÃN, O-3 — nhánh 220đ).
 */
const BALL_SCHEDULE: { start: number; zone: 'fire' | 'R1' | 'R2' }[] = [
  { start: 10, zone: 'fire' },
  { start: 14.5, zone: 'fire' },
  { start: 19, zone: 'fire' },
  { start: 23.5, zone: 'fire' },
  { start: 36, zone: 'fire' },
  { start: 40.5, zone: 'fire' },
  { start: 45, zone: 'fire' },
  { start: 49.5, zone: 'R1' },
  { start: 76, zone: 'fire' },
  { start: 80.5, zone: 'fire' },
  { start: 85, zone: 'fire' },
  { start: 89.5, zone: 'R1' },
  { start: 122, zone: 'R2' },
  { start: 126.5, zone: 'R2' },
];

/** Chu trình 1 bóng (11 s): hút 1,5 · vít 3,0 · đọc 0,5 · khay 1,0 · máng 1,5 · gắp 1,0 · mang 2,0 · đặt 0,5. */
function ballStageAt(t: number, start: number): { stage: string; u: number } {
  const dt = t - start;
  if (dt < 0) return { stage: 'floor', u: 0 };
  if (dt < 1.5) return { stage: 'intake', u: dt / 1.5 };
  if (dt < 4.5) return { stage: 'screw', u: (dt - 1.5) / 3 };
  if (dt < 5) return { stage: 'reading', u: (dt - 4.5) / 0.5 };
  if (dt < 6) return { stage: 'staging', u: (dt - 5) / 1 };
  if (dt < 7.5) return { stage: 'chute', u: (dt - 6) / 1.5 };
  if (dt < 8.5) return { stage: 'pick', u: (dt - 7.5) / 1 };
  if (dt < 10.5) return { stage: 'carry', u: (dt - 8.5) / 2 };
  if (dt < 11) return { stage: 'place', u: (dt - 10.5) / 0.5 };
  return { stage: 'scored', u: 1 };
}

/** Vị trí nghỉ của bóng đã ghi điểm (three.js, mm). */
function restPosition(zone: 'fire' | 'R1' | 'R2', slot: number): THREE.Vector3 {
  if (zone === 'R1') {
    return new THREE.Vector3(-20 + slot * 40, TRENCH_SPECS.R1.ballCenterZ, -140 - TRENCH_SPECS.R1.frontDistMm);
  }
  if (zone === 'R2') {
    return new THREE.Vector3(-20 + slot * 40, TRENCH_SPECS.R2.ballCenterZ, -140 - TRENCH_SPECS.R2.frontDistMm);
  }
  const fx = [-120, -90, -60, -30, 30, 60, 90, 120, 150, -150][slot % 10];
  return new THREE.Vector3(fx, 20, -170);
}

export const RobotViewport = forwardRef<RobotViewportHandle, RobotViewportProps>(
  function RobotViewport(
    {
      pose,
      explodePercent,
      showDimensions,
      showGrid,
      micaWireframe,
      autoRotate,
      selectedPartId,
      highlightedPartIds,
      resetSignal,
      simMode,
      simPlaying,
      simSpeed,
      simResetSignal,
      t8TestMode,
      onSelectPart,
      onSimTelemetry,
      onRecordingChange,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement>(null);
    const assemblyRef = useRef<RobotAssemblyHandle | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);
    const isRecordingRef = useRef(false);

    const stateRef = useRef({
      pose,
      explodePercent,
      showDimensions,
      showGrid,
      micaWireframe,
      autoRotate,
      selectedPartId,
      highlightedPartIds,
      simMode,
      simPlaying,
      simSpeed,
      t8TestMode,
    });

    stateRef.current = {
      pose,
      explodePercent,
      showDimensions,
      showGrid,
      micaWireframe,
      autoRotate,
      selectedPartId,
      highlightedPartIds,
      simMode,
      simPlaying,
      simSpeed,
      t8TestMode,
    };

    const onSelectPartRef = useRef(onSelectPart);
    onSelectPartRef.current = onSelectPart;
    const onSimTelemetryRef = useRef(onSimTelemetry);
    onSimTelemetryRef.current = onSimTelemetry;
    const onRecordingChangeRef = useRef(onRecordingChange);
    onRecordingChangeRef.current = onRecordingChange;

    const resetTriggerRef = useRef(0);
    const simTimeRef = useRef(0);
    const t8TimeRef = useRef(0);
    /** Quỹ đạo lăn vật lý của từng bóng trên máng (chutePhysics.ts) — tính 1 lần
     *  cho mỗi bóng (nhiễu nhỏ cố định theo chỉ số bóng) rồi lấy mẫu theo thời gian
     *  chặng máng; quỹ đạo chỉ phụ thuộc chỉ số bóng nên không cần xóa khi replay. */
    const chuteTrajRef = useRef(new Map<number, ChuteRollResult>());
    const simResetCounterRef = useRef(simResetSignal);
    const prevSimModeRef = useRef(simMode);
    const prevT8TestModeRef = useRef(t8TestMode);

    useEffect(() => {
      if (resetSignal > 0) resetTriggerRef.current += 1;
    }, [resetSignal]);

    useEffect(() => {
      if (simResetSignal !== simResetCounterRef.current) {
        simResetCounterRef.current = simResetSignal;
        simTimeRef.current = 0;
        t8TimeRef.current = 0;
      }
    }, [simResetSignal]);

    useEffect(() => {
      if (t8TestMode !== prevT8TestModeRef.current) {
        prevT8TestModeRef.current = t8TestMode;
        t8TimeRef.current = 0;
        resetTriggerRef.current += 1;
      }
    }, [t8TestMode]);

    useEffect(() => {
      if (simMode !== prevSimModeRef.current) {
        prevSimModeRef.current = simMode;
        if (simMode) simTimeRef.current = 0;
        resetTriggerRef.current += 1;
      }
    }, [simMode]);

    useImperativeHandle(
      ref,
      () => ({
        exportPartSTL: (partId: string) => {
          const assembly = assemblyRef.current;
          if (!assembly) return null;
          const node = assembly.parts.get(partId);
          if (!node) return null;
          return exportObject3DToSTL(node.group);
        },
        getCollisionAndScaleReport: () => {
          const assembly = assemblyRef.current;
          if (!assembly) return null;
          return assembly.runCollisionAndScaleAudit();
        },
        toggleRecording: () => {
          const renderer = rendererRef.current;
          if (!renderer) return false;
          if (isRecordingRef.current && mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            isRecordingRef.current = false;
            onRecordingChangeRef.current?.(false);
            return false;
          }
          try {
            const stream = renderer.domElement.captureStream(30);
            const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
              ? 'video/webm;codecs=vp9'
              : 'video/webm';
            const recorder = new MediaRecorder(stream, { mimeType: mime });
            recordedChunksRef.current = [];
            recorder.ondataavailable = (ev) => {
              if (ev.data.size > 0) recordedChunksRef.current.push(ev.data);
            };
            recorder.onstop = () => {
              const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `bot2-mau-b-vong2-${Date.now()}.webm`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            };
            recorder.start(200);
            mediaRecorderRef.current = recorder;
            isRecordingRef.current = true;
            onRecordingChangeRef.current?.(true);
            return true;
          } catch {
            isRecordingRef.current = false;
            onRecordingChangeRef.current?.(false);
            return false;
          }
        },
      }),
      []
    );

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const isSoftwareGl = detectSoftwareWebGL();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xeef1f5);
      scene.fog = new THREE.FogExp2(0xeef1f5, 0.00024);

      const camera = new THREE.PerspectiveCamera(38, width / height, 5, 8000);
      camera.position.copy(DEFAULT_CAM_POS);
      camera.layers.enable(0);
      camera.layers.enable(1);

      const renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
        preserveDrawingBuffer: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      const envRT = pmremGenerator.fromScene(envScene, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.65;
      envScene.dispose();
      pmremGenerator.dispose();

      const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0xcbd5e1, 0.72);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfffcf5, 1.55);
      keyLight.position.set(580, 960, -540);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(2048, 2048);
        keyLight.shadow.camera.near = 50;
        keyLight.shadow.camera.far = 3200;
        const d = 620;
        keyLight.shadow.camera.left = -d;
        keyLight.shadow.camera.right = d;
        keyLight.shadow.camera.top = d;
        keyLight.shadow.camera.bottom = -d;
        keyLight.shadow.bias = -0.0005;
      }
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.58);
      fillLight.position.set(-640, 480, 520);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 0.42);
      rimLight.position.set(160, 420, 740);
      scene.add(rimLight);

      const floorGeo = new THREE.PlaneGeometry(5000, 5000);
      floorGeo.rotateX(-Math.PI / 2);
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0xe6ebf0,
        roughness: 0.92,
        metalness: 0.0,
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.receiveShadow = true;
      scene.add(floor);

      const grid = new THREE.GridHelper(1600, 32, 0xb8c4d2, 0xd4dde7);
      grid.position.y = 0.8;
      scene.add(grid);

      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const mats = createRobotMaterials(maxAniso, isSoftwareGl);
      const assembly = buildRobotAssembly(mats);
      assemblyRef.current = assembly;
      scene.add(assembly.root);

      const shadowPlaneGeo = new THREE.PlaneGeometry(420, 440);
      shadowPlaneGeo.rotateX(-Math.PI / 2);
      const contactShadowMesh = new THREE.Mesh(shadowPlaneGeo, mats.contactShadow);
      contactShadowMesh.position.set(0, 0.4, 0);
      scene.add(contactShadowMesh);

      const highlightGroup = new THREE.Group();
      scene.add(highlightGroup);
      const highlightMat = new THREE.LineBasicMaterial({
        color: 0x0284c7,
        depthTest: false,
        transparent: true,
        opacity: 0.92,
      });
      const stepHighlightMat = new THREE.LineBasicMaterial({
        color: 0xea580c,
        depthTest: false,
        transparent: true,
        opacity: 0.85,
      });

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(DEFAULT_CAM_TARGET);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;
      controls.minDistance = 240;
      controls.maxDistance = 2800;
      controls.maxPolarAngle = Math.PI * 0.495;
      controls.autoRotateSpeed = 0.85;
      controls.update();

      const raycaster = new THREE.Raycaster();
      raycaster.layers.set(1);
      const pointer = new THREE.Vector2();
      let pointerDownPos = { x: 0, y: 0 };

      const onPointerDown = (e: PointerEvent) => {
        pointerDownPos = { x: e.clientX, y: e.clientY };
      };
      const onPointerUp = (e: PointerEvent) => {
        const dx = e.clientX - pointerDownPos.x;
        const dy = e.clientY - pointerDownPos.y;
        if (dx * dx + dy * dy > 25) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(assembly.interactableMeshes, false);
        if (hits.length > 0) {
          const partId = hits[0].object.userData.partId as string | undefined;
          onSelectPartRef.current(partId ?? null);
        } else {
          onSelectPartRef.current(null);
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (isSoftwareGl) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(assembly.interactableMeshes, false);
        renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);
      renderer.domElement.addEventListener('pointermove', onPointerMove);

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(container);

      let curExplode = 0;
      let curYawDeg = 45;
      let curElevDeg = -59.0;
      let curChute1 = Math.PI / 2;
      let curChute2 = -Math.PI;
      let curFlagArmRad = Math.PI / 2;
      let curFlapRad = 0;
      let curHookRad = 0;
      let handledResetCount = 0;
      let lastTelemetryPush = 0;
      let lastTcsReading: '—' | 'cam' | 'xanh' = '—';

      const tmpVec = new THREE.Vector3();
      const tmpPos = new THREE.Vector3();
      const tmpPos2 = new THREE.Vector3();
      const clock = new THREE.Clock();
      let rafId = 0;
      let timerId: number | null = null;
      let disposed = false;

      let lastSelectionKey = '';
      const rebuildHighlightBoxes = (selId: string | null, hlIds: string[] | null) => {
        while (highlightGroup.children.length > 0) {
          const child = highlightGroup.children[0] as THREE.LineSegments;
          child.geometry.dispose();
          highlightGroup.remove(child);
        }
        const idsToHighlight: { id: string; mat: THREE.LineBasicMaterial }[] = [];
        if (hlIds && hlIds.length > 0) {
          for (const id of hlIds) idsToHighlight.push({ id, mat: stepHighlightMat });
        }
        if (selId) {
          idsToHighlight.push({ id: selId, mat: highlightMat });
        }
        for (const item of idsToHighlight) {
          const node = assembly.parts.get(item.id);
          if (!node) continue;
          const box = new THREE.Box3().setFromObject(node.group);
          if (box.isEmpty()) continue;
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);
          const bGeo = new THREE.BoxGeometry(size.x + 4, size.y + 4, size.z + 4);
          const edges = new THREE.EdgesGeometry(bGeo);
          bGeo.dispose();
          const seg = new THREE.LineSegments(edges, item.mat);
          seg.position.copy(center);
          seg.renderOrder = 30;
          highlightGroup.add(seg);
        }
      };

      /** Vị trí đầu cốc (three.js) từ góc yaw/elev — tay cứng 350 mm, trục (0,318,0). */
      const cupTipAt = (yawDeg: number, elevDeg: number, out: THREE.Vector3): THREE.Vector3 => {
        const yaw = THREE.MathUtils.degToRad(yawDeg);
        const elev = THREE.MathUtils.degToRad(elevDeg);
        return out.set(
          -ARM_LEN_MM * Math.sin(yaw) * Math.cos(elev),
          TURRET_AXIS_THREE.y + ARM_LEN_MM * Math.sin(elev),
          -ARM_LEN_MM * Math.cos(yaw) * Math.cos(elev)
        );
      };

      /** Quỹ đạo lăn vật lý của 1 bóng trên máng (Lệnh 04) — tính 1 lần rồi cache.
       * Nhiễu nhỏ cố định theo chỉ số bóng (vận tốc ban đầu 0,01–0,02 m/s, lệch
       * ngang ±1,5 mm) để các bóng không lăn trùng đường nhau; vẫn trong dải an
       * toàn của thử Monte Carlo 50 lần (hở mép nhỏ nhất 3,5 mm). */
      const getChuteTrajectory = (idx: number): ChuteRollResult => {
        const cached = chuteTrajRef.current.get(idx);
        if (cached) return cached;
        const traj = simulateChuteRoll({
          initialSpeedMps: 0.01 + 0.01 * Math.abs(Math.sin(idx * 2.3)),
          lateralOffsetMm: ((idx % 3) - 1) * 1.5,
        });
        chuteTrajRef.current.set(idx, traj);
        return traj;
      };

      const renderFrame = () => {
        if (disposed) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const s = stateRef.current;

        if (resetTriggerRef.current !== handledResetCount) {
          handledResetCount = resetTriggerRef.current;
          if (s.simMode) {
            camera.position.copy(SIM_CAM_POS);
            controls.target.copy(SIM_CAM_TARGET);
          } else {
            camera.position.copy(DEFAULT_CAM_POS);
            controls.target.copy(DEFAULT_CAM_TARGET);
          }
          controls.update();
        }

        grid.visible = s.showGrid;
        assembly.dimensionsGroup.visible = s.showDimensions && !s.simMode;
        assembly.arenaGroup.visible = s.simMode;
        assembly.simBallsGroup.visible = s.simMode;
        assembly.staticDemoBallsGroup.visible = !s.simMode && curExplode < 0.08;
        controls.autoRotate = s.autoRotate && !isSoftwareGl && !s.simMode;

        const targetMicaMat = s.micaWireframe ? mats.micaWire : mats.mica;
        for (const m of assembly.micaMeshes) {
          if (m.material !== targetMicaMat) m.material = targetMicaMat;
        }

        const targetExplode = s.simMode ? 0 : s.explodePercent / 100;
        const damp = 1 - Math.exp(-8 * dt);
        curExplode += (targetExplode - curExplode) * damp;

        // Mục tiêu mặc định (tư thế xem tĩnh)
        let targetYawDeg = POSE_ANGLES[s.pose].yawDeg;
        let targetElevDeg = POSE_ANGLES[s.pose].elevDeg;
        let flagState: 'holster' | 'presented' | 'carried' | 'planted' = 'holster';
        let rollerSpeed = 0;
        let screwSpeed = 0;
        let wheelSpeed = 0;
        let tcsActive = false;
        let targetChute1 = Math.PI / 2;
        let targetChute2 = -Math.PI;
        let targetFlagArmRad = Math.PI / 2;
        let targetFlapRad = 0;
        let targetHookRad = 0;
        let climbState: SimTelemetry['climbState'] = 'chưa leo';

        if (!s.simMode) {
          if (s.pose === 'flag') {
            flagState = 'carried';
            targetFlagArmRad = 0; // Giá cờ đã mở ra điểm chờ
          }
          if (s.pose !== 'exploded' && curExplode < 0.05) {
            rollerSpeed = 2.6;
            screwSpeed = 2.0;
          }
        } else {
          // =================================================================
          // MÔ PHỎNG TRẬN 180 s — Mẫu B (§B.5, cao độ CAD TiFa)
          // =================================================================
          if (s.simPlaying) {
            if (s.t8TestMode) {
              t8TimeRef.current = Math.min(16, t8TimeRef.current + dt * s.simSpeed);
            } else {
              simTimeRef.current = Math.min(180, simTimeRef.current + dt * s.simSpeed);
            }
          }
          const t = s.t8TestMode ? t8TimeRef.current : simTimeRef.current;

          let phaseLabel = 'Thiết lập (0–10 s)';
          let activeStepLabel = 'Tư thế cất ≤300 mm, cờ nạp sẵn ở giá giữ B15, chưa mang bóng';
          let flagPlanted = false;
          let trayCount = 0;
          let r1Count = 0;
          let r2Count = 0;
          let fireCount = 0;
          let flapDir: SimTelemetry['flapDir'] = '—';
          let tcsReading: SimTelemetry['tcsReading'] = lastTcsReading;

          // Tư thế tay mặc định trong trận: chờ ở điểm chờ (yaw 0°, elev −19,8°)
          targetYawDeg = 0;
          targetElevDeg = -19.8;

          if (s.t8TestMode) {
            // --- THỬ T8 (16 s): dừng vít giữa chừng, 0 bóng tụt quá 45 mm ---
            phaseLabel = 'Thử T8 — dừng vít giữa chừng (0–16 s)';
            climbState = 'hoãn leo';
            targetYawDeg = 45;
            targetElevDeg = -59.0;
            if (t < 3) {
              activeStepLabel = 'Vít tải nâng 3 bóng lên giữa ống (u=0,30 / 0,50 / 0,70) — 133,3 rpm';
            } else if (t < 13) {
              activeStepLabel = 'VÍT DỪNG 10 s — lá một chiều PETG giữ bóng, 0 bóng tụt quá 45 mm (tụt tối đa 22,5 mm)';
            } else {
              activeStepLabel = 'Vít chạy lại — 3 bóng tiếp tục lên khay, 0 bóng tụt';
            }
          } else if (t < 10) {
            targetYawDeg = 45;
            targetElevDeg = -59.0;
            wheelSpeed = t > 4 ? 1.5 : 0;
            if (t > 4) activeStepLabel = 'Di chuyển tới vạch xuất phát · Bánh M1/M2 chạy';
          } else if (t < 35) {
            phaseLabel = 'Lượt 1/4 · 4 bóng Cam → Vùng lửa (10–35 s)';
          } else if (t < 75) {
            phaseLabel = 'Lượt 2/4 · 3 Cam + 1 Xanh R1 (35–75 s)';
          } else if (t < 120) {
            phaseLabel = 'Lượt 3/4 · 3 Cam + 1 Xanh R1 (75–120 s)';
          } else if (t < 160) {
            phaseLabel = 'Lượt 4/4 · 2 Xanh R2 + cắm cờ (120–160 s)';
          } else {
            // Leo HOÃN (Lệnh 03, O-3): 20 s cuối là lượt bóng bổ sung / kết thúc sớm.
            // Móc/tời giữ nhãn CHƯA CHỨNG MINH, robot KHÔNG nâng lên, không claimed T4.
            phaseLabel = 'Lượt bóng bổ sung / kết thúc sớm (160–180 s)';
            climbState = 'hoãn leo';
            targetYawDeg = 0;
            targetElevDeg = -19.8;
            activeStepLabel = 'Leo HOÃN (O-3): móc/tời CHƯA CHỨNG MINH — 20 s cuối lượt bóng bổ sung hoặc kết thúc sớm, điểm trận 220đ (×1,00).';
          }

          // --- Cờ (lượt 4): giá giữ gập đưa cờ ra điểm chờ 136–140 s, gắp, cắm 150–152 s
          if (t >= 136 && t < 140) {
            flagState = 'presented';
            targetFlagArmRad = 0; // Tay bình hành B15 mở ra điểm chờ
            activeStepLabel = 'Giá giữ cờ B15 gập ra — đưa cờ tới điểm chờ (140,−188,5,200)';
          } else if (t >= 140 && t < 150) {
            flagState = 'carried';
            activeStepLabel = 'Cốc Ø60 kẹp giữa cột cờ (tâm cốc 188,5 mm ngoài mặt trước, biên R01 1,5 mm)';
          } else if (t >= 150) {
            flagState = 'planted';
            flagPlanted = true;
            activeStepLabel = 'Cờ cắm vào lỗ Ø45 sâu 30 mm (đế Z=130, đỉnh Z=270) — +20đ';
          }

          // --- Bóng: chu trình 11 s/bóng, nhịp 4,5 s
          const slotOffsets: Record<'fire' | 'R1' | 'R2', number> = { fire: 0, R1: 0, R2: 0 };
          const screwBase = assembly.parts.get('B05')!.basePos;
          let activeCarryZone: 'fire' | 'R1' | 'R2' | null = null;
          let activeCarryU = 0;

          assembly.simBalls.forEach((b, idx) => {
            const sched = BALL_SCHEDULE[idx];
            const { stage, u } = ballStageAt(t, sched.start);
            const kSlot = slotOffsets[sched.zone]++;
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const floorPos = tmpPos.set(-220 + col * 45, 20, -70 - row * 45);

            if (s.t8TestMode) {
              // Thử T8: 3 bóng giữa ống (u=0,30 / 0,50 / 0,70); 0–3 s nâng lên, 3–13 s
              // vít DỪNG (bóng tụt 0,075 trong 0,5 s đầu rồi lá một chiều giữ), 13–16 s
              // vít chạy lại. 11 bóng còn lại đậu ở sàn.
              if (idx < 3) {
                const uPark = [0.3, 0.5, 0.7][idx];
                let uu = uPark;
                if (t < 3) uu = (uPark / 3) * t;
                else if (t < 13) uu = uPark - 0.075 * Math.min(1, (t - 3) / 0.5);
                else uu = uPark - 0.075 + ((t - 13) / 3) * 0.075;
                screwSpeed = t < 3 || t >= 13 ? 13.96 : 0;
                sampleScrewPositionLocal(THREE.MathUtils.clamp(uu, 0, 1), tmpPos2);
                b.mesh.position.set(
                  screwBase.x + tmpPos2.x,
                  screwBase.y + tmpPos2.y,
                  screwBase.z + tmpPos2.z
                );
              } else {
                b.mesh.position.copy(floorPos);
              }
              return;
            }

            if (stage === 'floor') {
              b.mesh.position.copy(floorPos);
            } else if (stage === 'intake') {
              rollerSpeed = 6.5;
              wheelSpeed = 0.8;
              b.mesh.position.lerpVectors(floorPos, tmpPos2.set(-126, 20, -40), u);
              activeStepLabel = `Hút hông B07 (con lăn cao su, khe ~5 mm) — bóng #${idx + 1} (${b.color === 'blue' ? 'Xanh' : 'Cam'}) vào cửa vít`;
            } else if (stage === 'screw') {
              screwSpeed = 13.96; // 133,3 rpm — đúng ngưỡng K-B2 (≤3 s/bóng)
              sampleScrewPositionLocal(u, tmpPos2);
              b.mesh.position.set(
                screwBase.x + tmpPos2.x,
                screwBase.y + tmpPos2.y,
                screwBase.z + tmpPos2.z
              );
              activeStepLabel = `Vít tải Ø50/ống Ø56 nâng bóng #${idx + 1} — 6,67 vòng, 133,3 rpm; lá một chiều giữ bóng khi dừng (T8)`;
            } else if (stage === 'reading') {
              tcsActive = true;
              tcsReading = 'đang đọc';
              b.mesh.position.set(-112, 300, 0);
              activeStepLabel = `Bóng #${idx + 1} DỪNG ở cửa ra — TCS3200 (B11) đọc màu tĩnh 0,5 s`;
            } else if (stage === 'staging') {
              tcsReading = b.color === 'blue' ? 'xanh' : 'cam';
              lastTcsReading = tcsReading;
              const compX = b.color === 'blue' ? -14 : -86;
              flapDir = b.color === 'blue' ? 'trái' : 'phải';
              targetFlapRad = b.color === 'blue' ? 0.6 : -0.6;
              b.mesh.position.lerpVectors(tmpPos2.set(-112, 300, 0), tmpVec.set(compX, 310, 0), u);
              activeStepLabel = `Nắp lật S4 gạt ${flapDir} — bóng ${b.color === 'blue' ? 'Xanh' : 'Cam'} vào ngăn ${b.color === 'blue' ? 'B' : 'A'} khay B09 (2 ngăn, Z~300)`;
            } else if (stage === 'chute') {
              trayCount += 1;
              targetChute1 = -0.218; // Mở máng: đoạn A nghiêng −12,5° (Lệnh 03)
              targetChute2 = 0.0785; // Đoạn B gập +4,5° so với A (tổng −8,0° — Lệnh 04)
              const compX = b.color === 'blue' ? -14 : -86;
              // LĂN VẬT LÝ (Lệnh 04 — chutePhysics.ts, thay lerp thẳng cũ che mất lỗi P0-1):
              // chặng máng dài 1,5 s: 0–0,45 s máng mở + bóng trượt ngang từ ngăn khay ra
              // đầu máng; 0,45–1,5 s lăn thật dọc A+B (0,53 s) + bay tự do vào cốc (0,11 s)
              // + nằm yên trong cốc (~0,81 s), rồi hạ nhẹ về điểm chờ nối sang chặng 'pick'.
              const traj = getChuteTrajectory(idx);
              const stageTime = u * 1.5;
              if (stageTime < 0.45) {
                const start = sampleChuteRoll(traj, 0);
                const [sx, sy, sz] = specToThreePos(start.x, start.y, start.z);
                b.mesh.position.lerpVectors(tmpPos2.set(compX, 310, 0), tmpVec.set(sx, sy, sz), stageTime / 0.45);
              } else {
                const tp = stageTime - 0.45;
                const p = sampleChuteRoll(traj, tp);
                const [tx, ty, tz] = specToThreePos(p.x, p.y, p.z);
                if (p.mode === 'settle' && traj.settleTimeSec !== null && tp > traj.settleTimeSec) {
                  const f = THREE.MathUtils.clamp((tp - traj.settleTimeSec) / 0.15, 0, 1);
                  const ease = f * f * (3 - 2 * f);
                  b.mesh.position.set(tx, ty, tz).lerp(WAIT_POINT, ease);
                } else {
                  b.mesh.position.set(tx, ty, tz);
                }
              }
              activeStepLabel = `Máng trượt gập B09 mở (A 12,5° + B 8°) — bóng #${idx + 1} lăn vật lý xuống điểm chờ (140,−188,5,200), bay qua mép cốc vào trong`;
            } else if (stage === 'pick') {
              b.mesh.position.copy(WAIT_POINT);
              activeStepLabel = `Cốc Ø60 gimbal kẹp bóng #${idx + 1} tại điểm chờ (tay ở tư thế chờ −19,8°)`;
            } else if (stage === 'carry') {
              activeCarryZone = sched.zone;
              activeCarryU = u;
              cupTipAt(curYawDeg, curElevDeg, tmpPos2);
              b.mesh.position.copy(tmpPos2);
            } else if (stage === 'place') {
              activeCarryZone = sched.zone;
              activeCarryU = 1;
              cupTipAt(curYawDeg, curElevDeg, tmpPos2);
              b.mesh.position.lerpVectors(tmpPos2, tmpVec.copy(restPosition(sched.zone, kSlot)), u);
              activeStepLabel = `Mở cốc S3 — đặt bóng #${idx + 1} vào ${sched.zone === 'fire' ? 'Vùng lửa (+5đ)' : `rãnh ${sched.zone} (+${ZONE_SCORE[sched.zone]}đ)`}`;
            } else {
              // scored
              b.mesh.position.copy(restPosition(sched.zone, kSlot));
              if (sched.zone === 'R1') r1Count += 1;
              else if (sched.zone === 'R2') r2Count += 1;
              else fireCount += 1;
            }
          });

          // Tay mang bóng: gắp ở điểm chờ → hạ tới góc đặt của vùng
          if (activeCarryZone) {
            targetYawDeg = 0;
            targetElevDeg = PLACE_ELEV[activeCarryZone];
            if (activeCarryU < 1) {
              targetElevDeg = -19.8 + (PLACE_ELEV[activeCarryZone] + 19.8) * activeCarryU;
            }
          }

          // Khay đầy 2/2 → dừng vít (DR-2). Trong sim nhịp 4,5 s khay không bao giờ đầy —
          // liên động vẫn được kiểm tra ở tab Kiểm tra; đây là logic, không phải kịch bản.
          const screwStoppedByFullTray = trayCount >= 2;

          const ballsScored = r1Count + r2Count + fireCount;
          const score =
            (flagPlanted ? TRENCH_SPECS.PEAK.score : 0) +
            r1Count * ZONE_SCORE.R1 +
            r2Count * ZONE_SCORE.R2 +
            fireCount * ZONE_SCORE.fire;
          // Nhánh 220đ (hoãn leo, ×1,00 — Lệnh 03); chế độ thử T8 không tính điểm trận.
          const matchScore = s.t8TestMode ? score : score + 120;

          // Liên động DR-3 KIỂM TRA THẬT (Lệnh 04 — không ghi cứng true): yaw chỉ được
          // đổi khi tay dựng ≥66,4° (elev +66,4°) hoặc đã thu đúng tư thế gập
          // (elev ≤ −58,5° — quét gập ở −59,0° cho 0 vi phạm ở mọi yaw).
          const yawChanging = Math.abs(targetYawDeg - curYawDeg) > 0.5;
          const interlockOk =
            !yawChanging || curElevDeg >= 66.4 || curElevDeg <= -58.5;

          const nowMs = performance.now();
          if (onSimTelemetryRef.current && nowMs - lastTelemetryPush > 100) {
            lastTelemetryPush = nowMs;
            onSimTelemetryRef.current({
              timeSec: t,
              totalSec: s.t8TestMode ? 16 : 180,
              phaseLabel,
              activeStepLabel,
              score,
              matchScore,
              flagPlanted,
              ballsScored,
              r1Count,
              r2Count,
              fireCount,
              trayCount,
              screwStoppedByFullTray,
              tcsReading,
              flapDir,
              climbState,
              interlockOk,
            });
          }
        }

        // Chuyển tư thế an toàn R01 (Lệnh 04 — DR-3): xoay yaw xong ở tư thế gập rồi
        // mới nâng tay (và ngược lại: hạ tay xong rồi mới xoay yaw về cất). Nội suy
        // đồng thời yaw+elev từ cất (45°,−59°) → chờ (0°,−19,8°) vi phạm R01 0,2 mm
        // trong p∈[0,088; 0,153] (quét trong audit: transitionPathViolations).
        let effTargetYawDeg = targetYawDeg;
        let effTargetElevDeg = targetElevDeg;
        // Ra khỏi tư thế gập: giữ elev ở tư thế gập cho tới khi yaw xoay xong.
        if (curElevDeg < -50 && targetElevDeg > -50 && Math.abs(curYawDeg - targetYawDeg) > 0.5) {
          effTargetElevDeg = curElevDeg;
        }
        // Về tư thế gập: giữ yaw cho tới khi elev hạ xong về tư thế gập (≤ −58,5°).
        if (targetElevDeg <= -58.5 && curElevDeg > -58.5) {
          effTargetYawDeg = curYawDeg;
        }
        curYawDeg += (effTargetYawDeg - curYawDeg) * damp;
        curElevDeg += (effTargetElevDeg - curElevDeg) * damp;
        curChute1 += (targetChute1 - curChute1) * damp;
        curChute2 += (targetChute2 - curChute2) * damp;
        curFlagArmRad += (targetFlagArmRad - curFlagArmRad) * damp;
        curFlapRad += (targetFlapRad - curFlapRad) * damp;
        curHookRad += (targetHookRad - curHookRad) * damp;

        assembly.rollerSpinGroup.rotation.z += rollerSpeed * dt;
        assembly.screwSpinGroup.rotation.y += screwSpeed * dt;
        assembly.leftWheelSpin.rotation.x -= wheelSpeed * dt;
        assembly.rightWheelSpin.rotation.x -= wheelSpeed * dt;
        // Tời M4 KHÔNG quay (leo hoãn — winchDrum giữ nguyên, không claimed T4).

        assembly.chutePivot.rotation.x = curChute1;
        assembly.chutePivot2.rotation.x = curChute2;
        assembly.flagArmPivot.rotation.x = curFlagArmRad;
        assembly.flagSocketPivot.rotation.x = -curFlagArmRad; // Đối xoay: ổ giữ luôn đứng
        assembly.flapPivot.rotation.y = curFlapRad;
        assembly.hookSwing.rotation.x = curHookRad;
        const ledMat = tcsActive ? mats.ledActive : mats.ledWhite;
        for (const led of assembly.tcsLedMeshes) {
          if (led.material !== ledMat) led.material = ledMat;
        }

        assembly.parts.forEach((node) => {
          tmpVec.copy(node.basePos).addScaledVector(node.explodeVec, curExplode);
          node.group.position.copy(tmpVec);
          node.group.rotation.set(0, 0, 0);
        });

        // Động học thuận tháp xoay + tay 1 bậc (yaw rồi elev, thứ tự YXZ)
        const blend = THREE.MathUtils.clamp(curExplode * 2.2, 0, 1);
        const yawRad = THREE.MathUtils.degToRad(curYawDeg);
        const elevRad = THREE.MathUtils.degToRad(curElevDeg);

        assembly.slewDisc.rotation.y = yawRad;

        assembly.armNode.group.position.lerpVectors(
          TURRET_AXIS_THREE,
          tmpVec
            .copy(assembly.armNode.basePos)
            .addScaledVector(assembly.armNode.explodeVec, curExplode),
          blend
        );
        assembly.armNode.group.rotation.order = 'YXZ';
        assembly.armNode.group.rotation.y = yawRad * (1 - blend);
        assembly.armNode.group.rotation.x = elevRad * (1 - blend);

        cupTipAt(curYawDeg, curElevDeg, tmpPos2);
        assembly.cupNode.group.position.lerpVectors(
          tmpPos2,
          tmpVec
            .copy(assembly.cupNode.basePos)
            .addScaledVector(assembly.cupNode.explodeVec, curExplode),
          blend
        );
        assembly.cupNode.group.rotation.set(0, yawRad * (1 - blend), 0);

        // Cờ: giá giữ (mặt trước) → đưa ra điểm chờ → kẹp tại cốc → cắm vào lỗ
        if (curExplode < 0.05) {
          if (flagState === 'carried') {
            cupTipAt(curYawDeg, curElevDeg, tmpPos2);
            assembly.flagNode.group.position.copy(tmpPos2);
            assembly.flagNode.group.rotation.set(0, 0, 0);
          } else if (flagState === 'presented') {
            const t = simTimeRef.current;
            const u = THREE.MathUtils.clamp((t - 136) / 4, 0, 1);
            assembly.flagNode.group.position.lerpVectors(
              tmpPos2.set(0, 378.5, -150),
              tmpVec.copy(WAIT_POINT),
              u
            );
            assembly.flagNode.group.rotation.set(0, 0, 0);
          } else if (flagState === 'planted') {
            const t = simTimeRef.current;
            const u = THREE.MathUtils.clamp((t - 150) / 2, 0, 1);
            cupTipAt(0, -19.8, tmpPos2);
            assembly.flagNode.group.position.lerpVectors(
              tmpPos2,
              tmpVec.set(0, 200, PEAK_HOLE_Z_THREE),
              u
            );
            assembly.flagNode.group.rotation.set(0, 0, 0);
          } else {
            // holster: cờ đứng dọc mặt trước, giữ bởi ổ giữ B15 (spec (140,−10,378,5))
            assembly.flagNode.group.position.set(0, 378.5, -150);
            assembly.flagNode.group.rotation.set(0, 0, 0);
          }
        }

        const selKey = `${s.selectedPartId ?? ''}|${(s.highlightedPartIds ?? []).join(',')}|${Math.round(curExplode * 50)}|${Math.round(curYawDeg)}|${Math.round(curElevDeg)}`;
        if (selKey !== lastSelectionKey) {
          lastSelectionKey = selKey;
          rebuildHighlightBoxes(s.selectedPartId, s.highlightedPartIds);
        }

        controls.update();
        renderer.render(scene, camera);

        if (isSoftwareGl) {
          timerId = window.setTimeout(() => {
            rafId = requestAnimationFrame(renderFrame);
          }, 34);
        } else {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      rafId = requestAnimationFrame(renderFrame);

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        if (timerId !== null) clearTimeout(timerId);
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
        resizeObserver.disconnect();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        controls.dispose();
        assembly.dispose();
        mats.dispose();
        floorGeo.dispose();
        floorMat.dispose();
        shadowPlaneGeo.dispose();
        highlightMat.dispose();
        stepHighlightMat.dispose();
        while (highlightGroup.children.length > 0) {
          const c = highlightGroup.children[0] as THREE.LineSegments;
          c.geometry.dispose();
          highlightGroup.remove(c);
        }
        envRT.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        assemblyRef.current = null;
        rendererRef.current = null;
      };
    }, []);

    return (
      <div
        ref={containerRef}
        className="fixed inset-0 h-full w-full select-none overflow-hidden bg-[#eef1f5]"
        aria-label="Khung nhìn mô hình 3D Bot 2 Mẫu B Vòng 2"
      />
    );
  }
);
