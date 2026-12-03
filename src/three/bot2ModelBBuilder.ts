import * as THREE from "three";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import {
  BOT2_MODULES,
  DEFAULT_BOT2_PARAMS,
  MATCH_TIMELINE,
  type Bot2ParametricConfig,
  type ModuleId,
} from "../data/bot2ModelBSpecs";
import type { CadMaterialLibrary } from "./materials";

export interface ScaleCheckResult {
  name: string;
  expectedMm: string;
  measuredMm: string;
  pass: boolean;
}

export interface CollisionPair {
  moduleA: ModuleId;
  moduleB: ModuleId;
  overlapMm: [number, number, number];
}

export interface CollisionScanResult {
  explodePercent: number;
  pairsChecked: number;
  collisions: CollisionPair[];
  pass: boolean;
}

export interface SimulationReadout {
  timeSec: number;
  stageLabel: string;
  actionDesc: string;
  robotPoints: number;
  matchScoreProjected: number; // robot + 120đ partner × climb multiplier (242đ or 220đ if T4 deferred)
  tcsColor: "IDLE" | "CAM" | "XANH";
  s4FlapDeg: number;
  turretYawDeg: number;
  armPitchDeg: number;
  slewInterlockActive: boolean;
  cupCenterExtensionMm: number;
  climbLiftMm: number;
  flagState: "TRÊN GIÁ B15" | "ĐANG RÚT CỜ" | "ĐANG CẮM CỜ" | "ĐÃ CẮM LỖ Ø45";
  activeLengthMm: number;
  activeWidthMm: number;
  activeHeightMm: number;
}

export interface Bot2ModelBAssembly {
  root: THREE.Group;
  robotRoot: THREE.Group;
  arenaGroup: THREE.Group;
  r01EnvelopeGroup: THREE.Group;
  moduleGroups: Record<ModuleId, THREE.Group>;
  setExplodeProgress: (progress: number) => void;
  setAssemblyStage: (stage: number) => void;
  setSelectedModule: (id: ModuleId | null, isolate?: boolean) => void;
  setArenaVisible: (visible: boolean) => void;
  setEnvelopeVisible: (visible: boolean) => void;
  setParametricConfig: (params: Bot2ParametricConfig) => void;
  updateSimulationAtTime: (timeSec: number) => SimulationReadout;
  scanCollisions: (explodePercent: number) => CollisionScanResult;
  verifyScaleChecks: () => ScaleCheckResult[];
  exportModuleStl: (id: ModuleId) => string;
  dispose: () => void;
}

// -----------------------------------------------------------------------------
// Geometry Helpers (Strict 1 unit = 1.0 mm)
// -----------------------------------------------------------------------------

function tagModule(obj: THREE.Object3D, moduleId: ModuleId) {
  obj.userData.moduleId = moduleId;
  obj.traverse((child) => {
    child.userData.moduleId = moduleId;
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  name?: string
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (name) mesh.name = name;
  parent.add(mesh);
  return mesh;
}

function addCyl(
  parent: THREE.Object3D,
  rTop: number,
  rBot: number,
  h: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  radialSegments = 24,
  name?: string
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rTop, rBot, h, radialSegments),
    material
  );
  mesh.position.set(x, y, z);
  if (name) mesh.name = name;
  parent.add(mesh);
  return mesh;
}

/**
 * True procedural 3D helical screw ribbon geometry for the vertical auger B05 (Ø50 mm, pitch 45 mm, 16.0° helix angle).
 */
function createHelicalFlightGeometry(
  innerR: number,
  outerR: number,
  heightMm: number,
  pitchMm: number,
  thicknessMm = 3.2
): THREE.BufferGeometry {
  const turns = heightMm / pitchMm;
  const steps = Math.max(120, Math.round(turns * 28));
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const yBase = t * heightMm;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    positions.push(
      innerR * cos,
      yBase,
      innerR * sin,
      outerR * cos,
      yBase,
      outerR * sin,
      outerR * cos,
      yBase + thicknessMm,
      outerR * sin,
      innerR * cos,
      yBase + thicknessMm,
      innerR * sin
    );

    if (i < steps) {
      const b0 = i * 4;
      const b1 = (i + 1) * 4;
      indices.push(b0 + 3, b0 + 2, b1 + 2, b0 + 3, b1 + 2, b1 + 3);
      indices.push(b0 + 0, b1 + 1, b0 + 1, b0 + 0, b1 + 0, b1 + 1);
      indices.push(b0 + 1, b1 + 1, b1 + 2, b0 + 1, b1 + 2, b0 + 2);
      indices.push(b0 + 0, b0 + 3, b1 + 3, b0 + 0, b1 + 3, b1 + 0);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createGearMesh(
  pitchR: number,
  teeth: number,
  thickness: number,
  material: THREE.Material,
  boreR = 4
): THREE.Mesh {
  const shape = new THREE.Shape();
  const outerR = pitchR + 2.2;
  const rootR = Math.max(boreR + 2, pitchR - 2.0);
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.45;
    const a3 = a0 + step * 0.68;
    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);
    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, boreR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.4,
    bevelSize: 0.35,
    bevelSegments: 1,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thickness / 2, 0);
  return new THREE.Mesh(geo, material);
}

function buildTtMotorSubgroup(
  materials: CadMaterialLibrary,
  name: string
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;
  addBox(g, 42, 22, 18.5, 0, 0, 0, materials.ttYellowAbs);
  const motorCan = addCyl(
    g,
    9.2,
    9.2,
    24,
    -33,
    0,
    0,
    materials.motorSteel,
    18
  );
  motorCan.rotation.z = Math.PI / 2;
  const shaft = addCyl(g, 2.7, 2.7, 34, 10, 0, 0, materials.ttWhiteShaft, 14);
  shaft.rotation.x = Math.PI / 2;
  return g;
}

function buildMg996Servo(
  materials: CadMaterialLibrary,
  name: string
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;
  addBox(g, 20, 40, 40, 0, 0, 0, materials.servoMg996Black);
  addBox(g, 20, 3, 54, 0, 8, 0, materials.servoMg996Black);
  addCyl(g, 3, 3, 8, 0, 24, 10, materials.steelFastener, 14);
  return g;
}

function buildSg90Servo(
  materials: CadMaterialLibrary,
  name: string
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;
  addBox(g, 12, 22, 23, 0, 0, 0, materials.servoSg90Blue);
  addBox(g, 12, 2.5, 32, 0, 5, 0, materials.servoSg90Blue);
  addCyl(g, 2.4, 2.4, 5, 0, 13.5, 5, materials.ttWhiteShaft, 12);
  return g;
}

function buildFlagObject(materials: CadMaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  g.name = "FANROC-Flag-B16";
  // B16: Flag pole Ø10 mm × 140 mm (in 120–150 mm rule range) + base collar fitting Ø45 hole
  addCyl(g, 5, 5, 140, 0, 70, 0, materials.formexWhite, 16);
  addCyl(g, 14, 11, 16, 0, 8, 0, materials.petgDark, 18);
  // 2:3 ratio flag cloth (length 85 mm, height 56 mm)
  addBox(g, 2.2, 56, 85, 0, 112, 43, materials.flagRed);
  return g;
}

// -----------------------------------------------------------------------------
// Main Model B Builder (1 unit = 1 mm, Lệnh 01 + Lệnh 02 B01–B24)
// -----------------------------------------------------------------------------

export function buildBot2ModelBAssembly(
  materials: CadMaterialLibrary
): Bot2ModelBAssembly {
  let currentParams: Bot2ParametricConfig = { ...DEFAULT_BOT2_PARAMS };

  const root = new THREE.Group();
  root.name = "Bot2_ModelB_World";

  const robotRoot = new THREE.Group();
  robotRoot.name = "Bot2_ModelB_Robot";
  root.add(robotRoot);

  const moduleGroups = {} as Record<ModuleId, THREE.Group>;
  const makeModule = (id: ModuleId): THREE.Group => {
    const g = new THREE.Group();
    g.name = `Module_${id}`;
    moduleGroups[id] = g;
    robotRoot.add(g);
    return g;
  };

  // =========================================================================
  // 1. B2-01 (Mảnh B01) BASE CHASSIS (Formex 10 mm, Y = 44..54, 280×280 mm exact!)
  // =========================================================================
  const baseChassis = makeModule("base-chassis");
  addBox(baseChassis, 158, 10, 280, 15, 49, 0, materials.formexDark, "B01_Base_CenterSpine");
  addBox(baseChassis, 76, 10, 52, -102, 49, -114, materials.formexDark, "B01_Base_LeftRear");
  addBox(baseChassis, 40, 10, 102, -84, 49, -37, materials.formexDark, "B01_Base_LeftBridge");
  addBox(baseChassis, 46, 10, 52, 117, 49, -114, materials.formexDark, "B01_Base_RightRear");
  addBox(baseChassis, 46, 10, 148, 117, 49, 66, materials.formexDark, "B01_Base_RightFront");
  for (const [fx, fz] of [
    [-58, -120],
    [-58, 110],
    [100, -120],
    [100, 110],
  ]) {
    addCyl(baseChassis, 2.8, 2.8, 1.5, fx, 54.8, fz, materials.steelFastener, 10);
  }
  tagModule(baseChassis, "base-chassis");

  // =========================================================================
  // 2. B2-02 (Mảnh B02 + B03) BODY FRAME (Vách cao 450 mm B02 + Sàn đỡ tháp B03)
  // =========================================================================
  const bodyFrame = makeModule("body-frame");
  // B02 Left vertical Formex 10mm wall: X=[-64, -54], Y=[55, 219] (164), Z=[-126, +116] (242)
  addBox(bodyFrame, 10, 164, 242, -59, 137, -5, materials.formexDark, "B02_Wall_Left");
  // B02 Right vertical Formex 10mm wall: X=[+96, +106], Y=[55, 219] (164), Z=[-126, +116] (242)
  addBox(bodyFrame, 10, 164, 242, 101, 137, -5, materials.formexDark, "B02_Wall_Right");
  // B02 Rear cross Formex 10mm wall: X=[-53, +95] (148), Y=[55, 219] (164), Z=[-126, -116] (10)
  addBox(bodyFrame, 148, 164, 10, 21, 137, -121, materials.formexDark, "B02_Wall_Rear");
  // B02 Rear-Right & Rear-Left vertical corner posts reaching Z=450 mm stowed height reference
  addBox(bodyFrame, 10, 224, 14, -59, 338, -119, materials.formexDark, "B02_Post_Left450");
  addBox(bodyFrame, 10, 224, 14, 101, 338, -119, materials.formexDark, "B02_Post_Right450");
  // B03 Deck / Shelf plates (Y=[220, 225])
  addBox(bodyFrame, 170, 5, 72, 21, 222.5, -92, materials.micaClear, "B03_Deck_MidRear");
  addBox(bodyFrame, 67, 5, 90, -98.5, 222.5, -1, materials.micaClear, "B03_Deck_LeftBridge");
  // B02/B03 Open-left C-collar embracing Ø56 tube (B04)
  addBox(bodyFrame, 10, 5, 62, -59, 222.5, 76, materials.micaClear, "B02_AugerClampR");
  addBox(bodyFrame, 56, 5, 8, -90, 222.5, 110, materials.micaClear, "B02_AugerClampF");
  for (const [bx, bz] of [
    [-51, -112],
    [93, -112],
    [-51, 90],
    [93, 90],
  ]) {
    addBox(bodyFrame, 6, 14, 14, bx, 62, bz, materials.motorSteel);
  }
  tagModule(bodyFrame, "body-frame");

  // =========================================================================
  // 3. B2-03 (Mảnh B22) DRIVE WHEELS (2× TT M1/M2 + 2× Ø65 wheels setback from front)
  // =========================================================================
  const driveWheels = makeModule("drive-wheels");
  const wheelMeshes: THREE.Object3D[] = [];

  for (const side of [-1, 1] as const) {
    const tt = buildTtMotorSubgroup(materials, side < 0 ? "B22_Motor_M1" : "B22_Motor_M2");
    tt.position.set(side * 72, 32.5, -48);
    if (side < 0) tt.rotation.y = Math.PI;
    driveWheels.add(tt);

    addBox(driveWheels, 24, 24, 24, side * 80, 32.5, -48, materials.petgSlate, "B22_TT_Mount");

    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(side * 124, 32.5, -48);
    const tire = addCyl(wheelGroup, 32.5, 32.5, 25, 0, 0, 0, materials.rubberTire, 32);
    tire.rotation.z = Math.PI / 2;
    const rim = addCyl(wheelGroup, 22, 22, 26, 0, 0, 0, materials.wheelRimYellow, 24);
    rim.rotation.z = Math.PI / 2;
    const hub = addCyl(wheelGroup, 7, 7, 27, 0, 0, 0, materials.ttWhiteShaft, 14);
    hub.rotation.z = Math.PI / 2;
    driveWheels.add(wheelGroup);
    wheelMeshes.push(wheelGroup);
  }

  for (const cz of [112, -116]) {
    addBox(driveWheels, 26, 8, 26, 0, 38.5, cz, materials.motorSteel);
    addCyl(driveWheels, 11, 13, 18, 0, 25.5, cz, materials.petgDark, 16);
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(12, 18, 14),
      materials.steelFastener
    );
    ball.position.set(0, 12, cz);
    driveWheels.add(ball);
  }
  tagModule(driveWheels, "drive-wheels");

  // =========================================================================
  // 4. B2-04 (Mảnh B07 + B23) SIDE INTAKE (Miệng 120mm chốt + Con lăn + Đai chung M3 B23)
  // =========================================================================
  const sideIntake = makeModule("side-intake");
  addBox(sideIntake, 14, 48, 4, -132, 30, 20, materials.petgOrange, "B07_Scoop_CheekRear");
  addBox(sideIntake, 14, 48, 4, -132, 30, 132, materials.petgOrange, "B07_Scoop_CheekFront");
  addBox(sideIntake, 14, 4, 116, -132, 54, 76, materials.petgOrange, "B07_Scoop_HoodTop_120mm");
  addBox(sideIntake, 10, 44, 18, -129, 28, 36, materials.petgSlate);
  addBox(sideIntake, 10, 44, 18, -129, 28, 116, materials.petgSlate);

  const intakeRoller = new THREE.Group();
  intakeRoller.position.set(-131, 32, 76);
  const rollerCore = addCyl(intakeRoller, 7, 7, 102, 0, 0, 0, materials.rubberTire, 18);
  rollerCore.rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const rib = addBox(intakeRoller, 2.5, 16, 98, 0, 0, 0, materials.petgOrange);
    rib.rotation.z = (i * Math.PI) / 4;
  }
  sideIntake.add(intakeRoller);

  const m3Group = buildTtMotorSubgroup(materials, "B23_Motor_M3_IntakeAuger");
  m3Group.position.set(-85, 67, 16);
  m3Group.rotation.y = -Math.PI / 2;
  sideIntake.add(m3Group);

  addCyl(sideIntake, 9, 9, 8, -85, 60, 35, materials.motorSteel, 20, "B23_GT2_Pulley");
  addBox(sideIntake, 4, 4, 11, -90, 58, 41, materials.gt2BeltBlack, "B23_GT2_BeltSpanA");
  addBox(sideIntake, 4, 4, 11, -80, 58, 41, materials.gt2BeltBlack, "B23_GT2_BeltSpanB");
  tagModule(sideIntake, "side-intake");

  // =========================================================================
  // 5. B2-05 (Mảnh B04 + B05 + B06 + B08) VERTICAL AUGER
  // B04: Ống Ø56 cao 300; B05: Vít Ø50 bước 45 góc 16.0°; B06: Trục + Ổ đỡ; B08: Cửa 55 + Nắp xả ≥60 mm
  // =========================================================================
  const verticalAuger = makeModule("vertical-auger");
  const augerX = -94;
  const augerZ = 76;

  const outerTubeGeo = new THREE.CylinderGeometry(28, 28, 282, 32, 1, true);
  const outerTube = new THREE.Mesh(outerTubeGeo, materials.augerTubeClear);
  outerTube.position.set(augerX, 161, augerZ);
  outerTube.name = "Auger_Tube_OD56";
  verticalAuger.add(outerTube);

  // B06 Top & bottom PETG bearing collars (height total 300 mm -> Y=[14..304])
  addCyl(verticalAuger, 29, 29, 8, augerX, 300, augerZ, materials.petgDark, 28, "B06_BearingMount_Top");
  addCyl(verticalAuger, 29, 29, 8, augerX, 18, augerZ, materials.petgDark, 28, "B06_BearingMount_Bottom");

  // B08 Quick-open bottom cleanout hatch (>=60 mm cover to extract jammed Ø40 ball by hand)
  addBox(verticalAuger, 44, 60, 6, augerX, 46, augerZ + 29, materials.petgOrange, "B08_CleanoutHatch_60mm");

  // B05 Rotating helical auger core + flight (Ø50 mm, pitch 45 mm, 16.0° lift angle)
  const augerScrewGroup = new THREE.Group();
  augerScrewGroup.position.set(augerX, 22, augerZ);
  addCyl(augerScrewGroup, 8, 8, 280, 0, 140, 0, materials.petgSlate, 18, "B06_AugerShaft");
  const helixGeo = createHelicalFlightGeometry(8, 24.5, 274, 45, 3.2);
  const helixMesh = new THREE.Mesh(helixGeo, materials.petgCyan);
  helixMesh.name = "B05_Auger_Helix_OD50_P45_16deg";
  augerScrewGroup.add(helixMesh);
  verticalAuger.add(augerScrewGroup);
  tagModule(verticalAuger, "vertical-auger");

  // =========================================================================
  // 6. B2-06 (Mảnh B09 + B10 + B11) 2-BIN WAITING HOPPER (Z=300) + TCS3200 STOP + S4 FLAP
  // =========================================================================
  const hopperSorter = makeModule("hopper-sorter");
  addBox(hopperSorter, 70, 5, 152, -97, 308.5, 30, materials.micaClear, "B09_Hopper_Floor_Z300");
  addBox(hopperSorter, 5, 47, 152, -129.5, 334.5, 30, materials.micaClear);
  addBox(hopperSorter, 5, 47, 152, -64.5, 334.5, 30, materials.micaClear);
  addBox(hopperSorter, 60, 47, 5, -97, 334.5, 103.5, materials.micaClear);
  addBox(hopperSorter, 60, 47, 5, -97, 334.5, -43.5, materials.micaClear);
  addBox(hopperSorter, 60, 36, 4, -97, 329, 0, materials.petgSlate, "B09_Hopper_Divider_44mm");
  addBox(hopperSorter, 56, 5, 4, -97, 356, 22, materials.ballOrange);
  addBox(hopperSorter, 56, 5, 4, -97, 356, -22, materials.ballBlue);

  // B11 TCS3200 Color Sensor above true ball STOP pocket at auger outlet (Z=+76)
  const tcsSensorGroup = new THREE.Group();
  tcsSensorGroup.position.set(-97, 361, 76);
  addBox(tcsSensorGroup, 30, 5, 30, 0, 0, 0, materials.tcsSensorBlue, "B11_TCS3200_PCB");
  const tcsLedMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.6,
    roughness: 0.2,
  });
  const tcsLedMesh = new THREE.Mesh(new THREE.BoxGeometry(14, 3, 14), tcsLedMat);
  tcsLedMesh.position.set(0, -4, 0);
  tcsSensorGroup.add(tcsLedMesh);
  hopperSorter.add(tcsSensorGroup);

  // B10 S4 SG90 Servo + Pivoting Diverter Flap (default to Orange bin on read error)
  const s4Servo = buildSg90Servo(materials, "B24_Servo_S4_Flap");
  s4Servo.position.set(-134, 336, 44);
  s4Servo.rotation.z = Math.PI / 2;
  hopperSorter.add(s4Servo);

  const s4FlapPivot = new THREE.Group();
  s4FlapPivot.position.set(-97, 332, 44);
  addBox(s4FlapPivot, 54, 34, 4, 0, 0, -14, materials.petgOrange, "B10_S4_DiverterFlap");
  hopperSorter.add(s4FlapPivot);
  tagModule(hopperSorter, "hopper-sorter");

  // =========================================================================
  // 7. B2-07 (Mảnh B12 + B24) TURRET SLEW ±180° (Trục cao ≤221.8 mm, Liên động ≥66.4°)
  // =========================================================================
  const turretSlew = makeModule("turret-slew");
  const turretX = 18;
  // Default setback 150 mm from front (+140) -> Z = -10 mm
  const turretZ = 140 - currentParams.turretSetbackFromFrontMm;

  const turretBaseAnchor = new THREE.Group();
  turretBaseAnchor.position.set(turretX, 0, turretZ);
  turretSlew.add(turretBaseAnchor);

  addCyl(turretBaseAnchor, 44, 46, 18, 0, 64, 0, materials.petgDark, 32, "B12_Turret_BaseRing");
  const s1Servo = buildMg996Servo(materials, "B24_Servo_S1_Turret2to1");
  s1Servo.position.set(-50, 76, 0);
  turretBaseAnchor.add(s1Servo);

  const s1Pinion = createGearMesh(14, 16, 10, materials.petgOrange, 3);
  s1Pinion.position.set(-50, 100, 10);
  turretBaseAnchor.add(s1Pinion);

  const turretYawPivot = new THREE.Group();
  turretYawPivot.position.set(0, 76, 0);
  turretBaseAnchor.add(turretYawPivot);

  const mainGear32T = createGearMesh(34, 32, 10, materials.petgCyan, 10);
  mainGear32T.position.set(0, 14, 0);
  turretYawPivot.add(mainGear32T);

  addCyl(turretYawPivot, 28, 30, 24, 0, 30, 0, materials.petgSlate, 24);
  addBox(turretYawPivot, 10, 56, 36, -12, 62, 0, materials.petgSlate, "B12_Turret_YokeL");
  addBox(turretYawPivot, 10, 56, 36, 12, 62, 0, materials.petgSlate, "B12_Turret_YokeR");

  const s2Servo = buildMg996Servo(materials, "B24_Servo_S2_Arm");
  s2Servo.position.set(36, 66, 0);
  turretYawPivot.add(s2Servo);
  tagModule(turretSlew, "turret-slew");

  // =========================================================================
  // 8. B2-08 (Mảnh B13 + B14) BOX-SECTION ARM + GIMBAL RELEASE CUP Ø60 (S3)
  // B13: Tiết diện hộp, L_eff = 338.5 mm -> Tâm cốc vươn 188.5 mm (cửa sổ 187–190 mm!)
  // B14: Cốc nhả Ø60 có KHỚP GIMBAL tự giữ thăng bằng trọng lực 0–85°
  // =========================================================================
  const armCup = makeModule("arm-cup");
  const armTurretTrack = new THREE.Group();
  armTurretTrack.position.set(turretX, 148, turretZ);
  armCup.add(armTurretTrack);

  const armPitchPivot = new THREE.Group();
  armPitchPivot.rotation.x = -THREE.MathUtils.degToRad(84);
  armTurretTrack.add(armPitchPivot);

  // B13 Box-section arm (2 side plates + top/bottom bracing plates forming hollow box beam)
  addBox(armPitchPivot, 6, 24, 308, -22, 0, 154, materials.formexDark, "B13_ArmBox_SideLeft");
  addBox(armPitchPivot, 6, 24, 308, 22, 0, 154, materials.formexDark, "B13_ArmBox_SideRight");
  addBox(armPitchPivot, 38, 4, 240, 0, 10, 145, materials.micaClear, "B13_ArmBox_TopPlate");
  addBox(armPitchPivot, 38, 4, 240, 0, -10, 145, materials.micaClear, "B13_ArmBox_BottomPlate");

  // B14 Gimbal Release Cup Ø60 mm at L_eff (default 338.5 mm from shoulder axis)
  const cupLevelPivot = new THREE.Group();
  cupLevelPivot.position.set(0, 0, 308.5);
  armPitchPivot.add(cupLevelPivot);

  // Outer Gimbal Yoke Ring + Left/Right Gimbal Pivot Pins (explicitly visualizing B14 Gimbal!)
  const gimbalYokeRing = new THREE.Mesh(
    new THREE.CylinderGeometry(35, 35, 8, 28, 1, true),
    materials.petgCyan
  );
  gimbalYokeRing.name = "B14_Gimbal_OuterRing";
  cupLevelPivot.add(gimbalYokeRing);
  const gimbalPinL = addCyl(cupLevelPivot, 3, 3, 14, -33, 0, 0, materials.steelFastener, 12, "B14_Gimbal_PinL");
  gimbalPinL.rotation.z = Math.PI / 2;
  const gimbalPinR = addCyl(cupLevelPivot, 3, 3, 14, 33, 0, 0, materials.steelFastener, 12, "B14_Gimbal_PinR");
  gimbalPinR.rotation.z = Math.PI / 2;

  // Inner Ø60 Release Cup suspended inside Gimbal ring
  const cupWallGeo = new THREE.CylinderGeometry(30, 28, 48, 28, 1, true);
  const cupWall = new THREE.Mesh(cupWallGeo, materials.petgOrange);
  cupWall.name = "B14_ReleaseCup_OD60";
  cupLevelPivot.add(cupWall);
  addCyl(cupLevelPivot, 32, 32, 5, 0, 22, 0, materials.petgDark, 24);
  // Bottom gravity counterweight ring so gimbal self-levels reliably
  addCyl(cupLevelPivot, 29, 29, 4, 0, -22, 0, materials.motorSteel, 24, "B14_Gimbal_Counterweight");
  // Flag vertical clamp slot Ø10 at center/front datum of cup
  addBox(cupLevelPivot, 16, 26, 12, 0, 6, 28, materials.petgCyan, "B14_Cup_FlagClamp");

  const s3Servo = buildSg90Servo(materials, "B24_Servo_S3_Cup");
  s3Servo.position.set(34, -8, 0);
  cupLevelPivot.add(s3Servo);

  const cupTrapdoorPivot = new THREE.Group();
  cupTrapdoorPivot.position.set(0, -24, -26);
  addBox(cupTrapdoorPivot, 52, 4, 52, 0, 0, 26, materials.petgDark, "B14_Cup_Trapdoor");
  cupLevelPivot.add(cupTrapdoorPivot);

  const cupHeldBall = new THREE.Mesh(
    new THREE.SphereGeometry(20, 24, 16),
    materials.ballOrange
  );
  cupHeldBall.position.set(0, -2, 0);
  cupHeldBall.visible = false;
  cupLevelPivot.add(cupHeldBall);

  const cupHeldFlag = buildFlagObject(materials);
  cupHeldFlag.position.set(0, -14, 28);
  cupHeldFlag.visible = false;
  cupLevelPivot.add(cupHeldFlag);

  tagModule(armCup, "arm-cup");

  // =========================================================================
  // 9. B2-09 (Mảnh B15 + B16) ONBOARD FLAG HOLDER & PRE-LOADED FLAG
  // =========================================================================
  const flagHolder = makeModule("flag-holder");
  addBox(flagHolder, 36, 6, 36, 74, 229, -94, materials.petgSlate, "B15_FlagHolder_Base");
  addCyl(flagHolder, 10, 12, 26, 74, 244, -94, materials.petgCyan, 20, "B15_FlagHolder_Socket");
  addBox(flagHolder, 8, 92, 10, 88, 275, -94, materials.petgSlate);
  addBox(flagHolder, 20, 12, 18, 76, 316, -94, materials.petgOrange, "B15_FlagHolder_CClip");

  const onboardFlag = buildFlagObject(materials);
  onboardFlag.position.set(74, 234, -94);
  flagHolder.add(onboardFlag);
  tagModule(flagHolder, "flag-holder");

  // =========================================================================
  // 10. B2-10 (Mảnh B17) PASSIVE CLIMBING HOOK (Vươn ≥207.4 mm lên xà 657.4 mm)
  // =========================================================================
  const climbHook = makeModule("climb-hook");
  addBox(climbHook, 14, 336, 32, 115, 230, 39, materials.petgSlate, "B17_Climb_OuterRail");

  const climbMastPivot = new THREE.Group();
  climbMastPivot.position.set(129, 232, 39);
  climbHook.add(climbMastPivot);

  addBox(climbMastPivot, 10, 340, 22, 0, 18, 0, materials.motorSteel, "B17_Climb_InnerMast");
  // Hook throat ~30 mm fitting over Ø20 mm bar at Z=657.4 mm
  addBox(climbMastPivot, 12, 12, 54, 0, 194, 20, materials.petgOrange, "B17_Climb_HookTop");
  addBox(climbMastPivot, 12, 42, 12, 0, 176, 44, materials.petgOrange, "B17_Climb_HookTip_30mmThroat");
  tagModule(climbHook, "climb-hook");

  // =========================================================================
  // 11. B2-11 (Mảnh B18 + B19) SELF-LOCKING WORM GEAR WINCH M4 + CABLE PULLEY
  // =========================================================================
  const wormWinch = makeModule("worm-winch");
  addBox(wormWinch, 48, 8, 70, 67, 59, 83, materials.petgDark, "B18_Winch_Base");
  addBox(wormWinch, 6, 46, 66, 46, 86, 83, materials.petgSlate);
  addBox(wormWinch, 6, 46, 66, 88, 86, 83, materials.petgSlate);

  const m4Motor = buildTtMotorSubgroup(materials, "B18_Motor_M4_Winch");
  m4Motor.position.set(66, 78, 96);
  m4Motor.rotation.y = 0;
  wormWinch.add(m4Motor);

  const wormShaftMesh = addCyl(wormWinch, 5.5, 5.5, 34, 67, 94, 96, materials.wormShaftSteel, 18, "B18_WormShaft");
  wormShaftMesh.rotation.z = Math.PI / 2;

  const winchDrumGroup = new THREE.Group();
  winchDrumGroup.position.set(67, 86, 68);
  const wormWheel = createGearMesh(18, 20, 8, materials.wormGearBrass, 4);
  wormWheel.rotation.z = Math.PI / 2;
  wormWheel.position.set(-10, 0, 0);
  winchDrumGroup.add(wormWheel);
  // B18 Drum r=10 mm (Ø20 mm)
  const cableDrum = addCyl(winchDrumGroup, 10, 10, 22, 6, 0, 0, materials.motorSteel, 22, "B18_Drum_R10mm");
  cableDrum.rotation.z = Math.PI / 2;
  const woundCable = addCyl(winchDrumGroup, 11.2, 11.2, 16, 6, 0, 0, materials.dyneemaCable, 22, "B19_WoundCable");
  woundCable.rotation.z = Math.PI / 2;
  wormWinch.add(winchDrumGroup);

  // B19 Guide pulley at top of winch frame
  const guidePulley = addCyl(wormWinch, 9, 9, 8, 82, 106, 56, materials.petgCyan, 18, "B19_GuidePulley");
  guidePulley.rotation.z = Math.PI / 2;
  tagModule(wormWinch, "worm-winch");

  // =========================================================================
  // 12. B2-12 (Mảnh B20) THINGBOT BOARD on ±15 mm adjustable slide slots
  // =========================================================================
  const thingbotBoard = makeModule("thingbot-board");
  for (const [sx, sz] of [
    [-42, -108],
    [28, -108],
    [-42, -68],
    [28, -68],
  ]) {
    addCyl(thingbotBoard, 3.2, 3.2, 12, sx, 232, sz, materials.brassStandoff, 6);
  }
  addBox(thingbotBoard, 78, 2.2, 54, -7, 239.5, -88, materials.pcbShield, "B20_ThingBot_Shield");
  addBox(thingbotBoard, 38, 2.2, 34, -7, 250, -88, materials.pcbCore, "B20_ThingBot_Core");
  addBox(thingbotBoard, 10, 8, 34, -38, 245, -88, materials.connectorWhite);
  addBox(thingbotBoard, 10, 8, 34, 24, 245, -88, materials.connectorWhite);
  addBox(thingbotBoard, 48, 8, 7, -7, 245, -65, materials.petgDark);
  tagModule(thingbotBoard, "thingbot-board");

  // =========================================================================
  // 13. B2-13 (Mảnh B21) 2S 18650 BATTERY PACK (RE03 compliant, low CoG rear-right)
  // =========================================================================
  const batteryPack = makeModule("battery-pack");
  addBox(batteryPack, 82, 6, 44, 45, 58, -89, materials.petgSlate, "B21_Battery_Sled");
  addBox(batteryPack, 5, 22, 44, 6, 71, -89, materials.petgSlate);
  addBox(batteryPack, 5, 22, 44, 84, 71, -89, materials.petgSlate);
  for (const bz of [-99, -79]) {
    const cell = addCyl(batteryPack, 9, 9, 68, 45, 72, bz, materials.batteryCellBlue, 22);
    cell.rotation.z = Math.PI / 2;
  }
  tagModule(batteryPack, "battery-pack");

  // =========================================================================
  // DYNAMIC SIMULATION BALLS (Ø40 mm Ping-Pong: Orange & Blue)
  // =========================================================================
  const simBallsGroup = new THREE.Group();
  simBallsGroup.name = "Sim_DynamicBalls";
  robotRoot.add(simBallsGroup);

  const augerBallGeo = new THREE.SphereGeometry(20, 22, 16);
  const augerBall1 = new THREE.Mesh(augerBallGeo, materials.ballOrange);
  const augerBall2 = new THREE.Mesh(augerBallGeo, materials.ballBlue);
  const hopperOrangeBall = new THREE.Mesh(augerBallGeo, materials.ballOrange);
  const hopperBlueBall = new THREE.Mesh(augerBallGeo, materials.ballBlue);
  augerBall1.position.set(augerX, 90, augerZ);
  augerBall2.position.set(augerX, 200, augerZ);
  hopperOrangeBall.position.set(-97, 331, 22);
  hopperBlueBall.position.set(-97, 331, -22);
  simBallsGroup.add(augerBall1, augerBall2, hopperOrangeBall, hopperBlueBall);

  const cableLineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(67, 86, 68),
    new THREE.Vector3(129, 420, 39),
  ]);
  const cableLineMat = new THREE.LineBasicMaterial({ color: 0x0284c7, linewidth: 2 });
  const dynamicCableLine = new THREE.Line(cableLineGeo, cableLineMat);
  robotRoot.add(dynamicCableLine);

  // =========================================================================
  // R01 300×300×450 (850) WIREFRAME ENVELOPE (Toggleable)
  // =========================================================================
  const r01EnvelopeGroup = new THREE.Group();
  r01EnvelopeGroup.name = "R01_Envelope";
  const box300Edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(300, 450, 300));
  const box300Lines = new THREE.LineSegments(
    box300Edges,
    new THREE.LineBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.65 })
  );
  box300Lines.position.set(0, 225, 0);
  r01EnvelopeGroup.add(box300Lines);

  const box500Edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(300, 850, 500));
  const box500Lines = new THREE.LineSegments(
    box500Edges,
    new THREE.LineBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.28 })
  );
  box500Lines.position.set(0, 425, 100);
  r01EnvelopeGroup.add(box500Lines);
  r01EnvelopeGroup.visible = false;
  robotRoot.add(r01EnvelopeGroup);

  // =========================================================================
  // FANROC 2026–2027 CYAN FLAMES ARENA PROPS (CAD TiFa Exact Numbers — Lệnh 02)
  // =========================================================================
  const arenaGroup = new THREE.Group();
  arenaGroup.name = "FANROC_ArenaProps";
  root.add(arenaGroup);

  // 1. Khu Chữa Cháy (600 × 600 mm floor zone, front-left at X=-360, Z=+540)
  addBox(arenaGroup, 600, 2, 600, -360, 1, 540, materials.arenaFireZone, "Arena_FireZone");
  const fireBorder = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(600, 4, 600)),
    new THREE.LineBasicMaterial({ color: 0xdc2626 })
  );
  fireBorder.position.set(-360, 3, 540);
  arenaGroup.add(fireBorder);

  // 2. Núi FANROC theo số CAD TiFa (Lệnh 02 trang 1 & §2.8):
  // Chân núi 414×409 mm; đáy rãnh R1=5 mm (gờ 15), Tầng trang trí đáy 40 (gờ 50, 0đ!),
  // Đáy rãnh R2=80 mm (gờ 95), Đáy rãnh R3=110 mm (gờ 125), Đỉnh Z=160, lỗ cờ Ø45 cách chân 204.5 mm
  const mtnX = 18;
  const mtnZ = 564.5; // Mặt trước chân núi tại Z = 360 -> tâm lỗ cờ ở 360 + 204.5 = 564.5 mm!
  // R1 groove floor (Y = 5 mm, lip 15 mm -> ball center at Y = 25 mm!)
  addBox(arenaGroup, 414, 5, 409, mtnX, 2.5, mtnZ, materials.arenaMountain, "Arena_Mtn_R1_Floor5mm");
  // Decorative shelf between R1 and R2 (floor 40 mm, lip 50 mm — 0 pts in V4, highlighted so arm avoids it!)
  addBox(arenaGroup, 330, 35, 330, mtnX, 22.5, mtnZ, materials.formexDark, "Arena_Mtn_DecorativeShelf_40mm");
  // R2 groove floor (Y = 80 mm, lip 95 mm -> ball center at Y = 100 mm!)
  addBox(arenaGroup, 260, 40, 260, mtnX, 60, mtnZ, materials.arenaMountain, "Arena_Mtn_R2_Floor80mm");
  // R3 groove floor (Y = 110 mm, lip 125 mm -> ball center at Y = 130 mm!)
  addBox(arenaGroup, 165, 30, 165, mtnX, 95, mtnZ, materials.arenaMountain, "Arena_Mtn_R3_Floor110mm");
  // Peak plateau (Y = 160 mm) with Ø45 flag hole (depth 30 mm CAD / 45 mm rule)
  addBox(arenaGroup, 95, 50, 95, mtnX, 135, mtnZ, materials.petgSlate, "Arena_Mtn_Peak_160mm");
  addCyl(arenaGroup, 22.5, 22.5, 4, mtnX, 160.5, mtnZ, materials.petgDark, 24, "Arena_FlagHole_D45_At204_5mm");

  const arenaPlantedFlag = buildFlagObject(materials);
  arenaPlantedFlag.position.set(mtnX, 152, mtnZ);
  arenaPlantedFlag.visible = false;
  arenaGroup.add(arenaPlantedFlag);

  const scoredOrangeBalls: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const b = new THREE.Mesh(augerBallGeo, materials.ballOrange);
    b.position.set(-480 + col * 62, 20, 440 + row * 70);
    b.visible = false;
    arenaGroup.add(b);
    scoredOrangeBalls.push(b);
  }
  // R1 balls sit on floor Z=5 -> ball center at Y = 25 mm!
  const scoredBlueR1: THREE.Mesh[] = [];
  for (const bx of [-120, 156]) {
    const b = new THREE.Mesh(augerBallGeo, materials.ballBlue);
    b.position.set(bx, 25, mtnZ - 178);
    b.visible = false;
    arenaGroup.add(b);
    scoredBlueR1.push(b);
  }
  // R2 balls sit on floor Z=80 -> ball center at Y = 100 mm!
  const scoredBlueR2: THREE.Mesh[] = [];
  for (const bx of [-75, 110]) {
    const b = new THREE.Mesh(augerBallGeo, materials.ballBlue);
    b.position.set(bx, 100, mtnZ - 105);
    b.visible = false;
    arenaGroup.add(b);
    scoredBlueR2.push(b);
  }

  // 3. Thanh Thang Leo theo CAD TiFa: cao Z = 657.4 mm, ống Ø20 mm (r=10 mm), dài 1300 mm
  const ladderX = 520;
  const ladderZ = 120;
  addCyl(arenaGroup, 16, 16, 680, ladderX, 340, ladderZ - 650, materials.arenaLadderSteel, 18);
  addCyl(arenaGroup, 16, 16, 680, ladderX, 340, ladderZ + 650, materials.arenaLadderSteel, 18);
  const ladderBar = addCyl(
    arenaGroup,
    10,
    10,
    1300,
    ladderX,
    657.4,
    ladderZ,
    materials.arenaLadderSteel,
    20,
    "Arena_LadderBar_657_4mm_OD20"
  );
  ladderBar.rotation.x = Math.PI / 2;

  // =========================================================================
  // EXPLODE, STAGE, ISOLATE & LIVE PARAMETRIC UPDATE CONTROLS
  // =========================================================================
  let currentExplode = 0;
  let currentStage = 8;

  const setExplodeProgress = (progress: number) => {
    currentExplode = THREE.MathUtils.clamp(progress, 0, 1);
    for (const spec of BOT2_MODULES) {
      const grp = moduleGroups[spec.id];
      if (!grp) continue;
      const [ox, oy, oz] = spec.explodeOffsetMm;
      grp.position.set(
        ox * currentExplode,
        oy * currentExplode,
        oz * currentExplode
      );
    }
  };

  const setAssemblyStage = (stage: number) => {
    currentStage = stage;
    const climbVisible = currentParams.climbMode === "keep-climb";
    for (const spec of BOT2_MODULES) {
      const grp = moduleGroups[spec.id];
      if (!grp) continue;
      if (
        !climbVisible &&
        (spec.id === "climb-hook" || spec.id === "worm-winch")
      ) {
        grp.visible = false;
      } else {
        grp.visible = spec.assemblyStage <= stage;
      }
    }
    dynamicCableLine.visible = climbVisible && stage >= 7;
  };

  let highlightHelper: THREE.Box3Helper | null = null;
  const setSelectedModuleWithBox = (id: ModuleId | null, isolate = false) => {
    const climbVisible = currentParams.climbMode === "keep-climb";
    for (const spec of BOT2_MODULES) {
      const grp = moduleGroups[spec.id];
      if (!grp) continue;
      if (
        !climbVisible &&
        (spec.id === "climb-hook" || spec.id === "worm-winch")
      ) {
        grp.visible = false;
      } else if (isolate && id) {
        grp.visible = spec.id === id;
      } else {
        grp.visible = spec.assemblyStage <= currentStage;
      }
    }
    if (highlightHelper) {
      robotRoot.remove(highlightHelper);
      highlightHelper.dispose();
      highlightHelper = null;
    }
    if (id && moduleGroups[id] && moduleGroups[id].visible) {
      robotRoot.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(moduleGroups[id]);
      const inv = new THREE.Matrix4().copy(robotRoot.matrixWorld).invert();
      box.applyMatrix4(inv);
      highlightHelper = new THREE.Box3Helper(box, new THREE.Color(0x0284c7));
      robotRoot.add(highlightHelper);
    }
  };

  const setParametricConfig = (params: Bot2ParametricConfig) => {
    currentParams = { ...params };
    // 1. Update turret Z setback (B03/B12) & shoulder axis height (≤221.8 mm)
    const newTurretZ = 140 - currentParams.turretSetbackFromFrontMm;
    const axisDeltaY = currentParams.turretAxisHeightMm - 185;
    turretBaseAnchor.position.set(turretX, axisDeltaY, newTurretZ);
    armTurretTrack.position.set(turretX, 148 + axisDeltaY, newTurretZ);

    // 2. Update effective arm length to cup center (B13/B14)
    const cupZ = currentParams.armEffectiveLengthMm - 30;
    cupLevelPivot.position.set(0, 0, cupZ);

    // 3. Update TCS3200 read distance (B11)
    tcsSensorGroup.position.y = 346 + currentParams.tcsReadDistanceMm;

    // 4. Update wheel front setback (B22)
    const wheelZ = 140 - 32.5 - currentParams.wheelFrontSetbackMm - 137.5;
    wheelMeshes.forEach((w) => {
      w.position.z = wheelZ;
    });

    // 5. Update T4 Climb Decision visibility (B17–B19)
    setAssemblyStage(currentStage);
  };

  // =========================================================================
  // 180-SECOND FULL MATCH SIMULATION ENGINE (LỆNH 01 + LỆNH 02 COMPLIANCE)
  // Enforces:
  // - §2.2 Slew Interlock: Turret ONLY rotates when arm pitch >= 66.4°!
  // - §2.5 Gimbal Cup: Cup stays level (or tilts if set to fixed)
  // - §2.8 Low Groove Placement: lowers cup close to groove floor (R1=25, R2=100)
  // - §2.7 T4 Climb Mode: either climbs 657.4 mm bar (242 pts) or defers climb (220 pts)
  // =========================================================================
  const updateSimulationAtTime = (rawTime: number): SimulationReadout => {
    const t = THREE.MathUtils.clamp(rawTime, 0, 180);

    const stage =
      MATCH_TIMELINE.find((s) => t >= s.startSec && t < s.endSec) ??
      MATCH_TIMELINE[MATCH_TIMELINE.length - 1];

    let robotX = 0;
    let robotY = 0;
    let robotZ = 0;
    let turretYawDeg = 0;
    let armPitchDeg = 84;
    let cupDoorDeg = 0;
    let s4FlapDeg = 0;
    let hookDeployMm = 0;
    let tcsColor: "IDLE" | "CAM" | "XANH" = "IDLE";
    let flagState: SimulationReadout["flagState"] = "TRÊN GIÁ B15";
    let robotPoints = 0;
    let climbMultiplier = 1.0;

    onboardFlag.visible = true;
    cupHeldFlag.visible = false;
    arenaPlantedFlag.visible = false;
    cupHeldBall.visible = false;

    const rpmFactor = currentParams.augerLoadedRpm / 60;
    const augerRunning = t > 0.5 && t < 146;
    if (augerRunning) {
      augerScrewGroup.rotation.y = t * rpmFactor * Math.PI * 2;
      intakeRoller.rotation.z = -t * rpmFactor * Math.PI * 2.2;
      const p1 = (t * 0.44) % 1;
      const p2 = (t * 0.44 + 0.5) % 1;
      augerBall1.visible = true;
      augerBall2.visible = true;
      augerBall1.position.set(
        augerX + Math.cos(p1 * Math.PI * 12) * 8,
        36 + p1 * 255,
        augerZ + Math.sin(p1 * Math.PI * 12) * 8
      );
      augerBall2.position.set(
        augerX + Math.cos(p2 * Math.PI * 12) * 8,
        36 + p2 * 255,
        augerZ + Math.sin(p2 * Math.PI * 12) * 8
      );
    } else {
      augerBall1.visible = t === 0;
      augerBall2.visible = t === 0;
      augerBall1.position.set(augerX, 90, augerZ);
      augerBall2.position.set(augerX, 200, augerZ);
    }

    const orangeCount =
      t < 35
        ? Math.min(4, Math.floor((t / 35) * 4))
        : t < 75
          ? 4 + Math.min(3, Math.floor(((t - 35) / 40) * 3))
          : t < 120
            ? 7 + Math.min(3, Math.floor(((t - 75) / 45) * 3))
            : 10;
    scoredOrangeBalls.forEach((b, idx) => {
      b.visible = idx < orangeCount;
    });

    const blueR1Count = t >= 115 ? 2 : t >= 70 ? 1 : 0;
    scoredBlueR1.forEach((b, idx) => {
      b.visible = idx < blueR1Count;
    });

    const blueR2Count = t >= 145 ? 2 : t >= 134 ? 1 : 0;
    scoredBlueR2.forEach((b, idx) => {
      b.visible = idx < blueR2Count;
    });

    robotPoints = orangeCount * 5 + blueR1Count * 5 + blueR2Count * 10;

    if (t === 0) {
      robotX = 0;
      robotY = 0;
      robotZ = 0;
      armPitchDeg = 84;
      turretYawDeg = 0;
    } else if (t < 35) {
      // LƯỢT 1: 4 Orange -> Fire Zone (Slew Interlock: lift arm >= 70° before rotating!)
      const u = t / 35;
      robotX = THREE.MathUtils.lerp(0, -140, Math.sin(u * Math.PI));
      robotZ = THREE.MathUtils.lerp(0, 210, Math.min(1, u * 1.4));
      tcsColor = "CAM";
      s4FlapDeg = 32;
      const cycle = (t % 8) / 8;
      if (cycle < 0.25) {
        // At hopper: arm raised 72° (>=66.4°)
        turretYawDeg = -112;
        armPitchDeg = 72;
      } else if (cycle < 0.5) {
        // Rotating from hopper to front while keeping arm raised 72° (>=66.4° interlock!)
        const p = (cycle - 0.25) / 0.25;
        turretYawDeg = THREE.MathUtils.lerp(-112, 0, p);
        armPitchDeg = 72;
        cupHeldBall.visible = true;
        cupHeldBall.material = materials.ballOrange;
      } else if (cycle < 0.78) {
        // Facing front (0°): lower arm to place ball low into Fire Zone
        turretYawDeg = 0;
        armPitchDeg = -14;
        cupHeldBall.visible = true;
        cupHeldBall.material = materials.ballOrange;
      } else {
        // Release ball & lift back to 72° before rotating back
        turretYawDeg = 0;
        armPitchDeg = 72;
        cupDoorDeg = 65;
      }
    } else if (t < 120) {
      // LƯỢT 2 & 3: 3 Orange (Fire Zone) + 1 Blue (R1 floor Z=5 mm, ball center Z=25 mm)
      const localT = (t - 35) % 42.5;
      const isBlueCycle = localT > 30;
      tcsColor = isBlueCycle ? "XANH" : "CAM";
      s4FlapDeg = isBlueCycle ? -32 : 32;
      robotX = isBlueCycle ? 0 : -110;
      robotZ = isBlueCycle ? 180 : 190;
      const sub = (localT % 10) / 10;
      if (sub < 0.25) {
        turretYawDeg = isBlueCycle ? -128 : -112;
        armPitchDeg = 72;
      } else if (sub < 0.5) {
        // Slew interlock: rotate ONLY while arm is at 72° (>=66.4°)
        const p = (sub - 0.25) / 0.25;
        turretYawDeg = THREE.MathUtils.lerp(isBlueCycle ? -128 : -112, 0, p);
        armPitchDeg = 72;
        cupHeldBall.visible = true;
        cupHeldBall.material = isBlueCycle ? materials.ballBlue : materials.ballOrange;
      } else if (sub < 0.78) {
        // Facing 0° perpendicular to mountain foot: lower cup close to R1 floor (Z=5mm, drop <=13.8mm)
        turretYawDeg = 0;
        armPitchDeg = isBlueCycle ? -22 : -16;
        cupHeldBall.visible = true;
        cupHeldBall.material = isBlueCycle ? materials.ballBlue : materials.ballOrange;
      } else {
        turretYawDeg = 0;
        armPitchDeg = 72;
        cupDoorDeg = 65;
      }
    } else if (t < 148) {
      // LƯỢT 4A: 2 Blue -> R2 (floor Z=80 mm, ball center Z=100 mm, drop <=20.8 mm)
      tcsColor = "XANH";
      s4FlapDeg = -32;
      robotX = 0;
      robotZ = 200;
      const sub = ((t - 120) % 14) / 14;
      if (sub < 0.25) {
        turretYawDeg = -128;
        armPitchDeg = 72;
      } else if (sub < 0.5) {
        const p = (sub - 0.25) / 0.25;
        turretYawDeg = THREE.MathUtils.lerp(-128, 0, p);
        armPitchDeg = 72;
        cupHeldBall.visible = true;
        cupHeldBall.material = materials.ballBlue;
      } else if (sub < 0.78) {
        turretYawDeg = 0;
        armPitchDeg = -12; // Lowers cup right above R2 floor Z=80 mm (avoiding decorative shelf Z=40)
        cupHeldBall.visible = true;
        cupHeldBall.material = materials.ballBlue;
      } else {
        turretYawDeg = 0;
        armPitchDeg = 72;
        cupDoorDeg = 65;
      }
    } else if (t < 152) {
      // LƯỢT 4B (148..152 s): FLAG PICKUP FROM B15 WITH SLEW INTERLOCK (>=66.4°)
      const u = (t - 148) / 4;
      robotX = 0;
      robotZ = 215;
      flagState = "ĐANG RÚT CỜ";
      if (u < 0.5) {
        turretYawDeg = THREE.MathUtils.lerp(0, 144, u * 2);
        armPitchDeg = 72; // >=66.4° during rotation!
      } else {
        turretYawDeg = 144;
        armPitchDeg = THREE.MathUtils.lerp(68, 76, (u - 0.5) * 2);
        onboardFlag.visible = false;
        cupHeldFlag.visible = true;
      }
    } else if (t < 160) {
      // LƯỢT 4C (152..160 s): ROTATE TO 0° AT 72°, THEN EXTEND CUP CENTER TO 188.5 MM OUTSIDE FRONT
      const u = (t - 152) / 8;
      robotX = 0;
      robotZ = 220; // Front bumper at Z=360 touching mountain foot perpendicular (gap=0)!
      flagState = u >= 0.75 ? "ĐÃ CẮM LỖ Ø45" : "ĐANG CẮM CỜ";
      onboardFlag.visible = false;
      if (u < 0.42) {
        // Rotate to 0° while keeping arm raised 72° (>=66.4° interlock!)
        turretYawDeg = THREE.MathUtils.lerp(144, 0, u / 0.42);
        armPitchDeg = 72;
        cupHeldFlag.visible = true;
      } else if (u < 0.75) {
        // Facing 0°: lower arm to 4° so cup center is at 188.5 mm (187–190 mm window) over Ø45 hole!
        turretYawDeg = 0;
        armPitchDeg = THREE.MathUtils.lerp(72, 4, (u - 0.42) / 0.33);
        cupHeldFlag.visible = true;
      } else {
        turretYawDeg = 0;
        armPitchDeg = THREE.MathUtils.lerp(4, 72, (u - 0.75) / 0.25);
        cupHeldFlag.visible = false;
        arenaPlantedFlag.visible = true;
        robotPoints += 20;
      }
    } else {
      // PHA LEO (160..180 s): HOOK >=207.4 MM ONTO 657.4 MM BAR OR DEFER PER T4
      onboardFlag.visible = false;
      arenaPlantedFlag.visible = true;
      flagState = "ĐÃ CẮM LỖ Ø45";
      robotPoints = 100;
      turretYawDeg = 0;
      armPitchDeg = 84;

      if (currentParams.climbMode === "keep-climb") {
        const uClimb = (t - 160) / 20;
        const targetHookReach = currentParams.hookReachAboveTopMm; // default 218 >= 207.4 mm
        if (uClimb < 0.3) {
          const p = uClimb / 0.3;
          robotX = THREE.MathUtils.lerp(0, ladderX - 129, p);
          robotZ = THREE.MathUtils.lerp(220, ladderZ - 48, p);
          hookDeployMm = THREE.MathUtils.lerp(0, targetHookReach, Math.max(0, (p - 0.3) / 0.7));
        } else {
          const liftP = THREE.MathUtils.clamp((t - 166) / 13.5, 0, 1);
          robotX = ladderX - 129;
          robotZ = ladderZ - 48;
          robotY = liftP * 120;
          hookDeployMm = targetHookReach - robotY;
          winchDrumGroup.rotation.x = liftP * Math.PI * 12;
          wormShaftMesh.rotation.x = liftP * Math.PI * 72;
          if (liftP >= 0.92) {
            climbMultiplier = 1.1;
          }
        }
      } else {
        // HOÃN LEO THEO PHÉP THỬ T4 (Như Mẫu C: đứng yên an toàn, 220đ trận ×1.00)
        robotX = 0;
        robotZ = 180;
        robotY = 0;
        hookDeployMm = 0;
        climbMultiplier = 1.0;
      }
    }

    // Enforce §2.2 R01 Slew Interlock mathematically:
    // If turretYawDeg is in the forbidden lateral zone (|yaw| > 5°) and armPitchDeg < 66.4°, clamp armPitchDeg >= 66.4°
    let slewInterlockActive = false;
    if (Math.abs(turretYawDeg) > 5 && armPitchDeg < 66.4) {
      armPitchDeg = 66.4;
      slewInterlockActive = true;
    } else if (Math.abs(turretYawDeg) > 5) {
      slewInterlockActive = true;
    }

    robotRoot.position.set(robotX, robotY, robotZ);

    for (const w of wheelMeshes) {
      w.rotation.x = (robotZ + robotX) * 0.03;
    }

    if (tcsColor === "CAM") tcsLedMat.emissive.setHex(0xf97316);
    else if (tcsColor === "XANH") tcsLedMat.emissive.setHex(0x0ea5e9);
    else tcsLedMat.emissive.setHex(0x38bdf8);

    s4FlapPivot.rotation.y = THREE.MathUtils.degToRad(s4FlapDeg);

    const yawRad = THREE.MathUtils.degToRad(turretYawDeg);
    turretYawPivot.rotation.y = yawRad;
    armTurretTrack.rotation.y = yawRad;
    s1Pinion.rotation.y = -yawRad * 2;

    const pitchRad = THREE.MathUtils.degToRad(armPitchDeg);
    armPitchPivot.rotation.x = -pitchRad;
    // B14 Gimbal vs Fixed mode (§2.5):
    // In "gimbal" mode, gravity keeps cup horizontal (counter-rotating pitchRad).
    // In "fixed" mode, cup tilts rigidly with the arm!
    cupLevelPivot.rotation.x =
      currentParams.cupMountType === "gimbal" ? pitchRad : 0;

    cupTrapdoorPivot.rotation.x = THREE.MathUtils.degToRad(cupDoorDeg);

    climbMastPivot.position.y = 232 + hookDeployMm;

    const cablePts = [
      new THREE.Vector3(67, 86, 68),
      new THREE.Vector3(129, 232 + hookDeployMm + 188, 39),
    ];
    dynamicCableLine.geometry.setFromPoints(cablePts);

    const cupCenterExtNominal = Number(
      (
        currentParams.armEffectiveLengthMm -
        currentParams.turretSetbackFromFrontMm
      ).toFixed(1)
    );
    const armHorizCenter = Math.cos(pitchRad) * currentParams.armEffectiveLengthMm;
    const turretLocalZ = 140 - currentParams.turretSetbackFromFrontMm;
    const frontExtend = Math.max(
      140,
      turretLocalZ + armHorizCenter * Math.max(0, Math.cos(yawRad)) + 1.5
    );
    const sideExtend = Math.max(
      140,
      Math.abs(turretX + armHorizCenter * Math.sin(yawRad)) + 30
    );
    const activeLengthMm = Math.round(140 + frontExtend);
    const activeWidthMm = Math.round(140 + sideExtend);
    const bodyTopMm = Math.max(
      450,
      Math.round(
        currentParams.turretAxisHeightMm +
          Math.sin(pitchRad) * currentParams.armEffectiveLengthMm
      )
    );
    const activeHeightMm = Math.round(
      robotY + Math.max(bodyTopMm, 450 + hookDeployMm)
    );

    return {
      timeSec: t,
      stageLabel: stage.label,
      actionDesc: stage.actionDesc,
      robotPoints,
      matchScoreProjected: Math.round((robotPoints + 120) * climbMultiplier),
      tcsColor,
      s4FlapDeg,
      turretYawDeg: Math.round(turretYawDeg),
      armPitchDeg: Number(armPitchDeg.toFixed(1)),
      slewInterlockActive,
      cupCenterExtensionMm: cupCenterExtNominal,
      climbLiftMm: Math.round(robotY),
      flagState,
      activeLengthMm,
      activeWidthMm,
      activeHeightMm,
    };
  };

  // =========================================================================
  // MESH-TO-MESH AABB COLLISION SCANNER (0%, 25%, 50%, 75%)
  // =========================================================================
  const scanCollisions = (explodePercent: number): CollisionScanResult => {
    const savedExplode = currentExplode;
    const savedPos = robotRoot.position.clone();
    const savedRot = robotRoot.rotation.clone();

    updateSimulationAtTime(0);
    setExplodeProgress(explodePercent / 100);
    robotRoot.updateMatrixWorld(true);

    const moduleBoxes = new Map<ModuleId, THREE.Box3[]>();
    for (const spec of BOT2_MODULES) {
      const grp = moduleGroups[spec.id];
      const boxes: THREE.Box3[] = [];
      grp.traverse((child) => {
        if (
          child instanceof THREE.Mesh &&
          child.visible &&
          child.name !== "Auger_Tube_OD56"
        ) {
          const b = new THREE.Box3().setFromObject(child);
          if (!b.isEmpty()) boxes.push(b);
        }
      });
      moduleBoxes.set(spec.id, boxes);
    }

    const ids = BOT2_MODULES.map((m) => m.id);
    const collisions: CollisionPair[] = [];
    let pairsChecked = 0;
    const tolMm = 2.0;

    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        pairsChecked++;
        const idA = ids[i];
        const idB = ids[j];
        const boxesA = moduleBoxes.get(idA) ?? [];
        const boxesB = moduleBoxes.get(idB) ?? [];
        let worstOverlap: [number, number, number] | null = null;

        for (const a of boxesA) {
          for (const b of boxesB) {
            const ox = Math.min(a.max.x, b.max.x) - Math.max(a.min.x, b.min.x);
            if (ox <= tolMm) continue;
            const oy = Math.min(a.max.y, b.max.y) - Math.max(a.min.y, b.min.y);
            if (oy <= tolMm) continue;
            const oz = Math.min(a.max.z, b.max.z) - Math.max(a.min.z, b.min.z);
            if (oz <= tolMm) continue;
            worstOverlap = [
              Number(ox.toFixed(1)),
              Number(oy.toFixed(1)),
              Number(oz.toFixed(1)),
            ];
            break;
          }
          if (worstOverlap) break;
        }

        if (worstOverlap) {
          collisions.push({
            moduleA: idA,
            moduleB: idB,
            overlapMm: worstOverlap,
          });
        }
      }
    }

    setExplodeProgress(savedExplode);
    robotRoot.position.copy(savedPos);
    robotRoot.rotation.copy(savedRot);
    robotRoot.updateMatrixWorld(true);

    return {
      explodePercent,
      pairsChecked,
      collisions,
      pass: collisions.length === 0,
    };
  };

  // =========================================================================
  // 1:1 MM SCALE VERIFICATION (3 Reference Checks — §4.1 Lệnh 02)
  // =========================================================================
  const verifyScaleChecks = (): ScaleCheckResult[] => {
    const savedExplode = currentExplode;
    setExplodeProgress(0);
    robotRoot.updateMatrixWorld(true);

    const baseBox = new THREE.Box3().setFromObject(moduleGroups["base-chassis"]);
    const baseSize = new THREE.Vector3();
    baseBox.getSize(baseSize);

    const ballBox = new THREE.Box3().setFromObject(augerBall1);
    const ballSize = new THREE.Vector3();
    ballBox.getSize(ballSize);

    const tubeBox = new THREE.Box3().setFromObject(outerTube);
    const tubeSize = new THREE.Vector3();
    tubeBox.getSize(tubeSize);

    setExplodeProgress(savedExplode);

    return [
      {
        name: "Tấm Đáy Khung Thân B01 (280 × 280 × 10 mm Formex)",
        expectedMm: "280 × 280 × 10 mm",
        measuredMm: `${baseSize.z.toFixed(1)} × ${baseSize.x.toFixed(1)} × ${baseSize.y.toFixed(1)} mm`,
        pass:
          Math.abs(baseSize.x - 280) < 0.5 &&
          Math.abs(baseSize.z - 280) < 0.5 &&
          Math.abs(baseSize.y - 11.5) < 2.0,
      },
      {
        name: "Bóng bàn thi đấu FANROC (Ø40 mm)",
        expectedMm: "40.0 × 40.0 × 40.0 mm",
        measuredMm: `${ballSize.x.toFixed(1)} × ${ballSize.y.toFixed(1)} × ${ballSize.z.toFixed(1)} mm`,
        pass: Math.abs(ballSize.x - 40) < 0.5 && Math.abs(ballSize.y - 40) < 0.5,
      },
      {
        name: "Ống Vít Tải Đứng Trong Suốt B04 (Ø56 mm)",
        expectedMm: "Ø56.0 mm (X × Z)",
        measuredMm: `${tubeSize.x.toFixed(1)} × ${tubeSize.z.toFixed(1)} mm`,
        pass: Math.abs(tubeSize.x - 56) < 0.5 && Math.abs(tubeSize.z - 56) < 0.5,
      },
    ];
  };

  // =========================================================================
  // STL EXPORTER FOR ANY 3D-PRINTED PETG MODULE
  // =========================================================================
  const exportModuleStl = (id: ModuleId): string => {
    const grp = moduleGroups[id];
    if (!grp) return "";
    const exporter = new STLExporter();
    const clone = grp.clone(true);
    clone.position.set(0, 0, 0);
    clone.updateMatrixWorld(true);
    const stl = exporter.parse(clone, { binary: false });
    return typeof stl === "string" ? stl : "";
  };

  const dispose = () => {
    root.traverse((obj) => {
      if (
        obj instanceof THREE.Mesh ||
        obj instanceof THREE.LineSegments ||
        obj instanceof THREE.Line
      ) {
        obj.geometry?.dispose();
      }
    });
    tcsLedMat.dispose();
    cableLineMat.dispose();
  };

  return {
    root,
    robotRoot,
    arenaGroup,
    r01EnvelopeGroup,
    moduleGroups,
    setExplodeProgress,
    setAssemblyStage,
    setSelectedModule: setSelectedModuleWithBox,
    setArenaVisible: (visible: boolean) => {
      arenaGroup.visible = visible;
    },
    setEnvelopeVisible: (visible: boolean) => {
      r01EnvelopeGroup.visible = visible;
    },
    setParametricConfig,
    updateSimulationAtTime,
    scanCollisions,
    verifyScaleChecks,
    exportModuleStl,
    dispose,
  };
}
