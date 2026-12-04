import * as THREE from 'three';

// Bộ texture thủ tục dùng cho CadViewport (sàn CAD + bóng tiếp xúc).
// Tái tạo theo đúng interface mà CadViewport đang dùng; không phụ thuộc file ngoài.
export interface ProceduralTextureSet {
  floorGridMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

// Lưới kỹ thuật cho sàn 2400×2400 mm: vạch nhỏ mỗi 100 mm, vạch đậm mỗi 500 mm.
function createFloorGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const cells = 24; // 2400 mm / 100 mm
  const cell = size / cells;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Nền xám rất nhạt
  ctx.fillStyle = '#eef2f6';
  ctx.fillRect(0, 0, size, size);

  const vLine = (x: number, w: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x - w / 2), 0, w, size);
  };
  const hLine = (y: number, w: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, Math.round(y - w / 2), size, w);
  };

  // Vạch nhỏ mỗi 100 mm
  for (let i = 0; i <= cells; i++) {
    const p = i * cell;
    vLine(p, 1, 'rgba(100, 116, 139, 0.5)');
    hLine(p, 1, 'rgba(100, 116, 139, 0.5)');
  }
  // Vạch đậm mỗi 500 mm (mỗi 5 ô), kể cả mép sàn
  for (let i = 0; i <= cells; i += 5) {
    const p = i * cell;
    vLine(p, 3, 'rgba(51, 65, 85, 0.85)');
    hLine(p, 3, 'rgba(51, 65, 85, 0.85)');
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

// Vệt bóng mềm hình tròn đặt dưới robot (mờ dần ra mép).
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.5)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.18)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export function createProceduralTextures(
  renderer: THREE.WebGLRenderer
): ProceduralTextureSet {
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  const floorGridMap = createFloorGridTexture(maxAnisotropy);
  const contactShadowMap = createContactShadowTexture();

  return {
    floorGridMap,
    contactShadowMap,
    dispose: () => {
      floorGridMap.dispose();
      contactShadowMap.dispose();
    },
  };
}
