import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ARM_LEN_MM,
  SCREW_SPEED_RAD_S,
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
  /** Lệnh 06 §6.3 — trình tự cắm cờ LÁI-TRƯỚC-HẠ-SAU: quãng robot đã lái tiến (mm, 0→16) + đáy cột cờ Z (mm, ≥165 trong lúc lái, 130 khi cắm) + kiểm tra cột–mặt núi (đáy cột ≥ mặt núi khi lái). */
  flagDriveMm: number;
  flagPoleBottomZMm: number;
  flagColumnCheckOk: boolean;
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

/** Điểm chờ lấy bóng: VỊ TRÍ NGHỈ THẬT của bóng trong cốc — spec (140,−169,2,212,5) → three (0,212,5,−309,1). Lệnh 08 §5: điểm chờ CỐ ĐỊNH (tâm cốc Z=207,0 + 5,5 mm) — không đổi khi hạ trục Z=315; chỉ elev WAIT đổi −19,8° → −19,26° (tầm với 327,41 mm, biên 1,09 mm). Lệnh 06 §6.2: WAIT_POINT cũ (0,205,5,−328,5) là tâm cốc cũ, làm bóng chìm 5,5 mm qua đáy cốc ở chặng pick/carry/place. */
const WAIT_POINT = new THREE.Vector3(0, 212.5, -309.1);

const ZONE_SCORE: Record<'fire' | 'R1' | 'R2', number> = {
  fire: 5,
  R1: TRENCH_SPECS.R1.score,
  R2: TRENCH_SPECS.R2.score,
};

/** Góc tay (yaw, elev) theo tư thế — tay cứng 328,5 mm (Lệnh 07 §2 — cũ 350 mm),
 * trục tháp (140,140,315) — Lệnh 08 §5 (cũ 318).
 * Tư thế cất STOW_UP (Lệnh 06 §3.3): yaw 45°, elev +66,4° — tay LÊN, cốc ở
 * trong thân, bao 280×297×654,2 mm ở trục Z=315 (657,2 mm ở Z=318; Lệnh 07 §7:
 * số cũ 655,7 thiếu boss đầu Ø28). Cất cũ (45°, −59,0°) VOID: cốc thò ra ngoài
 * thân, xuyên 2 vách 27,47 mm (N-P0-16). */
const POSE_ANGLES: Record<RobotPose, { yawDeg: number; elevDeg: number }> = {
  stowed: { yawDeg: 45, elevDeg: 66.4 },
  exploded: { yawDeg: 45, elevDeg: 66.4 },
  flag: { yawDeg: 0, elevDeg: -19.26 }, // Lệnh 08 §5 — elev WAIT ở trục Z=315
  reach_r2: { yawDeg: 0, elevDeg: -41.46 }, // Lệnh 08 §5 — bộ (C')
};

/** Góc đặt bóng theo vùng (yaw 0°) — LỆNH 08 §0.1/§5: CHỈ dùng bộ KẾT HỢP (C'):
 * lửa −58,74° · R1 −60,35° · R2 −41,46° (tầm với tới đích 324,3 / 325,2 / 324,3 mm
 * ≤ 328,5; vị trí cốc đích (Y −20,4, Z 33,2) / (−103,7, 99,7) / (−28,3, 37,8)).
 * Bộ (C) ở Z=318 (lửa −59,01° / R1 −60,61° / R2 −41,85°) CHỈ để đối chiếu.
 * Bộ (A) tay ngắn chưa bù rãnh (−60,78° / −42,12° / −59,18°) và bộ (B) bù rãnh
 * trên tay 350 mm cũ (−54,46° / −38,60° / −53,18°) CHỈ để phân tích — KHÔNG TRỘN.
 * Góc cũ (trước Lệnh 07): lửa −53,7° / R1 −55,0° / R2 −39,0°. Rơi vật lý sau bù
 * lún rãnh 1,90 mm (bộ (C)): R1 11,8 mm (< 13,8, biên 2,0 mm) · R2 +3,3 mm ·
 * lửa 21,4 mm (CHƯA CÓ giới hạn rơi cho Vùng lửa); ở bộ (C') dọc góc đặt đầy
 * 328,5 mm, rơi R1 còn ~8,1 mm. Định nghĩa rơi vật lý = (tâm cốc Z + 5,5)
 * − tâm bóng đích (Lệnh 05 §3). */
const PLACE_ELEV: Record<'fire' | 'R1' | 'R2', number> = {
  fire: -58.74,
  R1: -60.35,
  R2: -41.46,
};

/**
 * Lịch bóng 14 bóng (§B.5, nhịp 4,5 s/bóng — vít tải 133,3 rpm, 3 s/bóng qua ống):
 * LỆNH 07 §5.2: cắm cờ SỚM 10–30 s (bắt buộc hình học) nên bóng DỜI +20 s so với
 * lịch cũ — bóng 30–162 s trong sim (LỆNH 08 §6: timeline THẬT 14 bóng 30–170 s
 * ở ~10 s/bóng; sim NÉN nhịp 4,5 s/bóng để trình diễn — không phải timeline thật):
 * Lượt 1 (30–55 s): 4 cam → lửa ·
 * Lượt 2 (55–95 s): 3 cam + 1 xanh R1 · Lượt 3 (95–140 s): 3 cam + 1 xanh R1 ·
 * Lượt 4 (140–162 s): 2 xanh R2 (cờ đã cắm 10–30 s) ·
 * 162–180 s: lượt bóng bổ sung / kết thúc sớm (leo HOÃN, O-3 — nhánh 220đ).
 */
const BALL_SCHEDULE: { start: number; zone: 'fire' | 'R1' | 'R2' }[] = [
  { start: 30, zone: 'fire' },
  { start: 34.5, zone: 'fire' },
  { start: 39, zone: 'fire' },
  { start: 43.5, zone: 'fire' },
  { start: 56, zone: 'fire' },
  { start: 60.5, zone: 'fire' },
  { start: 65, zone: 'fire' },
  { start: 69.5, zone: 'R1' },
  { start: 96, zone: 'fire' },
  { start: 100.5, zone: 'fire' },
  { start: 105, zone: 'fire' },
  { start: 109.5, zone: 'R1' },
  { start: 142, zone: 'R2' },
  { start: 146.5, zone: 'R2' },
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
      let curElevDeg = 66.4; // STOW_UP (Lệnh 06 §3.3)
      let curChute1 = Math.PI / 2;
      let curChute2 = -Math.PI;
      let curFlagArmRad = Math.PI / 2;
      let curCamRad = 0; // đĩa cam S5 (Lệnh 07 §4) — xoay theo targetCamRad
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

      /** Vị trí đầu cốc (three.js) từ góc yaw/elev — tay cứng 328,5 mm (Lệnh 07 §2 — cũ 350 mm), trục (0,315,0) — Lệnh 08 §5. */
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
        let flagState: 'holster' | 'approach' | 'carried' | 'planted' = 'holster';
        let rollerSpeed = 0;
        let screwSpeed = 0;
        let wheelSpeed = 0;
        let tcsActive = false;
        let targetChute1 = Math.PI / 2;
        let targetChute2 = -Math.PI;
        let targetFlagArmRad = Math.PI / 2;
        let targetCamRad = 0; // đĩa cam S5 (Lệnh 07 §4): 0° → 180° (4 bước 45°)
        let targetFlapRad = 0;
        let targetHookRad = 0;
        let climbState: SimTelemetry['climbState'] = 'chưa leo';

        if (!s.simMode) {
          if (s.pose === 'flag') {
            flagState = 'carried';
            targetFlagArmRad = THREE.MathUtils.degToRad(13); // Cờ ở chốt tiếp cận α=13° (Lệnh 06 §5)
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

          // Tư thế tay mặc định trong trận: chờ ở điểm chờ (yaw 0°, elev −19,26° — Lệnh 08 §5)
          targetYawDeg = 0;
          targetElevDeg = -19.26;

          if (s.t8TestMode) {
            // --- THỬ T8 (16 s): dừng vít giữa chừng, 0 bóng tụt quá 45 mm ---
            phaseLabel = 'Thử T8 — dừng vít giữa chừng (0–16 s)';
            climbState = 'hoãn leo';
            targetYawDeg = 45;
            targetElevDeg = 66.4; // STOW_UP (Lệnh 06 §3.3)
            if (t < 3) {
              activeStepLabel = 'Vít tải nâng 3 bóng lên giữa ống (u=0,30 / 0,50 / 0,70) — 150 rpm (beltRatioM3 1,25 × TT có tải 120 rpm)';
            } else if (t < 13) {
              activeStepLabel = 'VÍT DỪNG 10 s — lá một chiều PETG giữ bóng, 0 bóng tụt quá 45 mm (tụt tối đa 22,5 mm)';
            } else {
              activeStepLabel = 'Vít chạy lại — 3 bóng tiếp tục lên khay, 0 bóng tụt';
            }
          } else if (t < 10) {
            targetYawDeg = 45;
            targetElevDeg = 66.4; // STOW_UP (Lệnh 06 §3.3)
            wheelSpeed = t > 4 ? 1.5 : 0;
            if (t > 4) activeStepLabel = 'Di chuyển tới vạch xuất phát · Bánh M1/M2 chạy';
          } else if (t < 30) {
            phaseLabel = 'Cắm cờ SỚM (10–30 s) — BẮT BUỘC hình học (Lệnh 07 §5.2)';
            // 10–12 s: yaw về 0° ở +66,4° (D4) + mở cờ; 12–14 s: hạ D5;
            // 14–30 s: lái + cắm (xem khối cờ bên dưới).
            if (t < 12) {
              targetYawDeg = 0;
              targetElevDeg = 66.4;
            } else {
              targetYawDeg = 0;
              targetElevDeg = -19.26;
            }
          } else if (t < 55) {
            phaseLabel = 'Lượt 1/4 · 4 bóng Cam → Vùng lửa (30–55 s)';
          } else if (t < 95) {
            phaseLabel = 'Lượt 2/4 · 3 Cam + 1 Xanh R1 (55–95 s)';
          } else if (t < 140) {
            phaseLabel = 'Lượt 3/4 · 3 Cam + 1 Xanh R1 (95–140 s)';
          } else if (t < 162) {
            phaseLabel = 'Lượt 4/4 · 2 Xanh R2 (140–162 s) — cờ đã cắm 10–30 s';
          } else {
            // Leo HOÃN (Lệnh 03, O-3): 18 s cuối là lượt bóng bổ sung / kết thúc sớm.
            // Móc/tời giữ nhãn CHƯA CHỨNG MINH, robot KHÔNG nâng lên, không claimed T4.
            phaseLabel = 'Lượt bóng bổ sung / kết thúc sớm (162–180 s)';
            climbState = 'hoãn leo';
            targetYawDeg = 0;
            targetElevDeg = -19.26;
            activeStepLabel = 'Leo HOÃN (O-3): móc/tời CHƯA CHỨNG MINH — 18 s cuối lượt bóng bổ sung hoặc kết thúc sớm, điểm trận 220đ (×1,00).';
          }

          // --- Cờ SỚM (Lệnh 07 §5.2 — BẮT BUỘC hình học): mở cờ 10–12 s → hạ D5
          // 12–14 s → lái + cắm 14–30 s → lùi 22 mm ở WAIT 30–32 s (Lệnh 08 §1.3)
          // → bóng 30–162 s trong sim (timeline thật 30–170 s, Lệnh 08 §6).
          // Cắm muộn thì hạ D5 sẽ VA CỘT (N-P0-19 — rãnh (B) Lệnh 08 §1 chỉ SẠCH
          // khi cột ở chốt tiếp cận α=13° trong lúc hạ) và không thể cắm cờ
          // (điểm chờ bị cốc chiếm).
          // Thứ tự mở bắt buộc: cờ → máng A → máng B → chốt tiếp cận (cam S5 4 nấc).
          // Cờ do RÃNH V + C-CLIP trên giá B15 giữ — "cốc kẹp cột" là SAI hình học
          // (Lệnh 07 §1.4): cốc KHÔNG kẹp cột; cột đi qua rãnh đĩa B14, giá B15 giữ
          // cờ trong suốt lúc lái. Sim không dịch chuyển đế robot — bước lái 16 mm
          // thể hiện trên cột cờ (three z −323,9 → −339,9; spec Y −183,9 → −199,9 —
          // tâm lỗ −204,5, chênh 4,6 mm trong lỗ Ø45; số lái chính xác 20,6 mm,
          // chờ V-29 — sim giữ 16 mm theo Lệnh 06 §6.3).
          // Đĩa cam S5 (Lệnh 07 §4): 4 bước 45° — cờ 10–12 s → máng A 26–27 s →
          // máng B 27–28 s → chốt tiếp cận 28–30 s (tổng 180°).
          let flagDriveMm = 0;
          let flagPoleBottomZMm = 308.5; // cột gập ở holster: đáy Z=308,5
          // targetCamRad đã khai báo ở trên (đĩa cam S5: 0° → 180°, 4 bước 45°)
          let camStepLabel = 'cam S5: chờ';
          if (s.t8TestMode) {
            // Thử T8 chỉ thử vít tải — cờ ở holster, không mở.
          } else if (t >= 10 && t < 12) {
            flagState = 'approach';
            targetFlagArmRad = THREE.MathUtils.degToRad(13);
            const u = (t - 10) / 2;
            flagPoleBottomZMm = 308.5 + (170.2 - 308.5) * u;
            targetCamRad = THREE.MathUtils.degToRad(45 * u);
            camStepLabel = 'cam S5 bước 1/4 (0°→45°): nhả chốt CỜ';
            activeStepLabel = 'MỞ CỜ (Lệnh 07 §5.2): giá cờ B15 mở tới chốt tiếp cận α=13° — đáy cột Z 170,2 mm (mở cờ TRƯỚC máng A/B) · ' + camStepLabel;
          } else if (t >= 12 && t < 14) {
            flagState = 'approach';
            targetFlagArmRad = THREE.MathUtils.degToRad(13);
            flagPoleBottomZMm = 170.2;
            targetCamRad = THREE.MathUtils.degToRad(45);
            camStepLabel = 'cam S5: xong bước 1 (45°) — chốt cờ đã nhả';
            activeStepLabel = 'HẠ D5 (Lệnh 07 §5.2, Lệnh 08 §1): tay hạ từ STOW_UP +66,4° xuống điểm chờ −19,26° — cốc hạ quanh cột cờ qua rãnh đĩa B14 (rãnh (B) mở mép TRƯỚC, D5 SẠCH — SAT Z=315)';
          } else if (t >= 14 && t < 26) {
            flagState = 'carried';
            targetFlagArmRad = THREE.MathUtils.degToRad(13);
            flagPoleBottomZMm = 165;
            targetCamRad = THREE.MathUtils.degToRad(45);
            activeStepLabel = 'Cờ theo giá B15 (rãnh V + C-clip giữ cột — cốc KHÔNG kẹp cột), giữ cao đáy Z=165 mm — lái tới núi';
          } else if (t >= 26 && t < 27) {
            flagState = 'carried';
            targetFlagArmRad = THREE.MathUtils.degToRad(13);
            flagPoleBottomZMm = 165;
            targetCamRad = THREE.MathUtils.degToRad(45 + 45 * (t - 26));
            camStepLabel = 'cam S5 bước 2/4 (45°→90°): nhả chốt MÁNG A';
            activeStepLabel = 'Lái tới núi — ' + camStepLabel + ' (mở đường cho bóng lượt 1)';
          } else if (t >= 27 && t < 28) {
            flagState = 'carried';
            targetFlagArmRad = THREE.MathUtils.degToRad(13);
            flagDriveMm = 16 * ((t - 27) / 1);
            flagPoleBottomZMm = 165;
            targetCamRad = THREE.MathUtils.degToRad(90 + 45 * (t - 27));
            camStepLabel = 'cam S5 bước 3/4 (90°→135°): nhả chốt MÁNG B';
            activeStepLabel = `LÁI TRƯỚC 16 mm (Lệnh 06 §6.3): robot tiến tới Y≈−199,9, cột giữ cao đáy Z=165 mm (≥ mặt núi) — đã lái ${flagDriveMm.toFixed(1)}/16 mm · ${camStepLabel}`;
          } else if (t >= 28 && t < 30) {
            flagState = 'planted';
            targetFlagArmRad = 0; // hạ tay cờ về α=0° khi cắm
            flagDriveMm = 16;
            const u = (t - 28) / 2;
            flagPoleBottomZMm = 165 + (130 - 165) * u;
            targetCamRad = THREE.MathUtils.degToRad(135 + 45 * u);
            camStepLabel = 'cam S5 bước 4/4 (135°→180°): nhả CHỐT TIẾP CẬN (α 13°→0°)';
            activeStepLabel = 'CẮM CỜ: hạ cột xuống lỗ Ø45 (đáy 165 → 130 mm, đỉnh Z=270) — +20đ khi cắm xong · ' + camStepLabel;
          } else if (t >= 30) {
            flagState = 'planted';
            targetFlagArmRad = 0;
            flagDriveMm = 16;
            flagPoleBottomZMm = 130;
            flagPlanted = true;
            targetCamRad = THREE.MathUtils.degToRad(180);
            // LÙI 22 mm ở WAIT sau khi cắm (Lệnh 08 §1.3, 30–32 s): robot lùi,
            // cột thoát qua mép TRƯỚC rãnh (B) — sim không dịch chuyển đế robot
            // nên bước lùi thể hiện trên cột cờ (như bước lái 16 mm ở trên):
            // cột (đã cắm, cố định với mặt đất) dịch −22 mm theo three z
            // tương đối robot trong 30–32 s, rồi giữ.
            const retreatMm = THREE.MathUtils.clamp((t - 30) / 2, 0, 1) * 22;
            flagDriveMm = 16 - retreatMm; // dùng chung biến lái: 16 → −6
            activeStepLabel =
              retreatMm < 22
                ? `LÙI 22 mm Ở WAIT (Lệnh 08 §1.3): robot lùi sau khi cắm — cột thoát qua mép TRƯỚC rãnh đĩa (B), đã lùi ${retreatMm.toFixed(0)}/22 mm`
                : 'Cờ cắm vào lỗ Ø45 sâu 30 mm (đáy cột Z=130, đỉnh Z=270 — KHÔNG đế Ø42, Lệnh 07 §3) — +20đ · cam S5 xong 180° (4/4 bước) · đã LÙI 22 mm ở WAIT, cột thoát qua mép TRƯỚC rãnh (B) (Lệnh 08 §1.3)';
          }
          // Kiểm tra cột–mặt núi: lúc lái (26–28 s) đáy cột phải ≥165 mm (mặt
          // núi Z≈160 tại điểm chờ); lúc cắm (≥28 s) đáy hạ xuống lỗ là đúng.
          const flagColumnCheckOk = t < 26 ? true : t < 28 ? flagPoleBottomZMm >= 165 : flagPoleBottomZMm >= 130;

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
                screwSpeed = t < 3 || t >= 13 ? SCREW_SPEED_RAD_S : 0; // 150 rpm = beltRatioM3 1,25 × TT có tải 120 rpm (Lệnh 06 §6.4)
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
              screwSpeed = SCREW_SPEED_RAD_S; // 150 rpm — beltRatioM3 1,25 × TT có tải 120 rpm (Lệnh 06 §6.4; ngưỡng K-B2 133,3 rpm)
              sampleScrewPositionLocal(u, tmpPos2);
              b.mesh.position.set(
                screwBase.x + tmpPos2.x,
                screwBase.y + tmpPos2.y,
                screwBase.z + tmpPos2.z
              );
              activeStepLabel = `Vít tải Ø50/ống Ø56 nâng bóng #${idx + 1} — 6,67 vòng, 150 rpm (2,67 s/bóng); lá một chiều giữ bóng khi dừng (T8)`;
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
              // Mở máng THEO GIAI ĐOẠN (N-P2-07, Lệnh 07 §5.2): đoạn A mở trong
              // 0–0,45 s (bóng trượt ngang từ ngăn khay ra đầu máng); đoạn B mở
              // ở 0,45 s khi bóng bắt đầu lăn — KHÔNG mở đồng thời A+B.
              const stageTime0 = u * 1.5;
              targetChute1 = -0.218; // Mở máng: đoạn A nghiêng −12,5° (Lệnh 03)
              targetChute2 = stageTime0 < 0.45 ? -Math.PI : 0.0785; // Đoạn B gập +4,5° so với A (tổng −8,0° — Lệnh 04), mở ở 0,45 s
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
              activeStepLabel = `Máng trượt gập B09 mở theo giai đoạn (A trước, B ở 0,45 s — N-P2-07) — bóng #${idx + 1} lăn vật lý xuống điểm chờ (140,−169,2,207), bay qua mép cốc vào trong`;
            } else if (stage === 'pick') {
              b.mesh.position.copy(WAIT_POINT);
              activeStepLabel = `Cốc Ø60 gimbal kẹp bóng #${idx + 1} tại điểm chờ (tay ở tư thế chờ −19,26° — Lệnh 08 §5)`;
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
              targetElevDeg = -19.26 + (PLACE_ELEV[activeCarryZone] + 19.26) * activeCarryU;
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

          // Liên động DR-3 KIỂM TRA THẬT (Lệnh 04 — không ghi cứng true; Lệnh 06:
          // cất cũ −59° VOID nên bỏ nhánh elev ≤ −58,5°): yaw chỉ được đổi khi tay
          // dựng ≥66,4° (elev +66,4° — tư thế cất STOW_UP cũng ở +66,4°).
          const yawChanging = Math.abs(targetYawDeg - curYawDeg) > 0.5;
          const interlockOk = !yawChanging || curElevDeg >= 66.4;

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
              flagDriveMm,
              flagPoleBottomZMm,
              flagColumnCheckOk,
            });
          }
        }

        // Chuyển tư thế an toàn R01 (Lệnh 06 — DR-3, STOW_UP): nâng tay lên +66,4°
        // trước khi xoay yaw (và ngược lại: hạ tay xong rồi mới xoay yaw về cất).
        // Nội suy đồng thời yaw+elev từ STOW_UP (45°,+66,4°) → chờ (0°,−19,26° — Lệnh 08 §5)
        // đi qua vùng elev thấp + yaw giữa → vi phạm R01 (quét trong audit:
        // transitionPathViolations); đường tuần tự 0 vi phạm.
        let effTargetYawDeg = targetYawDeg;
        let effTargetElevDeg = targetElevDeg;
        // Ra khỏi STOW_UP: giữ elev ở +66,4° cho tới khi yaw xoay xong.
        if (curElevDeg >= 66.4 && targetElevDeg < 66.4 && Math.abs(curYawDeg - targetYawDeg) > 0.5) {
          effTargetElevDeg = curElevDeg;
        }
        // Về STOW_UP: giữ yaw cho tới khi elev nâng xong lên +66,4°.
        if (targetElevDeg >= 66.4 && curElevDeg < 66.4) {
          effTargetYawDeg = curYawDeg;
        }
        curYawDeg += (effTargetYawDeg - curYawDeg) * damp;
        curElevDeg += (effTargetElevDeg - curElevDeg) * damp;
        curChute1 += (targetChute1 - curChute1) * damp;
        curChute2 += (targetChute2 - curChute2) * damp;
        curFlagArmRad += (targetFlagArmRad - curFlagArmRad) * damp;
        curCamRad += (targetCamRad - curCamRad) * damp;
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
        assembly.camDisc.rotation.y = curCamRad; // Đĩa cam S5 (Lệnh 07 §4): 4 bước 45°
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

        // Cờ (Lệnh 07 §5.2): holster → chốt tiếp cận α=13° (tâm cột (0, 240,1,
        // −323,9), spec (140,−183,9,240,1)) → lái 16 mm (three z −323,9 → −339,9;
        // spec Y −183,9 → −199,9, đáy giữ 165) → cắm (tâm cột (0, 200,
        // PEAK_HOLE_Z_THREE), đáy 130). Cờ LUÔN ở giá B15 (rãnh V + C-clip giữ)
        // — cốc KHÔNG kẹp cột, KHÔNG còn trạng thái 'presented' (cốc lấy cờ).
        // Sim không dịch chuyển đế robot — bước lái thể hiện trên cột cờ.
        if (curExplode < 0.05) {
          if (flagState === 'carried') {
            const t = simTimeRef.current;
            // Cột theo giá B15 tại (0, 240,1, −323,9); lái 16 mm trong 27–28 s.
            const drive = s.simMode ? (t >= 28 ? 16 : t >= 27 ? 16 * (t - 27) : 0) : 0;
            assembly.flagNode.group.position.set(0, 240.1, -323.9 - drive);
            assembly.flagNode.group.rotation.set(0, 0, 0);
          } else if (flagState === 'approach') {
            const t = simTimeRef.current;
            const u = THREE.MathUtils.clamp((t - 10) / 2, 0, 1);
            assembly.flagNode.group.position.lerpVectors(
              tmpPos2.set(0, 378.5, -150),
              tmpVec.set(0, 240.1, -323.9),
              u
            );
            assembly.flagNode.group.rotation.set(0, 0, 0);
          } else if (flagState === 'planted') {
            const t = simTimeRef.current;
            const u = THREE.MathUtils.clamp((t - 28) / 2, 0, 1);
            // Lùi 22 mm ở WAIT sau cắm (Lệnh 08 §1.3): cột đã cắm cố định với
            // mặt đất — tương đối robot, cột dịch −22 mm theo three z trong
            // 30–32 s (sim không dịch chuyển đế robot; thể hiện trên cột cờ
            // như bước lái 16 mm).
            const retreatMm = THREE.MathUtils.clamp((t - 30) / 2, 0, 1) * 22;
            assembly.flagNode.group.position.lerpVectors(
              tmpPos2.set(0, 235, PEAK_HOLE_Z_THREE - retreatMm),
              tmpVec.set(0, 200, PEAK_HOLE_Z_THREE - retreatMm),
              u
            );
            assembly.flagNode.group.rotation.set(0, 0, 0);
          } else {
            // holster: cờ đứng dọc mặt trước, giữ bởi giá cờ B15 (spec (140,−10,378,5))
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
