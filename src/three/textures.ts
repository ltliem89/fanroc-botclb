import * as THREE from "three";

export interface ProceduralTextures {
  pcbShieldMap: THREE.CanvasTexture;
  pcbCoreMap: THREE.CanvasTexture;
  brushedMetalRoughness: THREE.CanvasTexture;
  tireTreadBump: THREE.CanvasTexture;
  floorGridMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createShieldPcbTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext("2d")!;

  // Matte deep navy-emerald ThingBot Shield solder mask
  ctx.fillStyle = "#12344d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle copper ground plane grid & traces
  ctx.strokeStyle = "#1b4a6c";
  ctx.lineWidth = 3;
  for (let i = 40; i < canvas.width; i += 36) {
    ctx.beginPath();
    ctx.moveTo(i, 30);
    ctx.lineTo(i, canvas.height - 30);
    ctx.stroke();
  }
  for (let j = 40; j < canvas.height; j += 36) {
    ctx.beginPath();
    ctx.moveTo(30, j);
    ctx.lineTo(canvas.width - 30, j);
    ctx.stroke();
  }

  // Diagonal routed copper bus traces
  ctx.strokeStyle = "#22638f";
  ctx.lineWidth = 5;
  const traces: Array<[number, number, number, number]> = [
    [120, 140, 340, 320],
    [120, 175, 340, 355],
    [120, 600, 360, 440],
    [880, 160, 620, 320],
    [880, 580, 620, 440],
    [420, 110, 420, 290],
    [540, 110, 540, 290],
  ];
  for (const [x1, y1, x2, y2] of traces) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // White silkscreen perimeter border
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  // Corner mounting hole copper pads
  const holes: Array<[number, number]> = [
    [66, 66],
    [canvas.width - 66, 66],
    [66, canvas.height - 66],
    [canvas.width - 66, canvas.height - 66],
  ];
  for (const [hx, hy] of holes) {
    ctx.fillStyle = "#d9a94e";
    ctx.beginPath();
    ctx.arc(hx, hy, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0b1926";
    ctx.beginPath();
    ctx.arc(hx, hy, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  // Silkscreen port legends matching the verified ThingBot report
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 30px monospace";
  ctx.textAlign = "center";
  ctx.fillText("THINGBOT SHIELD", canvas.width / 2, 76);

  ctx.font = "bold 22px monospace";
  ctx.fillStyle = "#fde68a";
  ctx.fillText("M1", 920, 235);
  ctx.fillText("M2", 920, 520);
  ctx.fillText("M3", 104, 235);
  ctx.fillText("M4", 104, 520);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 20px monospace";
  ctx.fillText("S1  S2  S3  S4  S5 (GND-5V-S)", 512, 718);
  ctx.fillText("PS2-6P  |  I2C  |  GPIO", 512, 128);
  ctx.fillText("DC 5-9V   ON/OFF", 240, 718);

  // Gold header pad banks
  ctx.fillStyle = "#eab308";
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.arc(320 + i * 28, 670, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createCorePcbTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0f5132";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#198754";
  ctx.lineWidth = 3;
  for (let i = 32; i < 480; i += 28) {
    ctx.beginPath();
    ctx.moveTo(i, 24);
    ctx.lineTo(i, 488);
    ctx.stroke();
  }

  ctx.strokeStyle = "#f1f5f9";
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 476);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 28px monospace";
  ctx.textAlign = "center";
  ctx.fillText("THINGBOT CORE", 256, 72);
  ctx.font = "600 22px monospace";
  ctx.fillStyle = "#bbf7d0";
  ctx.fillText("ESP32-C3 WiFi / BLE", 256, 108);
  ctx.fillText("USB-C", 256, 466);

  // Dual 20-pin GPIO pads along edges
  ctx.fillStyle = "#facc15";
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.arc(48, 124 + i * 26, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(464, 124 + i * 26, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const shade = 110 + Math.floor(Math.sin(y * 0.7) * 18 + ((y * 37) % 35));
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createTireTreadTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#2b2b2b";
  ctx.fillRect(0, 0, 512, 128);

  ctx.fillStyle = "#d8d8d8";
  const cols = 24;
  const step = 512 / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * step;
    // Chevron lugs
    ctx.beginPath();
    ctx.moveTo(x + 2, 10);
    ctx.lineTo(x + step * 0.65, 10);
    ctx.lineTo(x + step * 0.9, 58);
    ctx.lineTo(x + step * 0.35, 58);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x + step * 0.35, 70);
    ctx.lineTo(x + step * 0.9, 70);
    ctx.lineTo(x + step * 0.65, 118);
    ctx.lineTo(x + 2, 118);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createFloorGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  // Represents a 600mm x 600mm CAD mat (60 units x 60 units in Three.js)
  // Center 300mm x 300mm is highlighted as the Green STEM competition boundary!
  const size = 2048;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  // Clean light drafting studio mat surface
  ctx.fillStyle = "#e6ecf2";
  ctx.fillRect(0, 0, size, size);

  const mmTotal = 600;
  const pxPerMm = size / mmTotal;

  // Minor 10mm grid
  ctx.strokeStyle = "rgba(100, 116, 139, 0.14)";
  ctx.lineWidth = 1;
  for (let mm = 0; mm <= mmTotal; mm += 10) {
    const p = Math.round(mm * pxPerMm) + 0.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Major 50mm grid
  ctx.strokeStyle = "rgba(71, 85, 105, 0.28)";
  ctx.lineWidth = 2;
  for (let mm = 0; mm <= mmTotal; mm += 50) {
    const p = Math.round(mm * pxPerMm) + 0.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Center axes
  ctx.strokeStyle = "rgba(37, 99, 235, 0.32)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  // Subtle millimeter ruler marks inside 300x300 boundary
  ctx.fillStyle = "#475569";
  ctx.font = "600 22px monospace";
  ctx.textAlign = "center";
  ctx.fillText("MAT PHANG CHE TAO (LUOI 10 mm / 50 mm)", size / 2, size * 0.22);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, "rgba(15, 23, 42, 0.48)");
  grad.addColorStop(0.55, "rgba(15, 23, 42, 0.22)");
  grad.addColorStop(1, "rgba(15, 23, 42, 0.0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures(
  renderer: THREE.WebGLRenderer
): ProceduralTextures {
  const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const pcbShieldMap = createShieldPcbTexture(maxAnisotropy);
  const pcbCoreMap = createCorePcbTexture(maxAnisotropy);
  const brushedMetalRoughness = createBrushedMetalTexture();
  const tireTreadBump = createTireTreadTexture();
  const floorGridMap = createFloorGridTexture(maxAnisotropy);
  const contactShadowMap = createContactShadowTexture();

  return {
    pcbShieldMap,
    pcbCoreMap,
    brushedMetalRoughness,
    tireTreadBump,
    floorGridMap,
    contactShadowMap,
    dispose: () => {
      pcbShieldMap.dispose();
      pcbCoreMap.dispose();
      brushedMetalRoughness.dispose();
      tireTreadBump.dispose();
      floorGridMap.dispose();
      contactShadowMap.dispose();
    },
  };
}
