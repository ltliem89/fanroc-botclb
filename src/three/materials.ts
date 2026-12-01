import * as THREE from "three";
import type { ProceduralTextures } from "./textures";

export interface CadMaterialLibrary {
  micaBlack: THREE.MeshPhysicalMaterial;
  micaClear: THREE.MeshPhysicalMaterial;
  petgGray: THREE.MeshStandardMaterial;
  petgDark: THREE.MeshStandardMaterial;
  petgAccentOrange: THREE.MeshStandardMaterial;
  ttYellowAbs: THREE.MeshStandardMaterial;
  ttWhiteShaft: THREE.MeshStandardMaterial;
  motorSteel: THREE.MeshPhysicalMaterial;
  copperAccent: THREE.MeshStandardMaterial;
  brassStandoff: THREE.MeshPhysicalMaterial;
  steelFastener: THREE.MeshPhysicalMaterial;
  rubberTire: THREE.MeshStandardMaterial;
  wheelRimYellow: THREE.MeshStandardMaterial;
  batteryCellBlue: THREE.MeshStandardMaterial;
  pcbShield: THREE.MeshStandardMaterial;
  pcbCore: THREE.MeshStandardMaterial;
  connectorWhite: THREE.MeshStandardMaterial;
  blackPlasticHeader: THREE.MeshStandardMaterial;
  servoBodyBlack: THREE.MeshStandardMaterial;
  servoBlueSg92: THREE.MeshStandardMaterial;
  jointHighlight: THREE.MeshStandardMaterial;
  setXRayMode: (enabled: boolean) => void;
  dispose: () => void;
}

export function createCadMaterials(
  textures: ProceduralTextures,
  isSoftwareGl: boolean
): CadMaterialLibrary {
  // Glossy laser-cut black cast acrylic mica (roughness 0.16, clearcoat)
  const micaBlack = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    roughness: 0.18,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });

  // Translucent smoked/clear acrylic upper deck (software-GL safe transmission fallback)
  const micaClear = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    roughness: 0.1,
    metalness: 0.0,
    transmission: isSoftwareGl ? 0 : 0.72,
    thickness: 0.4,
    ior: 1.49,
    transparent: true,
    opacity: isSoftwareGl ? 0.52 : 0.86,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    depthWrite: true,
  });

  // Matte 3D-printed industrial PETG (roughness 0.62 contrasts sharply with glossy mica)
  const petgGray = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.62,
    metalness: 0.08,
  });

  const petgDark = new THREE.MeshStandardMaterial({
    color: 0x263140,
    roughness: 0.68,
    metalness: 0.06,
  });

  // High-visibility safety/engineering orange PETG for modular front servo bay
  const petgAccentOrange = new THREE.MeshStandardMaterial({
    color: 0xd96b27,
    roughness: 0.56,
    metalness: 0.05,
  });

  // Iconic TT 1:48 yellow ABS gearbox housing
  const ttYellowAbs = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.34,
    metalness: 0.02,
  });

  // White acetal / POM double-D output shaft
  const ttWhiteShaft = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.38,
    metalness: 0.0,
  });

  // Brushed zinc-plated steel 130 DC motor can
  const motorSteel = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    roughness: 0.24,
    metalness: 0.92,
    roughnessMap: textures.brushedMetalRoughness,
    bumpMap: textures.brushedMetalRoughness,
    bumpScale: 0.015,
    anisotropy: 0.6,
  });

  const copperAccent = new THREE.MeshStandardMaterial({
    color: 0xb87333,
    roughness: 0.3,
    metalness: 0.88,
  });

  // Knurled/hex brass M3 standoffs
  const brassStandoff = new THREE.MeshPhysicalMaterial({
    color: 0xd4a23a,
    roughness: 0.22,
    metalness: 0.94,
    anisotropy: 0.5,
  });

  // Stainless steel M3 bolts & nuts
  const steelFastener = new THREE.MeshPhysicalMaterial({
    color: 0xdbe4ee,
    roughness: 0.2,
    metalness: 0.95,
  });

  // Matte vulcanized rubber tire with procedural tread bump
  const rubberTire = new THREE.MeshStandardMaterial({
    color: 0x1c2026,
    roughness: 0.88,
    metalness: 0.02,
    bumpMap: textures.tireTreadBump,
    bumpScale: 0.08,
  });

  const wheelRimYellow = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.32,
    metalness: 0.04,
  });

  // 18650 Li-Ion blue shrink wrap
  const batteryCellBlue = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.28,
    metalness: 0.12,
  });

  // ThingBot Shield & Core PCB silkscreen materials
  const pcbShield = new THREE.MeshStandardMaterial({
    map: textures.pcbShieldMap,
    roughness: 0.42,
    metalness: 0.14,
  });

  const pcbCore = new THREE.MeshStandardMaterial({
    map: textures.pcbCoreMap,
    roughness: 0.42,
    metalness: 0.14,
  });

  // XH2.54 white connectors
  const connectorWhite = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.44,
    metalness: 0.0,
  });

  // Matte black pin headers, buzzer, switch body
  const blackPlasticHeader = new THREE.MeshStandardMaterial({
    color: 0x14181f,
    roughness: 0.65,
    metalness: 0.04,
  });

  const servoBodyBlack = new THREE.MeshStandardMaterial({
    color: 0x1f242d,
    roughness: 0.48,
    metalness: 0.08,
  });

  const servoBlueSg92 = new THREE.MeshStandardMaterial({
    color: 0x1d6fe2,
    roughness: 0.32,
    metalness: 0.05,
    transparent: true,
    opacity: 0.9,
  });

  // Accent cyan material for visualizing interlocking dovetail & T-slot contact zones
  const jointHighlight = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.4,
    metalness: 0.2,
    emissive: 0x0369a1,
    emissiveIntensity: 0.22,
  });

  const allMaterials = [
    micaBlack,
    micaClear,
    petgGray,
    petgDark,
    petgAccentOrange,
    ttYellowAbs,
    ttWhiteShaft,
    motorSteel,
    copperAccent,
    brassStandoff,
    steelFastener,
    rubberTire,
    wheelRimYellow,
    batteryCellBlue,
    pcbShield,
    pcbCore,
    connectorWhite,
    blackPlasticHeader,
    servoBodyBlack,
    servoBlueSg92,
    jointHighlight,
  ];

  const setXRayMode = (enabled: boolean) => {
    micaBlack.transparent = enabled;
    micaBlack.opacity = enabled ? 0.34 : 1.0;
    micaBlack.depthWrite = !enabled;
    micaBlack.needsUpdate = true;

    micaClear.opacity = enabled ? 0.25 : isSoftwareGl ? 0.52 : 0.86;
    micaClear.depthWrite = !enabled;
    micaClear.needsUpdate = true;

    petgGray.transparent = enabled;
    petgGray.opacity = enabled ? 0.42 : 1.0;
    petgGray.needsUpdate = true;
  };

  return {
    micaBlack,
    micaClear,
    petgGray,
    petgDark,
    petgAccentOrange,
    ttYellowAbs,
    ttWhiteShaft,
    motorSteel,
    copperAccent,
    brassStandoff,
    steelFastener,
    rubberTire,
    wheelRimYellow,
    batteryCellBlue,
    pcbShield,
    pcbCore,
    connectorWhite,
    blackPlasticHeader,
    servoBodyBlack,
    servoBlueSg92,
    jointHighlight,
    setXRayMode,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
    },
  };
}
