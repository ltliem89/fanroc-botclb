import * as THREE from "three";
import type { CalibrationParams, ModuleId } from "../data/thingbotSpecs";
import type { CadMaterialLibrary } from "./materials";

// Scale convention: 1 Three.js unit = 10 mm -> 1 mm = 0.1 unit
export const MM = 0.1;

export interface BuiltModuleNode {
  id: ModuleId;
  group: THREE.Group;
  assembledPosition: THREE.Vector3;
  explodeDelta: THREE.Vector3;
  assemblyStage: number;
  // Sub-groups that move radially during explode (e.g. left/right wheels & motors)
  radialChildren?: Array<{
    obj: THREE.Object3D;
    assembledPos: THREE.Vector3;
    explodeDelta: THREE.Vector3;
  }>;
}

export interface BuiltRobotAssembly {
  root: THREE.Group;
  modules: Map<ModuleId, BuiltModuleNode>;
  guideLinesGroup: THREE.Group;
  limitBoxGroup: THREE.Group;
  dispose: () => void;
}

function tagModuleRecursive(obj: THREE.Object3D, moduleId: ModuleId) {
  obj.traverse((child) => {
    child.userData.moduleId = moduleId;
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });
}

function addRectHole(
  shape: THREE.Shape,
  cx: number,
  cy: number,
  w: number,
  h: number
) {
  const path = new THREE.Path();
  path.moveTo(cx - w / 2, cy - h / 2);
  path.lineTo(cx + w / 2, cy - h / 2);
  path.lineTo(cx + w / 2, cy + h / 2);
  path.lineTo(cx - w / 2, cy + h / 2);
  path.closePath();
  shape.holes.push(path);
}

function addSlotHole(
  shape: THREE.Shape,
  cx: number,
  cy: number,
  length: number,
  width: number,
  vertical = false
) {
  const path = new THREE.Path();
  const r = width / 2;
  const half = Math.max(0.01, length / 2 - r);
  if (!vertical) {
    path.absarc(cx - half, cy, r, Math.PI / 2, (Math.PI * 3) / 2, false);
    path.absarc(cx + half, cy, r, -Math.PI / 2, Math.PI / 2, false);
  } else {
    path.absarc(cx, cy - half, r, Math.PI, Math.PI * 2, false);
    path.absarc(cx, cy + half, r, 0, Math.PI, false);
  }
  path.closePath();
  shape.holes.push(path);
}

/**
 * 1. MAIN BASE CHASSIS PLATE (TB-01)
 * 196 x 132 x t mm with real 60-degree female dovetail notches on Left/Right/Front,
 * rear battery dovetail rail guide, 4 riser tab-and-slot mortises, and wire slots.
 */
function buildBaseChassis(
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): THREE.Group {
  const group = new THREE.Group();
  const t = cal.micaThicknessMm * MM;
  const halfW = (132 / 2) * MM; // X: ±66mm
  const halfL = (196 / 2) * MM; // Y in shape -> Z in world: ±98mm

  // Build 2D laser-cut contour with 60° dovetail notches along ±X and +Z nose
  const shape = new THREE.Shape();
  const c = 8 * MM; // corner chamfer
  // Dovetail side notch geometry (female pocket cut inward by 4.5mm)
  const dtDepth = 4.5 * MM;
  const dtMouth = 11.4 * MM; // narrower entrance
  const dtBase = 16.0 * MM; // wider inner root (60 deg flare)
  const zNotches = [-52 * MM, 52 * MM];

  // Start rear-left after chamfer (-halfW + c, -halfL)
  shape.moveTo(-halfW + c, -halfL);
  // Rear edge (-Z) with center battery guide notch
  shape.lineTo(-14 * MM, -halfL);
  shape.lineTo(-11 * MM, -halfL + 4 * MM);
  shape.lineTo(11 * MM, -halfL + 4 * MM);
  shape.lineTo(14 * MM, -halfL);
  shape.lineTo(halfW - c, -halfL);
  shape.lineTo(halfW, -halfL + c);

  // Right edge (+X) going from -Z to +Z with 2 female 60° dovetail mortises
  for (const zn of zNotches) {
    shape.lineTo(halfW, zn - dtMouth / 2);
    shape.lineTo(halfW - dtDepth, zn - dtBase / 2);
    shape.lineTo(halfW - dtDepth, zn + dtBase / 2);
    shape.lineTo(halfW, zn + dtMouth / 2);
  }
  shape.lineTo(halfW, halfL - c);
  shape.lineTo(halfW - c, halfL);

  // Front edge (+Z) with central 60° dovetail pocket for Front Servo Mount
  const noseMouth = 20 * MM;
  const noseBase = 26 * MM;
  const noseDepth = 5.5 * MM;
  shape.lineTo(noseMouth / 2, halfL);
  shape.lineTo(noseBase / 2, halfL - noseDepth);
  shape.lineTo(-noseBase / 2, halfL - noseDepth);
  shape.lineTo(-noseMouth / 2, halfL);

  shape.lineTo(-halfW + c, halfL);
  shape.lineTo(-halfW, halfL - c);

  // Left edge (-X) going from +Z to -Z with 2 female 60° dovetail mortises
  for (const zn of [...zNotches].reverse()) {
    shape.lineTo(-halfW, zn + dtMouth / 2);
    shape.lineTo(-halfW + dtDepth, zn + dtBase / 2);
    shape.lineTo(-halfW + dtDepth, zn - dtBase / 2);
    shape.lineTo(-halfW, zn - dtMouth / 2);
  }
  shape.lineTo(-halfW, -halfL + c);
  shape.closePath();

  // 4 rectangular tab-and-slot mortises for Vertical Risers TB-04
  const ribPositions: Array<[number, number]> = [
    [-46 * MM, 64 * MM],
    [46 * MM, 64 * MM],
    [-46 * MM, -64 * MM],
    [46 * MM, -64 * MM],
  ];
  for (const [rx, rz] of ribPositions) {
    addRectHole(shape, rx, rz, t + 0.2 * MM, 14 * MM);
  }

  // 2 central wire routing slots for TT motor cables M1-M4
  addSlotHole(shape, 0, 62 * MM, 26 * MM, 9 * MM, false);
  addSlotHole(shape, 0, -68 * MM, 26 * MM, 9 * MM, false);

  // 4 weight-reduction / cooling slots flanking the battery bay
  addSlotHole(shape, -38 * MM, 0, 32 * MM, 8 * MM, true);
  addSlotHole(shape, 38 * MM, 0, 32 * MM, 8 * MM, true);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: t,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  // Rotate so shape X -> world X, shape Y -> world +Z, extrusion -> +Y
  geo.rotateX(-Math.PI / 2);
  // Note: rotateX(-PI/2) maps shape +Y to world -Z, so let's mirror Z cleanly via rotateX(+PI/2) + translate
  geo.rotateX(Math.PI);
  geo.translate(0, t, 0);

  const plateMesh = new THREE.Mesh(geo, mats.micaBlack);
  group.add(plateMesh);

  // Central precision 60° sliding dovetail rail bonded/bolted onto base for Battery Bay (TB-03)
  const railShape = new THREE.Shape();
  railShape.moveTo(-12 * MM, 0);
  railShape.lineTo(12 * MM, 0);
  railShape.lineTo(14.5 * MM, 3.2 * MM);
  railShape.lineTo(-14.5 * MM, 3.2 * MM);
  railShape.closePath();

  const railGeo = new THREE.ExtrudeGeometry(railShape, {
    depth: 86 * MM,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 1,
  });
  railGeo.translate(0, t, -46 * MM);
  const railMesh = new THREE.Mesh(railGeo, mats.jointHighlight);
  group.add(railMesh);

  // Subtle brass M3 locking screw bosses at the 4 dovetail side pockets (visual mechanical precision)
  const bossGeo = new THREE.CylinderGeometry(0.28, 0.28, t + 0.08, 16);
  for (const side of [-1, 1]) {
    for (const zn of zNotches) {
      const boss = new THREE.Mesh(bossGeo, mats.steelFastener);
      boss.position.set(side * (halfW - 7.5 * MM), t * 0.5, zn);
      group.add(boss);
    }
  }

  // Front nose dovetail locking collar highlight
  const collarGeo = new THREE.BoxGeometry(22 * MM, 0.1, 4.5 * MM);
  const collar = new THREE.Mesh(collarGeo, mats.jointHighlight);
  collar.position.set(0, t + 0.03, halfL - 3.2 * MM);
  group.add(collar);

  group.position.y = 20 * MM;
  tagModuleRecursive(group, "chassis-base");
  return group;
}

/**
 * 2 & 3. LEFT / RIGHT 3D-PRINTED TT MOTOR POD (TB-02L / TB-02R)
 * Features two 60° male dovetail tenons engaging Base Chassis, dual C-clamp TT gearbox cradles,
 * arched 130-motor clearance pockets (37.5mm tall), alignment bosses, and reinforcing ribs.
 */
function buildMotorPod(
  side: -1 | 1,
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): THREE.Group {
  const group = new THREE.Group();
  const moduleId: ModuleId = side === -1 ? "motor-pod-left" : "motor-pod-right";
  const t = cal.micaThicknessMm * MM;

  // Inner edge sits flush against base plate edge at X = side * 66mm
  // Outer wall sits at X = side * 78mm (pod inner cavity wraps TT gearbox 18mm wide -> X from 57mm to 78mm)
  const basePlateBottomY = 20 * MM;
  const podBottomY = 18.3 * MM; // 18.3mm ground clearance
  const podLength = 162 * MM;

  // Main structural spine rail along outer face of the pod (X = side * 76.5mm)
  const outerWallGeo = new THREE.BoxGeometry(3.2 * MM, 28.0 * MM, podLength);
  const outerWall = new THREE.Mesh(outerWallGeo, mats.petgGray);
  outerWall.position.set(side * 76.4 * MM, 32.3 * MM, 0);
  group.add(outerWall);

  // Bottom skid-plate flange cradling both TT gearboxes
  const bottomFlangeGeo = new THREE.BoxGeometry(21.5 * MM, 3.0 * MM, podLength);
  const bottomFlange = new THREE.Mesh(bottomFlangeGeo, mats.petgDark);
  bottomFlange.position.set(side * 67.2 * MM, podBottomY + 1.5 * MM, 0);
  group.add(bottomFlange);

  // Top bridge rail with dual arched cutouts for 130 round motor cans (clearing 36.9mm envelope)
  const topRailGeo = new THREE.BoxGeometry(19.0 * MM, 3.2 * MM, podLength);
  const topRail = new THREE.Mesh(topRailGeo, mats.petgGray);
  topRail.position.set(side * 68.0 * MM, 44.8 * MM, 0);
  group.add(topRail);

  // 3 transverse bulkheads dividing Front & Rear TT motor bays + end bumpers
  const dividerZs = [-79.5 * MM, 0, 79.5 * MM];
  const dividerGeo = new THREE.BoxGeometry(21.0 * MM, 26.5 * MM, 3.2 * MM);
  for (const dz of dividerZs) {
    const div = new THREE.Mesh(dividerGeo, mats.petgDark);
    div.position.set(side * 67.4 * MM, 32.3 * MM, dz);
    group.add(div);
  }

  // Two 60° MALE DOVETAIL TENONS projecting inward into Base Chassis Plate notches at Z = ±52mm
  const dtShape = new THREE.Shape();
  const dtDepth = 4.3 * MM; // includes FDM clearance
  const dtMouth = 11.0 * MM;
  const dtBase = 15.6 * MM;
  // Build in X-Y plane where X=inward projection, Y=Z width
  dtShape.moveTo(0, -dtMouth / 2);
  dtShape.lineTo(-side * dtDepth, -dtBase / 2);
  dtShape.lineTo(-side * dtDepth, dtBase / 2);
  dtShape.lineTo(0, dtMouth / 2);
  dtShape.closePath();

  const dtGeo = new THREE.ExtrudeGeometry(dtShape, {
    depth: t - 0.02,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 1,
  });
  dtGeo.rotateX(Math.PI / 2);

  for (const zn of [-52 * MM, 52 * MM]) {
    const tenon = new THREE.Mesh(dtGeo, mats.jointHighlight);
    tenon.position.set(side * 66.0 * MM, basePlateBottomY + t - 0.01, zn);
    group.add(tenon);
  }

  // Axle exit collars (Ø9mm clearance rings) + M3 mounting screw heads at front/rear wheel axles (Z = ±53mm)
  const collarGeo = new THREE.TorusGeometry(4.6 * MM, 1.1 * MM, 12, 24);
  collarGeo.rotateY(Math.PI / 2);
  const screwGeo = new THREE.CylinderGeometry(2.6 * MM, 2.6 * MM, 2.2 * MM, 6);
  screwGeo.rotateZ(Math.PI / 2);

  for (const axleZ of [-53 * MM, 53 * MM]) {
    const collar = new THREE.Mesh(collarGeo, mats.petgDark);
    collar.position.set(side * 78.0 * MM, 32.5 * MM, axleZ);
    group.add(collar);

    // Pair of M3x30 fastener heads holding TT motor gearbox
    for (const yOff of [-8.75 * MM, 8.75 * MM]) {
      const bolt = new THREE.Mesh(screwGeo, mats.steelFastener);
      bolt.position.set(
        side * 78.6 * MM,
        32.5 * MM + yOff,
        axleZ + (axleZ > 0 ? -18 * MM : 18 * MM)
      );
      group.add(bolt);
    }
  }

  tagModuleRecursive(group, moduleId);
  return group;
}

/**
 * 4. SINGLE TT 1:48 GEAR MOTOR (70.0 x 22.3 x 36.9 mm)
 * Built as a detailed composite group: yellow ABS gearbox (46x22.3x18mm),
 * brushed steel 130 cylindrical DC motor can, copper/plastic endbell,
 * double-D white output shafts (Ø5.4mm, 3.7mm flats), and XH2.54-2P wire lead.
 */
function buildSingleTtMotor(
  side: -1 | 1,
  frontRear: -1 | 1,
  mats: CadMaterialLibrary
): THREE.Group {
  const motor = new THREE.Group();
  // Origin of local motor = wheel shaft centerline!
  // Gearbox extends from shaft (z=0) toward robot center (direction = -frontRear)
  const dirZ = -frontRear;

  // Yellow ABS gearbox housing (length 44mm, height 22.3mm, width 18.0mm)
  const gearboxGeo = new THREE.BoxGeometry(18.0 * MM, 22.3 * MM, 44.0 * MM);
  const gearbox = new THREE.Mesh(gearboxGeo, mats.ttYellowAbs);
  gearbox.position.set(0, 0, dirZ * 12.0 * MM);
  motor.add(gearbox);

  // Rounded front nose of gearbox around output shaft
  const noseGeo = new THREE.CylinderGeometry(11.15 * MM, 11.15 * MM, 18.0 * MM, 24);
  noseGeo.rotateZ(Math.PI / 2);
  const nose = new THREE.Mesh(noseGeo, mats.ttYellowAbs);
  nose.position.set(0, 0, -dirZ * 9.5 * MM);
  motor.add(nose);

  // Yellow retaining strap securing 130 motor to gearbox
  const strapGeo = new THREE.BoxGeometry(19.6 * MM, 5.5 * MM, 16.0 * MM);
  const strap = new THREE.Mesh(strapGeo, mats.ttYellowAbs);
  strap.position.set(0, 1.5 * MM, dirZ * 38.0 * MM);
  motor.add(strap);

  // 130 Brushed steel motor can (slightly flattened cylinder, diameter ~20.4mm, length 25mm)
  // Protrudes upward/inward creating the verified 36.9mm envelope height
  const canGeo = new THREE.CylinderGeometry(10.0 * MM, 10.0 * MM, 24.5 * MM, 24);
  canGeo.rotateX(Math.PI / 2);
  canGeo.scale(0.84, 1.0, 1.0); // Authentic 130 flat-sided motor profile
  const can = new THREE.Mesh(canGeo, mats.motorSteel);
  can.position.set(0, 3.2 * MM, dirZ * 45.5 * MM);
  motor.add(can);

  // Plastic endbell + copper brush terminals
  const endbellGeo = new THREE.CylinderGeometry(9.6 * MM, 9.6 * MM, 3.5 * MM, 20);
  endbellGeo.rotateX(Math.PI / 2);
  endbellGeo.scale(0.84, 1.0, 1.0);
  const endbell = new THREE.Mesh(endbellGeo, mats.connectorWhite);
  endbell.position.set(0, 3.2 * MM, dirZ * 59.0 * MM);
  motor.add(endbell);

  const termGeo = new THREE.BoxGeometry(1.2 * MM, 4.2 * MM, 2.2 * MM);
  for (const tx of [-4.2 * MM, 4.2 * MM]) {
    const term = new THREE.Mesh(termGeo, mats.copperAccent);
    term.position.set(tx, 3.2 * MM, dirZ * 61.5 * MM);
    motor.add(term);
  }

  // White Double-D output shaft (Ø5.4mm, flattened to 3.7mm across flats, protruding both sides)
  const shaftShape = new THREE.Shape();
  const r = 2.7 * MM;
  const flatHalf = 1.85 * MM;
  const angle = Math.asin(flatHalf / r);
  shaftShape.absarc(0, 0, r, -angle, angle, false);
  shaftShape.lineTo(-Math.cos(angle) * r, flatHalf);
  shaftShape.absarc(0, 0, r, Math.PI - angle, Math.PI + angle, false);
  shaftShape.lineTo(Math.cos(angle) * r, -flatHalf);
  shaftShape.closePath();

  const shaftGeo = new THREE.ExtrudeGeometry(shaftShape, {
    depth: 36.0 * MM,
    bevelEnabled: false,
  });
  shaftGeo.rotateY(Math.PI / 2);
  shaftGeo.translate(-18.0 * MM, 0, 0);
  const shaft = new THREE.Mesh(shaftGeo, mats.ttWhiteShaft);
  motor.add(shaft);

  // Subtle curved power wire lead (red/black twisted pair proxy via TubeGeometry)
  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 4 * MM, dirZ * 60 * MM),
    new THREE.Vector3(-side * 8 * MM, 10 * MM, dirZ * 52 * MM),
    new THREE.Vector3(-side * 16 * MM, 18 * MM, dirZ * 38 * MM),
  ]);
  const wireGeo = new THREE.TubeGeometry(wireCurve, 12, 0.7 * MM, 6, false);
  const wire = new THREE.Mesh(wireGeo, mats.blackPlasticHeader);
  motor.add(wire);

  return motor;
}

function buildAllTtMotors(
  mats: CadMaterialLibrary
): {
  group: THREE.Group;
  radialChildren: BuiltModuleNode["radialChildren"];
} {
  const group = new THREE.Group();
  const radialChildren: NonNullable<BuiltModuleNode["radialChildren"]> = [];

  const configs: Array<{ side: -1 | 1; fr: -1 | 1 }> = [
    { side: -1, fr: 1 },
    { side: -1, fr: -1 },
    { side: 1, fr: 1 },
    { side: 1, fr: -1 },
  ];

  for (const { side, fr } of configs) {
    const motor = buildSingleTtMotor(side, fr, mats);
    const assembledPos = new THREE.Vector3(side * 66.2 * MM, 32.5 * MM, fr * 53.0 * MM);
    motor.position.copy(assembledPos);
    group.add(motor);
    radialChildren.push({
      obj: motor,
      assembledPos,
      explodeDelta: new THREE.Vector3(side * 24 * MM, -10 * MM, fr * 14 * MM),
    });
  }

  tagModuleRecursive(group, "tt-motors-4x");
  return { group, radialChildren };
}

/**
 * 5. TT WHEELS Ø65 x 26 mm (4x)
 * Composite tire with grooved rubber tread, 6-spoke yellow ABS rim,
 * center Double-D keyed hub socket, and M2.5 retaining screw.
 */
function buildSingleWheel(
  side: -1 | 1,
  mats: CadMaterialLibrary
): THREE.Group {
  const wheel = new THREE.Group();

  // Outer rubber tire (Ø65mm = R 32.5mm, width 26mm)
  const tireProfile = [
    new THREE.Vector2(25.0 * MM, -13.0 * MM),
    new THREE.Vector2(31.2 * MM, -13.0 * MM),
    new THREE.Vector2(32.5 * MM, -11.5 * MM),
    new THREE.Vector2(32.5 * MM, 11.5 * MM),
    new THREE.Vector2(31.2 * MM, 13.0 * MM),
    new THREE.Vector2(25.0 * MM, 13.0 * MM),
    new THREE.Vector2(25.0 * MM, -13.0 * MM),
  ];
  const tireGeo = new THREE.LatheGeometry(tireProfile, 40);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, mats.rubberTire);
  wheel.add(tire);

  // Yellow ABS inner rim barrel
  const barrelGeo = new THREE.CylinderGeometry(25.2 * MM, 25.2 * MM, 22.0 * MM, 32);
  barrelGeo.rotateZ(Math.PI / 2);
  const barrel = new THREE.Mesh(barrelGeo, mats.wheelRimYellow);
  wheel.add(barrel);

  // Recessed dark hub disk inside barrel for 3D depth
  const recessGeo = new THREE.CylinderGeometry(21.5 * MM, 21.5 * MM, 22.8 * MM, 28);
  recessGeo.rotateZ(Math.PI / 2);
  const recess = new THREE.Mesh(recessGeo, mats.petgDark);
  wheel.add(recess);

  // 6 sculpted yellow spokes
  const spokeGeo = new THREE.BoxGeometry(23.6 * MM, 4.4 * MM, 44.0 * MM);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(spokeGeo, mats.wheelRimYellow);
    spoke.rotation.x = (i * Math.PI) / 3;
    wheel.add(spoke);
  }

  // Central keyed Double-D hub boss
  const hubGeo = new THREE.CylinderGeometry(8.5 * MM, 8.5 * MM, 24.8 * MM, 24);
  hubGeo.rotateZ(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, mats.wheelRimYellow);
  wheel.add(hub);

  // Keyed Double-D coupling collar highlight on inner face
  const dCollarGeo = new THREE.CylinderGeometry(5.2 * MM, 5.2 * MM, 6.0 * MM, 18);
  dCollarGeo.rotateZ(Math.PI / 2);
  const dCollar = new THREE.Mesh(dCollarGeo, mats.jointHighlight);
  dCollar.position.set(-side * 12.2 * MM, 0, 0);
  wheel.add(dCollar);

  // M2.5 center axle screw head on outer face
  const screwGeo = new THREE.CylinderGeometry(2.4 * MM, 2.4 * MM, 1.8 * MM, 16);
  screwGeo.rotateZ(Math.PI / 2);
  const screw = new THREE.Mesh(screwGeo, mats.steelFastener);
  screw.position.set(side * 12.8 * MM, 0, 0);
  wheel.add(screw);

  return wheel;
}

function buildAllWheels(
  mats: CadMaterialLibrary
): {
  group: THREE.Group;
  radialChildren: BuiltModuleNode["radialChildren"];
} {
  const group = new THREE.Group();
  const radialChildren: NonNullable<BuiltModuleNode["radialChildren"]> = [];

  const configs: Array<{ side: -1 | 1; fr: -1 | 1 }> = [
    { side: -1, fr: 1 },
    { side: -1, fr: -1 },
    { side: 1, fr: 1 },
    { side: 1, fr: -1 },
  ];

  // Tire width = 26mm -> center at X = ±92mm -> outer edge at ±105mm (total width = 210mm)
  for (const { side, fr } of configs) {
    const wheel = buildSingleWheel(side, mats);
    const assembledPos = new THREE.Vector3(side * 92.0 * MM, 32.5 * MM, fr * 53.0 * MM);
    wheel.position.copy(assembledPos);
    group.add(wheel);
    radialChildren.push({
      obj: wheel,
      assembledPos,
      explodeDelta: new THREE.Vector3(side * 58 * MM, 0, fr * 12 * MM),
    });
  }

  tagModuleRecursive(group, "wheels-4x");
  return { group, radialChildren };
}

/**
 * 6. 2S 18650 BATTERY BAY WITH SLIDING DOVETAIL BASE & SNAP-FIT LATCH (TB-03)
 */
function buildBatteryBay(
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): THREE.Group {
  const group = new THREE.Group();
  const baseTopY = (20 + cal.micaThicknessMm) * MM;
  const batL = cal.batteryLengthMm * MM;
  const batW = cal.batteryWidthMm * MM;
  const batH = cal.batteryHeightMm * MM;

  // Lower 3D-printed sled with female 60° dovetail groove sliding along base rail
  const sledW = batW + 5.0 * MM;
  const sledL = batL + 7.0 * MM;
  const sledGeo = new THREE.BoxGeometry(sledW, 4.5 * MM, sledL);
  const sled = new THREE.Mesh(sledGeo, mats.petgDark);
  sled.position.set(0, baseTopY + 5.2 * MM, -4 * MM);
  group.add(sled);

  // Side retaining cradle walls
  const wallGeo = new THREE.BoxGeometry(2.6 * MM, batH * 0.72, sledL);
  for (const sx of [-1, 1]) {
    const wall = new THREE.Mesh(wallGeo, mats.petgGray);
    wall.position.set(
      sx * (sledW / 2 - 1.3 * MM),
      baseTopY + 7.2 * MM + batH * 0.36,
      -4 * MM
    );
    group.add(wall);
  }

  // Front stop bulkhead & rear cantilever snap-fit latch
  const endWallGeo = new THREE.BoxGeometry(sledW, batH * 0.85, 3.0 * MM);
  const frontStop = new THREE.Mesh(endWallGeo, mats.petgDark);
  frontStop.position.set(0, baseTopY + 7.2 * MM + batH * 0.42, -4 * MM + sledL / 2 - 1.5 * MM);
  group.add(frontStop);

  const rearLatch = new THREE.Mesh(
    new THREE.BoxGeometry(16 * MM, 11 * MM, 3.5 * MM),
    mats.jointHighlight
  );
  rearLatch.position.set(0, baseTopY + 11 * MM, -4 * MM - sledL / 2 - 1.2 * MM);
  group.add(rearLatch);

  // Two 18650 Li-Ion cells (Ø18.4mm x 65mm) in parallel holder
  const cellRadius = Math.min(9.2 * MM, (batW - 4 * MM) / 4);
  const cellLen = Math.min(65.5 * MM, batL - 8 * MM);
  const cellGeo = new THREE.CylinderGeometry(cellRadius, cellRadius, cellLen, 24);
  cellGeo.rotateX(Math.PI / 2);

  const capGeo = new THREE.CylinderGeometry(cellRadius * 0.48, cellRadius * 0.48, 2.0 * MM, 16);
  capGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const cx = sx * (cellRadius + 1.4 * MM);
    const cy = baseTopY + 7.5 * MM + cellRadius;
    const cell = new THREE.Mesh(cellGeo, mats.batteryCellBlue);
    cell.position.set(cx, cy, -4 * MM);
    group.add(cell);

    // Positive metallic cap & negative steel terminal
    const capPos = new THREE.Mesh(capGeo, mats.steelFastener);
    capPos.position.set(cx, cy, -4 * MM + (sx > 0 ? 1 : -1) * (cellLen / 2 + 1.0 * MM));
    group.add(capPos);
  }

  // Power harness wire routing up toward ThingBotShield DC jack
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, baseTopY + 18 * MM, -4 * MM + sledL / 2),
    new THREE.Vector3(-12 * MM, baseTopY + 26 * MM, 44 * MM),
    new THREE.Vector3(-18 * MM, baseTopY + 42 * MM, 52 * MM),
  ]);
  const cableGeo = new THREE.TubeGeometry(cableCurve, 14, 1.1 * MM, 8, false);
  const cable = new THREE.Mesh(cableGeo, mats.petgAccentOrange);
  group.add(cable);

  tagModuleRecursive(group, "battery-bay");
  return group;
}

/**
 * 7. FOUR LASER-CUT VERTICAL RISERS WITH TAB-AND-SLOT + T-SLOT CAPTIVE M3 NUT POCKETS (TB-04)
 */
function buildVerticalRibs(
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): THREE.Group {
  const group = new THREE.Group();
  const t = cal.micaThicknessMm * MM;
  const baseBottomY = 20 * MM;
  const clearH = 46 * MM; // Clear vertical space between base plate top and upper deck bottom
  const ribW = 32 * MM;
  const tabW = 14 * MM;

  // Build authentic laser-cut Tab-and-Slot profile with T-slot captive M3 nut cutouts!
  const shape = new THREE.Shape();
  const halfW = ribW / 2;
  const halfTab = tabW / 2;

  // Bottom tab enters base plate (y = 0 to t), body goes from t to t + clearH, top tab goes to 2t + clearH
  shape.moveTo(-halfW, t);
  shape.lineTo(-halfTab, t);
  shape.lineTo(-halfTab, 0);
  shape.lineTo(halfTab, 0);
  shape.lineTo(halfTab, t);
  shape.lineTo(halfW, t);
  // Right vertical edge
  shape.lineTo(halfW, t + clearH);
  // Top tab
  shape.lineTo(halfTab, t + clearH);
  shape.lineTo(halfTab, t * 2 + clearH);
  shape.lineTo(-halfTab, t * 2 + clearH);
  shape.lineTo(-halfTab, t + clearH);
  shape.lineTo(-halfW, t + clearH);
  shape.closePath();

  // Bottom T-Slot captive M3 nut pocket cutout (visible in detail & close-up!)
  addRectHole(shape, 0, t + 5.0 * MM, 5.8 * MM, 2.8 * MM);
  addRectHole(shape, 0, t + 2.4 * MM, 3.2 * MM, 5.2 * MM);

  // Top T-Slot captive M3 nut pocket cutout
  addRectHole(shape, 0, t + clearH - 5.0 * MM, 5.8 * MM, 2.8 * MM);
  addRectHole(shape, 0, t + clearH - 2.4 * MM, 3.2 * MM, 5.2 * MM);

  // Central lightening window
  addSlotHole(shape, 0, t + clearH / 2, 16 * MM, 10 * MM, true);

  const ribGeo = new THREE.ExtrudeGeometry(shape, {
    depth: t,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 1,
  });
  // Rotate so rib face aligns along Z, thickness along X
  ribGeo.rotateY(Math.PI / 2);
  ribGeo.translate(-t / 2, baseBottomY, 0);

  const nutGeo = new THREE.CylinderGeometry(3.1 * MM, 3.1 * MM, 2.4 * MM, 6);
  const screwHeadGeo = new THREE.CylinderGeometry(2.7 * MM, 2.7 * MM, 2.0 * MM, 12);

  const ribPositions: Array<[number, number]> = [
    [-46 * MM, 64 * MM],
    [46 * MM, 64 * MM],
    [-46 * MM, -64 * MM],
    [46 * MM, -64 * MM],
  ];

  for (const [rx, rz] of ribPositions) {
    const ribSub = new THREE.Group();
    ribSub.position.set(rx, 0, rz);

    const mesh = new THREE.Mesh(ribGeo, mats.micaBlack);
    ribSub.add(mesh);

    // Captive M3 hex nuts sitting inside the T-slots (metallic gleam!)
    const botNut = new THREE.Mesh(nutGeo, mats.brassStandoff);
    botNut.position.set(0, baseBottomY + t + 5.0 * MM, 0);
    ribSub.add(botNut);

    const topNut = new THREE.Mesh(nutGeo, mats.brassStandoff);
    topNut.position.set(0, baseBottomY + t + clearH - 5.0 * MM, 0);
    ribSub.add(topNut);

    // Top & bottom M3 bolts engaging the captive nuts
    const topBolt = new THREE.Mesh(screwHeadGeo, mats.steelFastener);
    topBolt.position.set(0, baseBottomY + t * 2 + clearH + 1.0 * MM, 0);
    ribSub.add(topBolt);

    const botBolt = new THREE.Mesh(screwHeadGeo, mats.steelFastener);
    botBolt.position.set(0, baseBottomY - 1.0 * MM, 0);
    ribSub.add(botBolt);

    group.add(ribSub);
  }

  tagModuleRecursive(group, "vertical-ribs");
  return group;
}

/**
 * 8. UPPER ELECTRONICS DECK WITH 4 CORNER ADJUSTABLE CROSS-SLOTS (TB-05)
 * Explicitly solves the unmeasured ThingBot board dimensions from Section 4 of the report!
 */
function buildUpperDeck(
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): THREE.Group {
  const group = new THREE.Group();
  const t = cal.micaThicknessMm * MM;
  const upperBottomY = (20 + cal.micaThicknessMm + 46) * MM;

  const halfW = (126 / 2) * MM;
  const halfL = (186 / 2) * MM;
  const c = 10 * MM;

  const shape = new THREE.Shape();
  shape.moveTo(-halfW + c, -halfL);
  shape.lineTo(halfW - c, -halfL);
  shape.lineTo(halfW, -halfL + c);
  shape.lineTo(halfW, halfL - c);
  shape.lineTo(halfW - c, halfL);
  shape.lineTo(-halfW + c, halfL);
  shape.lineTo(-halfW, halfL - c);
  shape.lineTo(-halfW, -halfL + c);
  shape.closePath();

  // 4 rectangular tab-and-slot mortises locking onto Vertical Risers TB-04
  const ribPositions: Array<[number, number]> = [
    [-46 * MM, 64 * MM],
    [46 * MM, 64 * MM],
    [-46 * MM, -64 * MM],
    [46 * MM, -64 * MM],
  ];
  for (const [rx, rz] of ribPositions) {
    addRectHole(shape, rx, rz, t + 0.2 * MM, 14 * MM);
  }

  // 4 ADJUSTABLE CROSS-SLOT TRACKS (22mm long x 3.3mm wide) for ThingBot Shield standoffs
  // Covers board hole pitches from 36..72mm (X) and 48..88mm (Z) without re-cutting!
  const slotCorners: Array<[number, number]> = [
    [-28 * MM, 36 * MM],
    [28 * MM, 36 * MM],
    [-28 * MM, -36 * MM],
    [28 * MM, -36 * MM],
  ];
  for (const [sx, sz] of slotCorners) {
    addSlotHole(shape, sx, sz, 22 * MM, 3.4 * MM, false);
    addSlotHole(shape, sx, sz, 22 * MM, 3.4 * MM, true);
  }

  // Cable pass-through slots directly next to M1-M2 (front) and M3-M4 (rear)
  addSlotHole(shape, 0, 68 * MM, 30 * MM, 9 * MM, false);
  addSlotHole(shape, 0, -68 * MM, 30 * MM, 9 * MM, false);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: t,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI / 2);
  geo.translate(0, upperBottomY + t, 0);

  const deckMesh = new THREE.Mesh(geo, mats.micaClear);
  group.add(deckMesh);

  // Subtle etched-look border rails around the 4 adjustable PCB tracks
  const railFrameGeo = new THREE.RingGeometry(11 * MM, 12.2 * MM, 4);
  railFrameGeo.rotateX(-Math.PI / 2);
  railFrameGeo.rotateY(Math.PI / 4);
  for (const [sx, sz] of slotCorners) {
    const marker = new THREE.Mesh(railFrameGeo, mats.jointHighlight);
    marker.position.set(sx, upperBottomY + t + 0.03, sz);
    group.add(marker);
  }

  tagModuleRecursive(group, "upper-deck");
  return group;
}

/**
 * 9. THINGBOT BOARD STACK: THINGBOT SHIELD + THINGBOT CORE (ESP32-C3) + 4 SLIDING BRASS STANDOFFS
 * Parametric geometry driven live by CalibrationParams!
 */
function buildThingBotStack(
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): THREE.Group {
  const group = new THREE.Group();
  const upperTopY = (20 + cal.micaThicknessMm + 46 + cal.micaThicknessMm) * MM;
  const standoffH = 8.0 * MM;
  const shieldL = cal.shieldLengthMm * MM;
  const shieldW = cal.shieldWidthMm * MM;
  const shieldY = upperTopY + standoffH;
  const pcbThick = 1.6 * MM;

  // 4 sliding hexagonal brass M3 standoffs positioned at the calibrated hole pitch
  const hx = Math.min(cal.holePitchXMm / 2, cal.shieldWidthMm / 2 - 3.5) * MM;
  const hz = Math.min(cal.holePitchZMm / 2, cal.shieldLengthMm / 2 - 3.5) * MM;
  const standoffGeo = new THREE.CylinderGeometry(2.8 * MM, 2.8 * MM, standoffH, 6);
  const topScrewGeo = new THREE.CylinderGeometry(2.4 * MM, 2.4 * MM, 1.6 * MM, 12);

  for (const sx of [-hx, hx]) {
    for (const sz of [-hz, hz]) {
      const st = new THREE.Mesh(standoffGeo, mats.brassStandoff);
      st.position.set(sx, upperTopY + standoffH / 2, sz);
      group.add(st);

      const sc = new THREE.Mesh(topScrewGeo, mats.steelFastener);
      sc.position.set(sx, shieldY + pcbThick + 0.8 * MM, sz);
      group.add(sc);
    }
  }

  // ThingBotShield PCB (mapped with procedural silkscreen texture on top face)
  const shieldGeo = new THREE.BoxGeometry(shieldW, pcbThick, shieldL);
  const shieldMesh = new THREE.Mesh(shieldGeo, [
    mats.petgDark,
    mats.petgDark,
    mats.pcbShield,
    mats.petgDark,
    mats.petgDark,
    mats.petgDark,
  ]);
  shieldMesh.position.set(0, shieldY + pcbThick / 2, 0);
  group.add(shieldMesh);

  // 4 White 2-pin DC Motor Connectors: M1, M2 on front end (+Z); M3, M4 on rear end (-Z)
  const motorConnGeo = new THREE.BoxGeometry(8.5 * MM, 6.2 * MM, 6.5 * MM);
  const motorPorts: Array<[number, number]> = [
    [-shieldW * 0.25, shieldL / 2 - 4.5 * MM],
    [shieldW * 0.25, shieldL / 2 - 4.5 * MM],
    [-shieldW * 0.25, -shieldL / 2 + 4.5 * MM],
    [shieldW * 0.25, -shieldL / 2 + 4.5 * MM],
  ];
  for (const [px, pz] of motorPorts) {
    const conn = new THREE.Mesh(motorConnGeo, mats.connectorWhite);
    conn.position.set(px, shieldY + pcbThick + 3.1 * MM, pz);
    group.add(conn);
  }

  // 5× 3-pin Servo / Sensor Header Bank (S1–S5: GND-5V-S) along right edge (+X)
  const servoBankGeo = new THREE.BoxGeometry(7.2 * MM, 8.0 * MM, Math.min(36 * MM, shieldL * 0.52));
  const servoBank = new THREE.Mesh(servoBankGeo, mats.blackPlasticHeader);
  servoBank.position.set(shieldW / 2 - 5.2 * MM, shieldY + pcbThick + 4.0 * MM, 0);
  group.add(servoBank);

  // 6-pin PS2 Receiver Header + I2C/GPIO headers along left edge (-X)
  const ps2Geo = new THREE.BoxGeometry(5.5 * MM, 9.2 * MM, 18 * MM);
  const ps2Header = new THREE.Mesh(ps2Geo, mats.blackPlasticHeader);
  ps2Header.position.set(-shieldW / 2 + 5.0 * MM, shieldY + pcbThick + 4.6 * MM, -8 * MM);
  group.add(ps2Header);

  // DC Power Barrel Jack (5V-9V) + ON/OFF Slide Switch on left-front corner
  const dcJackGeo = new THREE.BoxGeometry(9.0 * MM, 10.5 * MM, 13.5 * MM);
  const dcJack = new THREE.Mesh(dcJackGeo, mats.blackPlasticHeader);
  dcJack.position.set(-shieldW / 2 + 6.5 * MM, shieldY + pcbThick + 5.25 * MM, shieldL / 2 - 14 * MM);
  group.add(dcJack);

  const switchGeo = new THREE.BoxGeometry(4.5 * MM, 5.5 * MM, 9.0 * MM);
  const powerSwitch = new THREE.Mesh(switchGeo, mats.petgAccentOrange);
  powerSwitch.position.set(-shieldW / 2 + 4.5 * MM, shieldY + pcbThick + 2.75 * MM, shieldL / 2 - 27 * MM);
  group.add(powerSwitch);

  // Center Mini Buzzer (cylinder)
  const buzzerGeo = new THREE.CylinderGeometry(5.8 * MM, 5.8 * MM, 5.5 * MM, 20);
  const buzzer = new THREE.Mesh(buzzerGeo, mats.blackPlasticHeader);
  buzzer.position.set(10 * MM, shieldY + pcbThick + 2.75 * MM, -16 * MM);
  group.add(buzzer);

  // Stacked ThingBotCore (ESP32-C3) mounted above Shield via dual stacking pin headers
  const coreY = shieldY + Math.max(11 * MM, (cal.stackHeightMm - 9) * MM);
  const coreW = Math.min(shieldW * 0.62, 38 * MM);
  const coreL = Math.min(shieldL * 0.62, 50 * MM);

  // Dual vertical pin header rails connecting Shield to Core
  const headerRailGeo = new THREE.BoxGeometry(2.6 * MM, coreY - (shieldY + pcbThick), coreL * 0.78);
  for (const sx of [-1, 1]) {
    const rail = new THREE.Mesh(headerRailGeo, mats.blackPlasticHeader);
    rail.position.set(
      sx * (coreW / 2 - 3.2 * MM),
      (shieldY + pcbThick + coreY) / 2,
      0
    );
    group.add(rail);
  }

  // ThingBotCore PCB
  const coreGeo = new THREE.BoxGeometry(coreW, pcbThick, coreL);
  const coreMesh = new THREE.Mesh(coreGeo, [
    mats.petgDark,
    mats.petgDark,
    mats.pcbCore,
    mats.petgDark,
    mats.petgDark,
    mats.petgDark,
  ]);
  coreMesh.position.set(0, coreY + pcbThick / 2, 0);
  group.add(coreMesh);

  // ESP32-C3 RF metallic shield can on Core
  const rfCanGeo = new THREE.BoxGeometry(16 * MM, 3.2 * MM, 18 * MM);
  const rfCan = new THREE.Mesh(rfCanGeo, mats.motorSteel);
  rfCan.position.set(0, coreY + pcbThick + 1.6 * MM, -4 * MM);
  group.add(rfCan);

  // USB Type-C metallic port receptacle facing rear/accessible edge
  const usbcGeo = new THREE.BoxGeometry(9.0 * MM, 3.4 * MM, 7.5 * MM);
  const usbc = new THREE.Mesh(usbcGeo, mats.steelFastener);
  usbc.position.set(0, coreY + pcbThick + 1.7 * MM, coreL / 2 - 2.5 * MM);
  group.add(usbc);

  tagModuleRecursive(group, "thingbot-stack");
  return group;
}

/**
 * 10. FRONT MODULAR SERVO BAY (TB-06): 60° Dovetail Nose Bracket + MG996R + SG92R
 */
function buildFrontServoMount(
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): THREE.Group {
  const group = new THREE.Group();
  const t = cal.micaThicknessMm * MM;
  const baseBottomY = 20 * MM;
  const noseZ = 98 * MM;

  // Male 60° dovetail tongue sliding into Base Chassis front pocket
  const dtShape = new THREE.Shape();
  dtShape.moveTo(-9.8 * MM, 0);
  dtShape.lineTo(-12.8 * MM, -5.3 * MM);
  dtShape.lineTo(12.8 * MM, -5.3 * MM);
  dtShape.lineTo(9.8 * MM, 0);
  dtShape.closePath();

  const dtGeo = new THREE.ExtrudeGeometry(dtShape, {
    depth: t - 0.02,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 1,
  });
  dtGeo.rotateX(Math.PI / 2);
  const tenon = new THREE.Mesh(dtGeo, mats.jointHighlight);
  tenon.position.set(0, baseBottomY + t - 0.01, noseZ);
  group.add(tenon);

  // Main 3D-printed orange PETG modular tool bracket
  const bracketBaseGeo = new THREE.BoxGeometry(74 * MM, 5.0 * MM, 28 * MM);
  const bracketBase = new THREE.Mesh(bracketBaseGeo, mats.petgAccentOrange);
  bracketBase.position.set(0, baseBottomY + 2.5 * MM, noseZ + 14 * MM);
  group.add(bracketBase);

  // Vertical servo cradle face with cutouts
  const faceGeo = new THREE.BoxGeometry(74 * MM, 32 * MM, 4.5 * MM);
  const face = new THREE.Mesh(faceGeo, mats.petgAccentOrange);
  face.position.set(0, baseBottomY + 18 * MM, noseZ + 18 * MM);
  group.add(face);

  // Reinforcing triangular gusset ribs
  const gussetShape = new THREE.Shape();
  gussetShape.moveTo(0, 0);
  gussetShape.lineTo(16 * MM, 0);
  gussetShape.lineTo(0, 26 * MM);
  gussetShape.closePath();
  const gussetGeo = new THREE.ExtrudeGeometry(gussetShape, {
    depth: 3.5 * MM,
    bevelEnabled: false,
  });
  gussetGeo.rotateY(-Math.PI / 2);
  for (const gx of [-33 * MM, 36.5 * MM]) {
    const gMesh = new THREE.Mesh(gussetGeo, mats.petgDark);
    gMesh.position.set(gx, baseBottomY + 5 * MM, noseZ + 16 * MM);
    group.add(gMesh);
  }

  // MG996R Heavy-Duty Servo (40.7 x 19.7 x 42.9 mm) mounted on left side of bay
  const mgBodyGeo = new THREE.BoxGeometry(40.7 * MM, 19.7 * MM, 38.0 * MM);
  const mgBody = new THREE.Mesh(mgBodyGeo, mats.servoBodyBlack);
  mgBody.position.set(-14 * MM, baseBottomY + 20 * MM, noseZ + 12 * MM);
  group.add(mgBody);

  const mgFlangeGeo = new THREE.BoxGeometry(54.0 * MM, 19.7 * MM, 2.6 * MM);
  const mgFlange = new THREE.Mesh(mgFlangeGeo, mats.servoBodyBlack);
  mgFlange.position.set(-14 * MM, baseBottomY + 20 * MM, noseZ + 22 * MM);
  group.add(mgFlange);

  // MG996R Metallic output spline + white double servo horn
  const splineGeo = new THREE.CylinderGeometry(3.0 * MM, 3.0 * MM, 5.0 * MM, 16);
  splineGeo.rotateX(Math.PI / 2);
  const mgSpline = new THREE.Mesh(splineGeo, mats.brassStandoff);
  mgSpline.position.set(-24 * MM, baseBottomY + 20 * MM, noseZ + 33 * MM);
  group.add(mgSpline);

  const hornGeo = new THREE.BoxGeometry(28 * MM, 6.0 * MM, 2.2 * MM);
  const mgHorn = new THREE.Mesh(hornGeo, mats.connectorWhite);
  mgHorn.position.set(-24 * MM, baseBottomY + 20 * MM, noseZ + 35.5 * MM);
  mgHorn.rotation.z = Math.PI / 6;
  group.add(mgHorn);

  // SG92R Micro Servo (22.4 x 12.5 x 22.8 mm) in translucent blue housing on right side
  const sgBodyGeo = new THREE.BoxGeometry(22.4 * MM, 12.5 * MM, 22.5 * MM);
  const sgBody = new THREE.Mesh(sgBodyGeo, mats.servoBlueSg92);
  sgBody.position.set(22 * MM, baseBottomY + 20 * MM, noseZ + 14 * MM);
  group.add(sgBody);

  const sgHornGeo = new THREE.BoxGeometry(16 * MM, 4.0 * MM, 1.8 * MM);
  const sgHorn = new THREE.Mesh(sgHornGeo, mats.connectorWhite);
  sgHorn.position.set(26 * MM, baseBottomY + 20 * MM, noseZ + 27 * MM);
  sgHorn.rotation.z = -Math.PI / 5;
  group.add(sgHorn);

  tagModuleRecursive(group, "front-servo-mount");
  return group;
}

/**
 * Dashed assembly insertion vectors showing exact mechanical joint trajectories
 */
function buildAssemblyGuideLines(): THREE.Group {
  const group = new THREE.Group();
  const dashMat = new THREE.LineDashedMaterial({
    color: 0x0284c7,
    dashSize: 0.45,
    gapSize: 0.28,
    transparent: true,
    opacity: 0.75,
  });

  const segments: Array<[THREE.Vector3, THREE.Vector3]> = [
    // Left & Right Dovetail insertion paths
    [new THREE.Vector3(-66 * MM, 22 * MM, 52 * MM), new THREE.Vector3(-120 * MM, 22 * MM, 52 * MM)],
    [new THREE.Vector3(-66 * MM, 22 * MM, -52 * MM), new THREE.Vector3(-120 * MM, 22 * MM, -52 * MM)],
    [new THREE.Vector3(66 * MM, 22 * MM, 52 * MM), new THREE.Vector3(120 * MM, 22 * MM, 52 * MM)],
    [new THREE.Vector3(66 * MM, 22 * MM, -52 * MM), new THREE.Vector3(120 * MM, 22 * MM, -52 * MM)],
    // 4 Vertical Riser T-slot paths
    [new THREE.Vector3(-46 * MM, 22 * MM, 64 * MM), new THREE.Vector3(-46 * MM, 138 * MM, 64 * MM)],
    [new THREE.Vector3(46 * MM, 22 * MM, 64 * MM), new THREE.Vector3(46 * MM, 138 * MM, 64 * MM)],
    [new THREE.Vector3(-46 * MM, 22 * MM, -64 * MM), new THREE.Vector3(-46 * MM, 138 * MM, -64 * MM)],
    [new THREE.Vector3(46 * MM, 22 * MM, -64 * MM), new THREE.Vector3(46 * MM, 138 * MM, -64 * MM)],
    // Rear battery dovetail slide path
    [new THREE.Vector3(0, 32 * MM, -40 * MM), new THREE.Vector3(0, 44 * MM, -135 * MM)],
    // Front servo dovetail path
    [new THREE.Vector3(0, 22 * MM, 98 * MM), new THREE.Vector3(0, 28 * MM, 178 * MM)],
    // Wheel Double-D shaft insertion axes
    [new THREE.Vector3(-74 * MM, 32.5 * MM, 53 * MM), new THREE.Vector3(-156 * MM, 32.5 * MM, 53 * MM)],
    [new THREE.Vector3(74 * MM, 32.5 * MM, 53 * MM), new THREE.Vector3(156 * MM, 32.5 * MM, 53 * MM)],
    [new THREE.Vector3(-74 * MM, 32.5 * MM, -53 * MM), new THREE.Vector3(-156 * MM, 32.5 * MM, -53 * MM)],
    [new THREE.Vector3(74 * MM, 32.5 * MM, -53 * MM), new THREE.Vector3(156 * MM, 32.5 * MM, -53 * MM)],
  ];

  for (const [start, end] of segments) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const line = new THREE.Line(geo, dashMat);
    line.computeLineDistances();
    group.add(line);
  }

  return group;
}

/**
 * 300 x 300 mm Green STEM Competition Footprint Boundary Box (on ground plane)
 */
function buildGreenStemLimitBox(): THREE.Group {
  const group = new THREE.Group();
  const half = 150 * MM; // 300mm / 2
  const y = 0.04; // Offset >= 0.02 above floor to avoid Z-fighting

  const pts = [
    new THREE.Vector3(-half, y, -half),
    new THREE.Vector3(half, y, -half),
    new THREE.Vector3(half, y, half),
    new THREE.Vector3(-half, y, half),
    new THREE.Vector3(-half, y, -half),
  ];
  const borderGeo = new THREE.BufferGeometry().setFromPoints(pts);
  const borderMat = new THREE.LineDashedMaterial({
    color: 0x059669,
    dashSize: 0.6,
    gapSize: 0.35,
  });
  const borderLine = new THREE.Line(borderGeo, borderMat);
  borderLine.computeLineDistances();
  group.add(borderLine);

  // Subtle corner L-brackets at height 160mm to indicate 3D clearance envelope
  const cornerMat = new THREE.LineBasicMaterial({
    color: 0x059669,
    transparent: true,
    opacity: 0.45,
  });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cPts = [
        new THREE.Vector3(sx * half, y, sz * half),
        new THREE.Vector3(sx * half, 130 * MM, sz * half),
      ];
      const cGeo = new THREE.BufferGeometry().setFromPoints(cPts);
      group.add(new THREE.Line(cGeo, cornerMat));
    }
  }

  return group;
}

export function buildThingBotAssembly(
  cal: CalibrationParams,
  mats: CadMaterialLibrary
): BuiltRobotAssembly {
  const root = new THREE.Group();
  const modules = new Map<ModuleId, BuiltModuleNode>();

  const register = (
    id: ModuleId,
    group: THREE.Group,
    explodeMm: [number, number, number],
    assemblyStage: number,
    radialChildren?: BuiltModuleNode["radialChildren"]
  ) => {
    const assembledPosition = group.position.clone();
    const explodeDelta = new THREE.Vector3(
      explodeMm[0] * MM,
      explodeMm[1] * MM,
      explodeMm[2] * MM
    );
    root.add(group);
    modules.set(id, {
      id,
      group,
      assembledPosition,
      explodeDelta,
      assemblyStage,
      radialChildren,
    });
  };

  register("chassis-base", buildBaseChassis(cal, mats), [0, -14, 0], 1);
  register("motor-pod-left", buildMotorPod(-1, cal, mats), [-44, -2, 0], 2);
  register("motor-pod-right", buildMotorPod(1, cal, mats), [44, -2, 0], 2);

  const motorsBuilt = buildAllTtMotors(mats);
  register("tt-motors-4x", motorsBuilt.group, [0, 0, 0], 3, motorsBuilt.radialChildren);

  const wheelsBuilt = buildAllWheels(mats);
  register("wheels-4x", wheelsBuilt.group, [0, 0, 0], 4, wheelsBuilt.radialChildren);

  register("battery-bay", buildBatteryBay(cal, mats), [0, 10, -76], 5);
  register("vertical-ribs", buildVerticalRibs(cal, mats), [0, 28, 0], 6);
  register("upper-deck", buildUpperDeck(cal, mats), [0, 62, 0], 6);
  register("thingbot-stack", buildThingBotStack(cal, mats), [0, 96, 0], 7);
  register("front-servo-mount", buildFrontServoMount(cal, mats), [0, 6, 68], 7);

  const guideLinesGroup = buildAssemblyGuideLines();
  root.add(guideLinesGroup);

  const limitBoxGroup = buildGreenStemLimitBox();
  root.add(limitBoxGroup);

  const dispose = () => {
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh || (obj as THREE.Line).isLine) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
      }
    });
    guideLinesGroup.traverse((obj) => {
      if ((obj as THREE.Line).isLine) {
        const line = obj as THREE.Line;
        line.geometry?.dispose();
        (line.material as THREE.Material)?.dispose();
      }
    });
    limitBoxGroup.traverse((obj) => {
      if ((obj as THREE.Line).isLine) {
        const line = obj as THREE.Line;
        line.geometry?.dispose();
        (line.material as THREE.Material)?.dispose();
      }
    });
  };

  return {
    root,
    modules,
    guideLinesGroup,
    limitBoxGroup,
    dispose,
  };
}
