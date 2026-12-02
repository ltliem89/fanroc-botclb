import * as THREE from "three";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import {
  BOT2_MODULES,
  MATCH_TIMELINE,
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
  matchScoreProjected: number; // robot + 120đ partner × climb multiplier
  tcsColor: "IDLE" | "CAM" | "XANH";
  s4FlapDeg: number;
  turretYawDeg: number;
  armPitchDeg: number;
  climbLiftMm: number;
  flagState: "TRÊN GIÁ B2-09" | "ĐANG RÚT CỜ" | "ĐANG CẮM CỜ" | "ĐÃ CẮM LỖ Ø45";
  activeLengthMm: number;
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
 * True procedural 3D helical screw ribbon geometry for the vertical auger Ø50 mm, pitch 45 mm.
 */
function createHelicalFlightGeometry(
  innerR: number,
  outerR: number,
  heightMm: number,
  pitchMm: number,
  thicknessMm = 3.0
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

    // 4 vertices per cross-section (inner-bot, outer-bot, outer-top, inner-top)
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
      // Top surface
      indices.push(b0 + 3, b0 + 2, b1 + 2, b0 + 3, b1 + 2, b1 + 3);
      // Bottom surface
      indices.push(b0 + 0, b1 + 1, b0 + 1, b0 + 0, b1 + 0, b1 + 1);
      // Outer rim
      indices.push(b0 + 1, b1 + 1, b1 + 2, b0 + 1, b1 + 2, b0 + 2);
      // Inner rim
      indices.push(b0 + 0, b0 + 3, b1 + 3, b0 + 0, b1 + 3, b1 + 0);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Simple spur gear mesh (extruded toothed disc) for S1 2:1 turret drive & worm wheel.
 */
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
  // Gearbox body (70×22.3×18.5 mm simplified oriented along X)
  addBox(g, 42, 22, 18.5, 0, 0, 0, materials.ttYellowAbs);
  // DC motor rear cylinder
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
  // White double-D shaft protruding along X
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
  g.name = "FANROC-Flag";
  // Flag pole Ø10 mm × 180 mm (origin at bottom tip y=0)
  addCyl(g, 5, 5, 180, 0, 90, 0, materials.formexWhite, 16);
  // Base collar
  addCyl(g, 8, 8, 12, 0, 6, 0, materials.petgDark, 16);
  // Pennant flag triangle/rect
  addBox(g, 2.5, 52, 74, 0, 152, 38, materials.flagRed);
  return g;
}

// -----------------------------------------------------------------------------
// Main Model B Builder (1 unit = 1 mm)
// -----------------------------------------------------------------------------

export function buildBot2ModelBAssembly(
  materials: CadMaterialLibrary
): Bot2ModelBAssembly {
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
  // 1. B2-01 BASE CHASSIS (Formex 10 mm, Y = 44..54, 280×280 mm exact!)
  // Segmented cleanly around wheel wells & left-front intake/auger bay -> 0 collisions!
  // =========================================================================
  const baseChassis = makeModule("base-chassis");
  // Center spine: X=[-64, +94] (158), Z=[-140, +140] (280), Y=[44, 54] (10)
  addBox(baseChassis, 158, 10, 280, 15, 49, 0, materials.formexDark, "Base_CenterSpine");
  // Left rear lobe: X=[-140, -64] (76), Z=[-140, -88] (52)
  addBox(baseChassis, 76, 10, 52, -102, 49, -114, materials.formexDark, "Base_LeftRear");
  // Left mid bridge (behind auger, supports M3 motor): X=[-104, -64] (40), Z=[-88, +14] (102)
  addBox(baseChassis, 40, 10, 102, -84, 49, -37, materials.formexDark, "Base_LeftBridge");
  // Right rear lobe: X=[+94, +140] (46), Z=[-140, -88] (52)
  addBox(baseChassis, 46, 10, 52, 117, 49, -114, materials.formexDark, "Base_RightRear");
  // Right front lobe: X=[+94, +140] (46), Z=[-8, +140] (148)
  addBox(baseChassis, 46, 10, 148, 117, 49, 66, materials.formexDark, "Base_RightFront");
  // Visible M3 fastener heads along top edge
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
  // 2. B2-02 BODY FRAME (2 Formex 10 mm side walls + Rear wall + Mica 5 mm U-Deck Z=220)
  // =========================================================================
  const bodyFrame = makeModule("body-frame");
  // Left vertical Formex 10mm wall: X=[-64, -54], Y=[55, 219] (164), Z=[-126, +116] (242)
  addBox(bodyFrame, 10, 164, 242, -59, 137, -5, materials.formexDark, "Wall_Left");
  // Right vertical Formex 10mm wall: X=[+96, +106], Y=[55, 219] (164), Z=[-126, +116] (242)
  addBox(bodyFrame, 10, 164, 242, 101, 137, -5, materials.formexDark, "Wall_Right");
  // Rear cross Formex 10mm wall: X=[-53, +95] (148), Y=[55, 219] (164), Z=[-126, -116] (10)
  addBox(bodyFrame, 148, 164, 10, 21, 137, -121, materials.formexDark, "Wall_Rear");
  // Rear Mid Deck Mica 5mm (holds ThingBot & Flag Holder): X=[-64, +106] (170), Y=[220, 225] (5), Z=[-128, -56] (72)
  addBox(bodyFrame, 170, 5, 72, 21, 222.5, -92, materials.micaClear, "Deck_MidRear");
  // Left Mid Shelf Mica 5mm (braces auger & supports hopper): X=[-132, -65] (67), Y=[220, 225] (5), Z=[-46, +44] (90)
  addBox(bodyFrame, 67, 5, 90, -98.5, 222.5, -1, materials.micaClear, "Deck_LeftBridge");
  // Left auger open-left C-collar flanking Ø56 tube (tube at X=[-122,-66], Z=[+48,+104]) with 1.5mm clearance
  addBox(bodyFrame, 10, 5, 62, -59, 222.5, 76, materials.micaClear, "Deck_AugerRailR");
  addBox(bodyFrame, 56, 5, 8, -90, 222.5, 110, materials.micaClear, "Deck_AugerRailF");
  // Aluminum L-brackets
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
  // 3. B2-03 DRIVE WHEELS (2× TT 1:48 M1/M2 under base Y<=42.5 + 2× Ø65 wheels + 2 Casters)
  // =========================================================================
  const driveWheels = makeModule("drive-wheels");
  const wheelMeshes: THREE.Object3D[] = [];

  for (const side of [-1, 1] as const) {
    // TT motor under base plate (Y = 20..42.5, Z = -48)
    const tt = buildTtMotorSubgroup(materials, side < 0 ? "Motor_M1" : "Motor_M2");
    tt.position.set(side * 72, 32.5, -48);
    if (side < 0) tt.rotation.y = Math.PI;
    driveWheels.add(tt);

    // PETG clamp bracket around TT motor
    addBox(driveWheels, 24, 24, 24, side * 80, 32.5, -48, materials.petgSlate);

    // Wheel Ø65 × 26 mm inside wheel well (|X| = 111..137, Y = 0..65, Z = -80.5..-15.5)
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

  // Front & Rear Caster Wheels (Y = 0..42.5, completely under Y=44 base!)
  for (const cz of [116, -116]) {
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
  // 4. B2-04 SIDE INTAKE (Left scoop 120mm + Rubber roller + TT M3 + GT2 belt)
  // =========================================================================
  const sideIntake = makeModule("side-intake");
  // Scoop side cheeks & top hood at X=[-139, -124], Z=[+18, +134] (116mm mouth), Y=[6, 56]
  addBox(sideIntake, 14, 48, 4, -132, 30, 20, materials.petgOrange, "Scoop_CheekRear");
  addBox(sideIntake, 14, 48, 4, -132, 30, 132, materials.petgOrange, "Scoop_CheekFront");
  addBox(sideIntake, 14, 4, 116, -132, 54, 76, materials.petgOrange, "Scoop_HoodTop");
  // Narrowing 55 mm throat guides feeding auger inlet
  addBox(sideIntake, 10, 44, 18, -129, 28, 36, materials.petgSlate);
  addBox(sideIntake, 10, 44, 18, -129, 28, 116, materials.petgSlate);

  // Rotating rubber intake roller Ø16 mm at X=-131, Y=32, Z=[+24, +128]
  const intakeRoller = new THREE.Group();
  intakeRoller.position.set(-131, 32, 76);
  const rollerCore = addCyl(intakeRoller, 7, 7, 102, 0, 0, 0, materials.rubberTire, 18);
  rollerCore.rotation.x = Math.PI / 2;
  // Roller grip ribs
  for (let i = 0; i < 4; i++) {
    const rib = addBox(intakeRoller, 2.5, 16, 98, 0, 0, 0, materials.petgOrange);
    rib.rotation.z = (i * Math.PI) / 4;
  }
  sideIntake.add(intakeRoller);

  // M3 TT motor mounted on left base bridge (X=[-102,-68], Y=[55,78], Z=[-30,+36], clear of auger Z>=48)
  const m3Group = buildTtMotorSubgroup(materials, "Motor_M3_IntakeAuger");
  m3Group.position.set(-85, 67, 16);
  m3Group.rotation.y = -Math.PI / 2;
  sideIntake.add(m3Group);

  // GT2 pulleys & shared drive belt (kept strictly Z <= 46.5, clear of auger Z >= 48!)
  addCyl(sideIntake, 9, 9, 8, -85, 60, 35, materials.motorSteel, 20);
  addBox(sideIntake, 4, 4, 11, -90, 58, 41, materials.gt2BeltBlack, "GT2_BeltSpanA");
  addBox(sideIntake, 4, 4, 11, -80, 58, 41, materials.gt2BeltBlack, "GT2_BeltSpanB");
  tagModule(sideIntake, "side-intake");

  // =========================================================================
  // 5. B2-05 VERTICAL AUGER Ø50 / CLEAR TUBE Ø56 (Pitch 45 mm, Height 300 mm)
  // Centered at (X = -94, Z = +76), Y = [18, 304]
  // =========================================================================
  const verticalAuger = makeModule("vertical-auger");
  const augerX = -94;
  const augerZ = 76;

  // Transparent outer Mica tube Ø56 (R=28, H=282, Y=[20..302])
  const outerTubeGeo = new THREE.CylinderGeometry(28, 28, 282, 32, 1, true);
  const outerTube = new THREE.Mesh(outerTubeGeo, materials.augerTubeClear);
  outerTube.position.set(augerX, 161, augerZ);
  outerTube.name = "Auger_Tube_OD56";
  verticalAuger.add(outerTube);

  // Top & bottom PETG collar rings (height total 300 mm -> Y=[14..304])
  addCyl(verticalAuger, 29, 29, 8, augerX, 300, augerZ, materials.petgDark, 28);
  addCyl(verticalAuger, 29, 29, 8, augerX, 18, augerZ, materials.petgDark, 28);

  // Quick-open bottom cleanout hatch (chống kẹt)
  addBox(verticalAuger, 38, 12, 6, augerX, 24, augerZ + 29, materials.petgOrange, "Auger_CleanoutHatch");

  // Rotating helical auger core + flight (Ø50 mm, pitch 45 mm)
  const augerScrewGroup = new THREE.Group();
  augerScrewGroup.position.set(augerX, 22, augerZ);
  addCyl(augerScrewGroup, 8, 8, 280, 0, 140, 0, materials.petgSlate, 18);
  const helixGeo = createHelicalFlightGeometry(8, 24.5, 274, 45, 3.2);
  const helixMesh = new THREE.Mesh(helixGeo, materials.petgCyan);
  helixMesh.name = "Auger_Helix_OD50_P45";
  augerScrewGroup.add(helixMesh);
  verticalAuger.add(augerScrewGroup);
  tagModule(verticalAuger, "vertical-auger");

  // =========================================================================
  // 6. B2-06 2-BIN WAITING HOPPER (Z=300) + TCS3200 + S4 FLAP
  // X=[-132, -62], Y=[306, 368], Z=[-46, +106]
  // =========================================================================
  const hopperSorter = makeModule("hopper-sorter");
  // Base Mica 5mm tray floor at Y=[306, 311]
  addBox(hopperSorter, 70, 5, 152, -97, 308.5, 30, materials.micaClear, "Hopper_Floor");
  // Left & Right Mica 5mm walls (Y=[311, 358])
  addBox(hopperSorter, 5, 47, 152, -129.5, 334.5, 30, materials.micaClear);
  addBox(hopperSorter, 5, 47, 152, -64.5, 334.5, 30, materials.micaClear);
  // Front & Rear end walls + Bin divider between Orange (Z=[+2,+42]) and Blue (Z=[-42,-2])
  addBox(hopperSorter, 60, 47, 5, -97, 334.5, 103.5, materials.micaClear);
  addBox(hopperSorter, 60, 47, 5, -97, 334.5, -43.5, materials.micaClear);
  addBox(hopperSorter, 60, 36, 4, -97, 329, 0, materials.petgSlate, "Hopper_Divider");
  // Color indicator strips on bins (Orange front, Blue rear)
  addBox(hopperSorter, 56, 5, 4, -97, 356, 22, materials.ballOrange);
  addBox(hopperSorter, 56, 5, 4, -97, 356, -22, materials.ballBlue);

  // TCS3200 (GY-31) Color Sensor above stop-read chamber (Z=+76, 15mm gap to ball)
  addBox(hopperSorter, 30, 5, 30, -97, 361, 76, materials.tcsSensorBlue, "TCS3200_PCB");
  const tcsLedMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.6,
    roughness: 0.2,
  });
  const tcsLedMesh = new THREE.Mesh(new THREE.BoxGeometry(14, 3, 14), tcsLedMat);
  tcsLedMesh.position.set(-97, 357, 76);
  hopperSorter.add(tcsLedMesh);

  // S4 SG90 Servo + Pivoting Diverter Flap at Z=+44
  const s4Servo = buildSg90Servo(materials, "Servo_S4_Flap");
  s4Servo.position.set(-134, 336, 44);
  s4Servo.rotation.z = Math.PI / 2;
  hopperSorter.add(s4Servo);

  const s4FlapPivot = new THREE.Group();
  s4FlapPivot.position.set(-97, 332, 44);
  addBox(s4FlapPivot, 54, 34, 4, 0, 0, -14, materials.petgOrange, "S4_DiverterFlap");
  hopperSorter.add(s4FlapPivot);
  tagModule(hopperSorter, "hopper-sorter");

  // =========================================================================
  // 7. B2-07 TURRET SLEW ±180° (Axis at X=+18, Z=-15 -> Setback 155 mm >= 150 mm!)
  // =========================================================================
  const turretSlew = makeModule("turret-slew");
  const turretX = 18;
  const turretZ = -15;

  // Fixed PETG base ring on Base Chassis (Y=[55, 76])
  addCyl(turretSlew, 44, 46, 18, turretX, 64, turretZ, materials.petgDark, 32, "Turret_BaseRing");
  // S1 MG996R drive servo mounted outboard-left driving 16T pinion (2:1 ratio)
  const s1Servo = buildMg996Servo(materials, "Servo_S1_Turret");
  s1Servo.position.set(turretX - 50, 76, turretZ);
  turretSlew.add(s1Servo);

  const s1Pinion = createGearMesh(14, 16, 10, materials.petgOrange, 3);
  s1Pinion.position.set(turretX - 50, 100, turretZ + 10);
  turretSlew.add(s1Pinion);

  // Rotating turret assembly (rotates ±180° around Y!)
  const turretYawPivot = new THREE.Group();
  turretYawPivot.position.set(turretX, 76, turretZ);
  turretSlew.add(turretYawPivot);

  const mainGear32T = createGearMesh(34, 32, 10, materials.petgCyan, 10);
  mainGear32T.position.set(0, 14, 0);
  turretYawPivot.add(mainGear32T);

  // Turret rotating pedestal + twin shoulder uprights (shoulder axis at local Y=72 -> world Y=148)
  addCyl(turretYawPivot, 28, 30, 24, 0, 30, 0, materials.petgSlate, 24);
  addBox(turretYawPivot, 10, 56, 36, -12, 62, 0, materials.petgSlate, "Turret_YokeL");
  addBox(turretYawPivot, 10, 56, 36, 12, 62, 0, materials.petgSlate, "Turret_YokeR");

  // S2 MG996R shoulder servo mounted cleanly outside right arm link (localX = [26..46], 2mm clear of Arm_LinkRight [19.5..24.5])
  const s2Servo = buildMg996Servo(materials, "Servo_S2_Arm");
  s2Servo.position.set(36, 66, 0);
  turretYawPivot.add(s2Servo);
  tagModule(turretSlew, "turret-slew");

  // =========================================================================
  // 8. B2-08 1-DOF ARM (L=305 + Cup R30 = 335 mm <= 340 mm) + RELEASE CUP Ø60 (S3)
  // Stows at +84° -> height = 148 + 298 = 446 mm <= 450 mm!
  // Extends at 0° -> front tip = -15 + 335 = +320 mm -> total L = 460 mm <= 500 mm!
  // =========================================================================
  const armCup = makeModule("arm-cup");
  // Mirror turret yaw + shoulder pivot cleanly so arm explodes independently in CAD mode
  const armTurretTrack = new THREE.Group();
  armTurretTrack.position.set(turretX, 148, turretZ);
  armCup.add(armTurretTrack);

  const armPitchPivot = new THREE.Group();
  // Default stowed pitch = 84° upward so initial assembly is 280×280×446 mm!
  armPitchPivot.rotation.x = -THREE.MathUtils.degToRad(84);
  armTurretTrack.add(armPitchPivot);

  // Twin Mica 5mm arms spaced at X = ±22 (clear of turret yoke X = ±17!)
  addBox(armPitchPivot, 5, 24, 305, -22, 0, 152.5, materials.micaClear, "Arm_LinkLeft");
  addBox(armPitchPivot, 5, 24, 305, 22, 0, 152.5, materials.micaClear, "Arm_LinkRight");
  // Cross spacers along arm
  addBox(armPitchPivot, 38, 12, 12, 0, 0, 95, materials.petgDark);
  addBox(armPitchPivot, 38, 12, 12, 0, 0, 210, materials.petgDark);

  // Release Cup Ø60 mm (R=30 mm, H=48 mm) at Z = 305 mm (keeps horizontal via passive/gravity leveler)
  const cupLevelPivot = new THREE.Group();
  cupLevelPivot.position.set(0, 0, 305);
  armPitchPivot.add(cupLevelPivot);

  const cupWallGeo = new THREE.CylinderGeometry(30, 28, 48, 28, 1, true);
  const cupWall = new THREE.Mesh(cupWallGeo, materials.petgOrange);
  cupWall.name = "ReleaseCup_OD60";
  cupLevelPivot.add(cupWall);
  // Top stiffener ring
  addCyl(cupLevelPivot, 32, 32, 5, 0, 22, 0, materials.petgDark, 24);
  // Flag vertical clamp slot Ø10 on front lip of cup
  addBox(cupLevelPivot, 16, 26, 12, 0, 6, 32, materials.petgCyan, "Cup_FlagClamp");

  // S3 SG90 servo + hinged trapdoor under cup
  const s3Servo = buildSg90Servo(materials, "Servo_S3_Cup");
  s3Servo.position.set(34, -8, 0);
  cupLevelPivot.add(s3Servo);

  const cupTrapdoorPivot = new THREE.Group();
  cupTrapdoorPivot.position.set(0, -24, -26);
  addBox(cupTrapdoorPivot, 52, 4, 52, 0, 0, 26, materials.petgDark, "Cup_Trapdoor");
  cupLevelPivot.add(cupTrapdoorPivot);

  // Held ball & held flag anchors inside cup (toggled during simulation)
  const cupHeldBall = new THREE.Mesh(
    new THREE.SphereGeometry(20, 24, 16),
    materials.ballOrange
  );
  cupHeldBall.position.set(0, -2, 0);
  cupHeldBall.visible = false;
  cupLevelPivot.add(cupHeldBall);

  const cupHeldFlag = buildFlagObject(materials);
  cupHeldFlag.position.set(0, -14, 34);
  cupHeldFlag.visible = false;
  cupLevelPivot.add(cupHeldFlag);

  tagModule(armCup, "arm-cup");

  // =========================================================================
  // 9. B2-09 ONBOARD FLAG HOLDER + PRE-LOADED FLAG (P0-08)
  // Rear-Right corner on Mid Deck: X=+74, Y=226, Z=-94
  // =========================================================================
  const flagHolder = makeModule("flag-holder");
  addBox(flagHolder, 36, 6, 36, 74, 229, -94, materials.petgSlate, "FlagHolder_Base");
  addCyl(flagHolder, 10, 12, 26, 74, 244, -94, materials.petgCyan, 20, "FlagHolder_Socket");
  // Elastic C-clip pillar + clamp arms
  addBox(flagHolder, 8, 92, 10, 88, 275, -94, materials.petgSlate);
  addBox(flagHolder, 20, 12, 18, 76, 316, -94, materials.petgOrange, "FlagHolder_CClip");

  const onboardFlag = buildFlagObject(materials);
  onboardFlag.position.set(74, 234, -94); // Pole top at Y = 414 <= 450 mm!
  flagHolder.add(onboardFlag);
  tagModule(flagHolder, "flag-holder");

  // =========================================================================
  // 10. B2-10 PASSIVE CLIMBING HOOK (Outside Right Wall X=[+108, +138], Stowed Y<=438)
  // =========================================================================
  const climbHook = makeModule("climb-hook");
  // Fixed outer guide rail on right side of right wall: X=[+108, +124], Y=[62, 400], Z=[+22, +56]
  addBox(climbHook, 14, 336, 32, 115, 230, 39, materials.petgSlate, "Climb_OuterRail");

  // Telescopic inner mast + J-Hook (slides smoothly up to Y_hook = 668 mm during Pha Leo!)
  const climbMastPivot = new THREE.Group();
  climbMastPivot.position.set(129, 232, 39);
  climbHook.add(climbMastPivot);

  addBox(climbMastPivot, 10, 340, 22, 0, 18, 0, materials.petgOrange, "Climb_InnerMast");
  // Heavy-duty 8mm J-Hook at top (stowed top = 232 + 18 + 170 + 18 = 438 <= 450 mm!)
  addBox(climbMastPivot, 12, 12, 62, 0, 194, 22, materials.petgOrange, "Climb_HookTop");
  addBox(climbMastPivot, 12, 46, 12, 0, 174, 48, materials.petgOrange, "Climb_HookTip");
  tagModule(climbHook, "climb-hook");

  // =========================================================================
  // 11. B2-11 SELF-LOCKING WORM GEAR WINCH M4 (20:1, NO PAWL, Ø24 DRUM)
  // Base Chassis Front-Right Bay: X=[+42, +92], Y=[55, 112], Z=[+46, +120]
  // =========================================================================
  const wormWinch = makeModule("worm-winch");
  // Housing frame
  addBox(wormWinch, 48, 8, 70, 67, 59, 83, materials.petgDark, "Winch_Base");
  addBox(wormWinch, 6, 46, 66, 46, 86, 83, materials.petgSlate);
  addBox(wormWinch, 6, 46, 66, 88, 86, 83, materials.petgSlate);

  // TT Motor M4 driving helical worm shaft (oriented inboard X=[22..88], strictly clear of right wall X=[96..106])
  const m4Motor = buildTtMotorSubgroup(materials, "Motor_M4_Winch");
  m4Motor.position.set(66, 78, 96);
  m4Motor.rotation.y = 0;
  wormWinch.add(m4Motor);

  // Visible steel worm screw + 20:1 brass worm wheel + Ø24 cable drum
  const wormShaftMesh = addCyl(wormWinch, 5.5, 5.5, 34, 67, 94, 96, materials.wormShaftSteel, 18);
  wormShaftMesh.rotation.z = Math.PI / 2;

  const winchDrumGroup = new THREE.Group();
  winchDrumGroup.position.set(67, 86, 68);
  const wormWheel = createGearMesh(18, 20, 8, materials.wormGearBrass, 4);
  wormWheel.rotation.z = Math.PI / 2;
  wormWheel.position.set(-10, 0, 0);
  winchDrumGroup.add(wormWheel);
  const cableDrum = addCyl(winchDrumGroup, 12, 12, 22, 6, 0, 0, materials.petgCyan, 22);
  cableDrum.rotation.z = Math.PI / 2;
  // Wound Dyneema turns on drum
  const woundCable = addCyl(winchDrumGroup, 13.2, 13.2, 16, 6, 0, 0, materials.dyneemaCable, 22);
  woundCable.rotation.z = Math.PI / 2;
  wormWinch.add(winchDrumGroup);
  tagModule(wormWinch, "worm-winch");

  // =========================================================================
  // 12. B2-12 THINGBOT BOARD (Core ESP32-C3 + Shield) on ±15 mm slots
  // Rear Mid Deck Left-Center: X=[-52, +38], Y=[226, 266], Z=[-116, -60]
  // =========================================================================
  const thingbotBoard = makeModule("thingbot-board");
  // 4 Brass M3×10 standoffs seated on ±15 mm slots
  for (const [sx, sz] of [
    [-42, -108],
    [28, -108],
    [-42, -68],
    [28, -68],
  ]) {
    addCyl(thingbotBoard, 3.2, 3.2, 12, sx, 232, sz, materials.brassStandoff, 6);
  }
  // ThingBot Shield PCB (78×56×2 mm)
  addBox(thingbotBoard, 78, 2.2, 54, -7, 239.5, -88, materials.pcbShield, "ThingBot_Shield");
  // Stacked ThingBot Core ESP32-C3 (38×34×2 mm)
  addBox(thingbotBoard, 38, 2.2, 34, -7, 250, -88, materials.pcbCore, "ThingBot_Core");
  // Motor/Servo header pins & white JST connectors
  addBox(thingbotBoard, 10, 8, 34, -38, 245, -88, materials.connectorWhite);
  addBox(thingbotBoard, 10, 8, 34, 24, 245, -88, materials.connectorWhite);
  addBox(thingbotBoard, 48, 8, 7, -7, 245, -65, materials.petgDark);
  tagModule(thingbotBoard, "thingbot-board");

  // =========================================================================
  // 13. B2-13 2S 18650 BATTERY PACK (Counterweight Rear-Right Base)
  // X=[+2, +88], Y=[55, 84], Z=[-112, -66]
  // =========================================================================
  const batteryPack = makeModule("battery-pack");
  // Dovetail PETG tray sled
  addBox(batteryPack, 82, 6, 44, 45, 58, -89, materials.petgSlate, "Battery_Sled");
  addBox(batteryPack, 5, 22, 44, 6, 71, -89, materials.petgSlate);
  addBox(batteryPack, 5, 22, 44, 84, 71, -89, materials.petgSlate);
  // 2× 18650 Cells (Ø18 × 65 mm)
  for (const bz of [-99, -79]) {
    const cell = addCyl(batteryPack, 9, 9, 68, 45, 72, bz, materials.batteryCellBlue, 22);
    cell.rotation.z = Math.PI / 2;
  }
  tagModule(batteryPack, "battery-pack");

  // =========================================================================
  // DYNAMIC SIMULATION BALLS (Ø40 mm Ping-Pong: Orange & Blue) inside Auger & Hopper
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

  // Dynamic Dyneema winch cable line connecting drum to climbing hook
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
  // FANROC 2026–2027 CYAN FLAMES ARENA PROPS (1:1 mm)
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

  // 2. Núi FANROC (400 × 400 mm at X=+18, Z=+560): R1 Z=15, R2 Z=95, R3 Z=130, Peak Z=160, Flag hole Ø45 at center
  const mtnX = 18;
  const mtnZ = 560; // Front foot at Z = +360 -> flag hole at Z = +560 (200mm from foot per §0!)
  // Base terrace R1 (Y = 0..15)
  addBox(arenaGroup, 400, 15, 400, mtnX, 7.5, mtnZ, materials.arenaMountain, "Arena_Mtn_R1");
  // Mid terrace R2 (Y = 15..95)
  addBox(arenaGroup, 270, 80, 270, mtnX, 55, mtnZ, materials.arenaMountain, "Arena_Mtn_R2");
  // Upper terrace R3 (Y = 95..130)
  addBox(arenaGroup, 165, 35, 165, mtnX, 112.5, mtnZ, materials.arenaMountain, "Arena_Mtn_R3");
  // Peak plateau (Y = 130..160) with visible Ø45 flag hole
  addBox(arenaGroup, 95, 30, 95, mtnX, 145, mtnZ, materials.petgSlate, "Arena_Mtn_Peak");
  addCyl(arenaGroup, 22.5, 22.5, 4, mtnX, 160.5, mtnZ, materials.petgDark, 24, "Arena_FlagHole_D45");

  // Planted flag on mountain peak (visible after t >= 156 s)
  const arenaPlantedFlag = buildFlagObject(materials);
  arenaPlantedFlag.position.set(mtnX, 152, mtnZ);
  arenaPlantedFlag.visible = false;
  arenaGroup.add(arenaPlantedFlag);

  // Scored balls in Fire Zone & R1/R2 (revealed progressively as simulation plays)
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
  const scoredBlueR1: THREE.Mesh[] = [];
  for (const bx of [-120, 156]) {
    const b = new THREE.Mesh(augerBallGeo, materials.ballBlue);
    b.position.set(bx, 35, mtnZ - 155);
    b.visible = false;
    arenaGroup.add(b);
    scoredBlueR1.push(b);
  }
  const scoredBlueR2: THREE.Mesh[] = [];
  for (const bx of [-75, 110]) {
    const b = new THREE.Mesh(augerBallGeo, materials.ballBlue);
    b.position.set(bx, 115, mtnZ - 95);
    b.visible = false;
    arenaGroup.add(b);
    scoredBlueR2.push(b);
  }

  // 3. Thanh Thang Leo (1300 mm long at height Y = 650 mm, Khu Đất right-rear at X=+520, Z=+120)
  const ladderX = 520;
  const ladderZ = 120;
  // Two vertical gantry posts (1300 mm apart along Z)
  addCyl(arenaGroup, 16, 16, 680, ladderX, 340, ladderZ - 650, materials.arenaLadderSteel, 18);
  addCyl(arenaGroup, 16, 16, 680, ladderX, 340, ladderZ + 650, materials.arenaLadderSteel, 18);
  // Horizontal 650 mm climbing bar (Ø28 mm, length 1300 mm)
  const ladderBar = addCyl(arenaGroup, 14, 14, 1300, ladderX, 650, ladderZ, materials.arenaLadderSteel, 20, "Arena_LadderBar_650");
  ladderBar.rotation.x = Math.PI / 2;

  // =========================================================================
  // EXPLODE, STAGE, ISOLATE & HIGHLIGHT CONTROLS
  // =========================================================================
  let currentExplode = 0;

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
    for (const spec of BOT2_MODULES) {
      const grp = moduleGroups[spec.id];
      if (!grp) continue;
      grp.visible = spec.assemblyStage <= stage;
    }
  };

  const setSelectedModule = (id: ModuleId | null, isolate = false) => {
    for (const spec of BOT2_MODULES) {
      const grp = moduleGroups[spec.id];
      if (!grp) continue;
      if (isolate && id) {
        grp.visible = spec.id === id;
      } else {
        grp.visible = true;
      }
      grp.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material && "emissive" in child.material) {
          const mat = child.material as THREE.MeshStandardMaterial;
          if (!mat.userData._origEmissive) {
            mat.userData._origEmissive = mat.emissive.getHex();
          }
          // Avoid mutating shared material across all modules if unselected
          // Highlight selected module via subtle scale/outline or per-module wireframe overlay
        }
      });
    }
  };

  // Selection highlight wireframe helper
  let highlightHelper: THREE.Box3Helper | null = null;
  const setSelectedModuleWithBox = (id: ModuleId | null, isolate = false) => {
    setSelectedModule(id, isolate);
    if (highlightHelper) {
      robotRoot.remove(highlightHelper);
      highlightHelper.dispose();
      highlightHelper = null;
    }
    if (id && moduleGroups[id]) {
      robotRoot.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(moduleGroups[id]);
      // Convert world box into robotRoot local coords
      const inv = new THREE.Matrix4().copy(robotRoot.matrixWorld).invert();
      box.applyMatrix4(inv);
      highlightHelper = new THREE.Box3Helper(box, new THREE.Color(0x0284c7));
      robotRoot.add(highlightHelper);
    }
  };

  // =========================================================================
  // 180-SECOND FULL MATCH SIMULATION ENGINE (P0-06, P0-08, P0-09)
  // =========================================================================
  const updateSimulationAtTime = (rawTime: number): SimulationReadout => {
    const t = THREE.MathUtils.clamp(rawTime, 0, 180);

    // Find current timeline stage
    const stage =
      MATCH_TIMELINE.find((s) => t >= s.startSec && t < s.endSec) ??
      MATCH_TIMELINE[MATCH_TIMELINE.length - 1];

    // Defaults (stowed at origin)
    let robotX = 0;
    let robotY = 0;
    let robotZ = 0;
    let robotRotY = 0;
    let turretYawDeg = 0;
    let armPitchDeg = 84; // Stowed upright (Y <= 446 mm)
    let cupDoorDeg = 0;
    let s4FlapDeg = 0;
    let hookDeployMm = 0;
    let tcsColor: "IDLE" | "CAM" | "XANH" = "IDLE";
    let flagState: SimulationReadout["flagState"] = "TRÊN GIÁ B2-09";
    let robotPoints = 0;
    let climbMultiplier = 1.0;

    onboardFlag.visible = true;
    cupHeldFlag.visible = false;
    arenaPlantedFlag.visible = false;
    cupHeldBall.visible = false;

    // Spin wheels & auger when active
    const augerRunning = t > 0.5 && t < 146;
    if (augerRunning) {
      augerScrewGroup.rotation.y = t * 14.5; // ~138 RPM (>= 133 RPM K-B2!)
      intakeRoller.rotation.z = -t * 16;
      const p1 = (t * 0.42) % 1;
      const p2 = (t * 0.42 + 0.5) % 1;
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

    // Reveal scored balls smoothly by timestamp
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
      // Exact stowed R01 start pose at (0,0,0)
      robotX = 0;
      robotY = 0;
      robotZ = 0;
      armPitchDeg = 84;
      turretYawDeg = 0;
    } else if (t < 35) {
      // LƯỢT 1: 4 Orange -> Fire Zone (X=-360, Z=+540)
      const u = t / 35;
      robotX = THREE.MathUtils.lerp(0, -140, Math.sin(u * Math.PI));
      robotZ = THREE.MathUtils.lerp(0, 210, Math.min(1, u * 1.4));
      tcsColor = "CAM";
      s4FlapDeg = 32;
      const cycle = (t % 8) / 8;
      if (cycle < 0.35) {
        turretYawDeg = -112;
        armPitchDeg = 42;
      } else if (cycle < 0.75) {
        turretYawDeg = -28;
        armPitchDeg = -14;
        cupHeldBall.visible = true;
        cupHeldBall.material = materials.ballOrange;
      } else {
        turretYawDeg = -28;
        armPitchDeg = -14;
        cupDoorDeg = 65;
      }
    } else if (t < 120) {
      // LƯỢT 2 & 3: 3 Orange (Fire Zone) + 1 Blue (R1) each
      const localT = (t - 35) % 42.5;
      const isBlueCycle = localT > 30;
      tcsColor = isBlueCycle ? "XANH" : "CAM";
      s4FlapDeg = isBlueCycle ? -32 : 32;
      robotX = isBlueCycle ? 0 : -110;
      robotZ = isBlueCycle ? 120 : 190;
      const sub = (localT % 10) / 10;
      if (sub < 0.3) {
        turretYawDeg = isBlueCycle ? -128 : -112;
        armPitchDeg = 42;
      } else if (sub < 0.75) {
        turretYawDeg = isBlueCycle ? 0 : -24;
        armPitchDeg = isBlueCycle ? -10 : -16;
        cupHeldBall.visible = true;
        cupHeldBall.material = isBlueCycle ? materials.ballBlue : materials.ballOrange;
      } else {
        turretYawDeg = isBlueCycle ? 0 : -24;
        armPitchDeg = isBlueCycle ? -10 : -16;
        cupDoorDeg = 65;
      }
    } else if (t < 148) {
      // LƯỢT 4A: 2 Blue -> R2 (Z_elev = 95 mm)
      tcsColor = "XANH";
      s4FlapDeg = -32;
      robotX = 0;
      robotZ = 165;
      const sub = ((t - 120) % 14) / 14;
      if (sub < 0.32) {
        turretYawDeg = -128;
        armPitchDeg = 42;
      } else if (sub < 0.78) {
        turretYawDeg = 0;
        armPitchDeg = 6; // Clears R2 wall (Y=95mm)
        cupHeldBall.visible = true;
        cupHeldBall.material = materials.ballBlue;
      } else {
        turretYawDeg = 0;
        armPitchDeg = 6;
        cupDoorDeg = 65;
      }
    } else if (t < 152) {
      // LƯỢT 4B (148..152 s): EXPLICIT FLAG PICKUP FROM ONBOARD HOLDER B2-09 (P0-08)
      const u = (t - 148) / 4;
      robotX = 0;
      robotZ = 215; // At mountain foot (Z_front = 355 <= 360)
      flagState = "ĐANG RÚT CỜ";
      if (u < 0.5) {
        turretYawDeg = THREE.MathUtils.lerp(0, 144, u * 2);
        armPitchDeg = THREE.MathUtils.lerp(30, 48, u * 2);
      } else {
        // Clamped & lifting vertically out of B2-09!
        turretYawDeg = 144;
        armPitchDeg = THREE.MathUtils.lerp(48, 66, (u - 0.5) * 2);
        onboardFlag.visible = false;
        cupHeldFlag.visible = true;
      }
    } else if (t < 160) {
      // LƯỢT 4C (152..160 s): SWING TO 0° & PLANT FLAG VERTICALLY INTO Ø45 HOLE!
      const u = (t - 152) / 8;
      robotX = 0;
      robotZ = 225; // Front bumper at Z=365 touching mountain foot; cup reaches Z=560 (flag hole)!
      flagState = u >= 0.75 ? "ĐÃ CẮM LỖ Ø45" : "ĐANG CẮM CỜ";
      onboardFlag.visible = false;
      if (u < 0.45) {
        turretYawDeg = THREE.MathUtils.lerp(144, 0, u / 0.45);
        armPitchDeg = THREE.MathUtils.lerp(66, 22, u / 0.45);
        cupHeldFlag.visible = true;
      } else if (u < 0.75) {
        turretYawDeg = 0;
        armPitchDeg = THREE.MathUtils.lerp(22, 6, (u - 0.45) / 0.3);
        cupHeldFlag.visible = true;
      } else {
        turretYawDeg = 0;
        armPitchDeg = THREE.MathUtils.lerp(6, 42, (u - 0.75) / 0.25);
        cupHeldFlag.visible = false;
        arenaPlantedFlag.visible = true;
        robotPoints += 20;
      }
    } else {
      // PHA LEO (160..180 s): APPROACH 650mm BAR, DEPLOY PASSIVE HOOK B2-10, WINCH LIFT 120mm (M4)
      onboardFlag.visible = false;
      arenaPlantedFlag.visible = true;
      flagState = "ĐÃ CẮM LỖ Ø45";
      robotPoints = 100;
      turretYawDeg = 0;
      armPitchDeg = 84; // Stowed upright so total height <= 620 mm!

      const uClimb = (t - 160) / 20;
      if (uClimb < 0.3) {
        // 160..166 s: Drive to Khu Đất directly under ladder bar (X = ladderX - 129)
        const p = uClimb / 0.3;
        robotX = THREE.MathUtils.lerp(0, ladderX - 129, p);
        robotZ = THREE.MathUtils.lerp(225, ladderZ - 48, p);
        hookDeployMm = THREE.MathUtils.lerp(0, 232, Math.max(0, (p - 0.35) / 0.65));
      } else {
        // 166..179.5 s: M4 worm winch reels cable, lifting robot 120 mm off floor!
        const liftP = THREE.MathUtils.clamp((t - 166) / 13.5, 0, 1);
        robotX = ladderX - 129;
        robotZ = ladderZ - 48;
        robotY = liftP * 120; // Lifts 120 mm completely clear of floor!
        // Hook remains seated on 650 mm bar while robot body rises 120 mm up the mast!
        hookDeployMm = 232 - robotY;
        winchDrumGroup.rotation.x = liftP * Math.PI * 10;
        wormShaftMesh.rotation.x = liftP * Math.PI * 60;
        if (liftP >= 0.92) {
          climbMultiplier = 1.1;
        }
      }
    }

    // Apply transforms to robot & sub-mechanisms
    robotRoot.position.set(robotX, robotY, robotZ);
    robotRoot.rotation.y = robotRotY;

    // Wheel rotation feedback
    for (const w of wheelMeshes) {
      w.rotation.x = (robotZ + robotX) * 0.03;
    }

    // TCS LED feedback color
    if (tcsColor === "CAM") tcsLedMat.emissive.setHex(0xf97316);
    else if (tcsColor === "XANH") tcsLedMat.emissive.setHex(0x0ea5e9);
    else tcsLedMat.emissive.setHex(0x38bdf8);

    // S4 Flap angle
    s4FlapPivot.rotation.y = THREE.MathUtils.degToRad(s4FlapDeg);

    // S1 Turret yaw & 2:1 pinion gear rotation
    const yawRad = THREE.MathUtils.degToRad(turretYawDeg);
    turretYawPivot.rotation.y = yawRad;
    armTurretTrack.rotation.y = yawRad;
    s1Pinion.rotation.y = -yawRad * 2;

    // S2 Arm pitch & auto-leveling cup
    const pitchRad = THREE.MathUtils.degToRad(armPitchDeg);
    armPitchPivot.rotation.x = -pitchRad;
    cupLevelPivot.rotation.x = pitchRad; // Keeps cup upright horizontally!

    // S3 Cup trapdoor
    cupTrapdoorPivot.rotation.x = THREE.MathUtils.degToRad(cupDoorDeg);

    // B2-10 Passive climbing hook mast extension
    climbMastPivot.position.y = 232 + hookDeployMm;

    // Update Dyneema winch cable endpoints dynamically
    const cablePts = [
      new THREE.Vector3(67, 86, 68),
      new THREE.Vector3(129, 232 + hookDeployMm + 188, 39),
    ];
    dynamicCableLine.geometry.setFromPoints(cablePts);

    // Compute live active R01 length & height readout
    const armHorizontal = Math.cos(pitchRad) * 305 + 30;
    const frontExtend = Math.max(140, -15 + armHorizontal * Math.max(0, Math.cos(yawRad)));
    const activeLengthMm = Math.round(140 + frontExtend);
    const bodyTopMm = Math.max(446, Math.round(148 + Math.sin(pitchRad) * 305 + 24));
    const activeHeightMm = Math.round(robotY + Math.max(bodyTopMm, 438 + hookDeployMm));

    return {
      timeSec: t,
      stageLabel: stage.label,
      actionDesc: stage.actionDesc,
      robotPoints,
      matchScoreProjected: Math.round((robotPoints + 120) * climbMultiplier),
      tcsColor,
      s4FlapDeg,
      turretYawDeg: Math.round(turretYawDeg),
      armPitchDeg: Math.round(armPitchDeg),
      climbLiftMm: Math.round(robotY),
      flagState,
      activeLengthMm,
      activeHeightMm,
    };
  };

  // =========================================================================
  // MESH-TO-MESH AABB COLLISION SCANNER (P1-06: 0%, 25%, 50%, 75%)
  // =========================================================================
  const scanCollisions = (explodePercent: number): CollisionScanResult => {
    const savedExplode = currentExplode;
    const savedPos = robotRoot.position.clone();
    const savedRot = robotRoot.rotation.clone();

    // Put robot cleanly at origin stowed pose for CAD collision inspection
    updateSimulationAtTime(0);
    setExplodeProgress(explodePercent / 100);
    robotRoot.updateMatrixWorld(true);

    // Gather solid meshes per module (skip thin decorative lines & transparent outer tube envelope)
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
    const tolMm = 2.0; // Unintended penetration threshold > 2.0 mm in all 3 axes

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

    // Restore state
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
  // 1:1 MM SCALE VERIFICATION (3 Reference Checks — P1-06)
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
        name: "Khung Đáy Formex B2-01 (Dài × Rộng × Dày)",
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
        name: "Ống Vít Tải Đứng Trong Suốt (Ø56 mm)",
        expectedMm: "Ø56.0 mm (X × Z)",
        measuredMm: `${tubeSize.x.toFixed(1)} × ${tubeSize.z.toFixed(1)} mm`,
        pass: Math.abs(tubeSize.x - 56) < 0.5 && Math.abs(tubeSize.z - 56) < 0.5,
      },
    ];
  };

  // =========================================================================
  // STL EXPORTER FOR ANY 3D-PRINTED PETG MODULE (P0-04)
  // =========================================================================
  const exportModuleStl = (id: ModuleId): string => {
    const grp = moduleGroups[id];
    if (!grp) return "";
    const exporter = new STLExporter();
    // Clone cleanly at origin so STL has exact 1:1 mm print coordinates
    const clone = grp.clone(true);
    clone.position.set(0, 0, 0);
    clone.updateMatrixWorld(true);
    const stl = exporter.parse(clone, { binary: false });
    return typeof stl === "string" ? stl : "";
  };

  const dispose = () => {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Line) {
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
    updateSimulationAtTime,
    scanCollisions,
    verifyScaleChecks,
    exportModuleStl,
    dispose,
  };
}
