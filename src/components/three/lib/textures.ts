import * as THREE from "three";

/**
 * All textures used by the 3D scenes are generated on a 2D canvas. Nothing is
 * fetched from a CDN, so the scenes work offline and add zero network weight.
 */

export function createGlowTexture(
  size = 128,
  inner = "rgba(190,225,255,0.95)",
  mid = "rgba(90,160,255,0.35)",
) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.35, mid);
  gradient.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** Glowing label artwork (used for the "AI" core badge). */
export function createLabelTexture(
  text: string,
  {
    size = 512,
    color = "#eaf5ff",
    glow = "#38e1ff",
    weight = 700,
    ratio = 0.42,
  }: { size?: number; color?: string; glow?: string; weight?: number; ratio?: number } = {},
) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  ctx.clearRect(0, 0, size, size);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${weight} ${Math.round(size * ratio)}px "Space Grotesk", ui-sans-serif, system-ui, sans-serif`;

  // outer bloom
  ctx.shadowColor = glow;
  ctx.shadowBlur = size * 0.28;
  ctx.fillStyle = glow;
  ctx.fillText(text, size / 2, size / 2 + size * 0.015);
  ctx.fillText(text, size / 2, size / 2 + size * 0.015);

  // crisp face
  ctx.shadowBlur = size * 0.06;
  ctx.fillStyle = color;
  ctx.fillText(text, size / 2, size / 2 + size * 0.015);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** Soft dot used by additive particle systems. */
export function createDotTexture(size = 64) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(160,215,255,0.75)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Abstract holographic dashboard drawn onto a canvas — used as the screen
 * surface of the About section's floating computer. Deliberately contains no
 * real data: it is decorative artwork.
 */
export function createHologramTexture(width = 1024, height = 640) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const background = ctx.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#050c1c");
  background.addColorStop(0.55, "#071328");
  background.addColorStop(1, "#04101f");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  // Grid
  ctx.strokeStyle = "rgba(90,160,255,0.16)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Header
  ctx.fillStyle = "rgba(56,225,255,0.9)";
  ctx.fillRect(40, 40, 14, 14);
  ctx.font = '600 26px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = "rgba(220,238,255,0.92)";
  ctx.fillText("NEURAL INTERFACE", 70, 56);

  ctx.fillStyle = "rgba(90,160,255,0.35)";
  ctx.fillRect(40, 78, width - 80, 1);

  // Stat blocks
  const stats = ["MODEL", "DATA", "SIGNAL"];
  stats.forEach((label, index) => {
    const x = 40 + index * 200;
    ctx.fillStyle = "rgba(15,32,64,0.85)";
    ctx.fillRect(x, 104, 176, 92);
    ctx.strokeStyle = "rgba(56,225,255,0.35)";
    ctx.strokeRect(x, 104, 176, 92);

    ctx.font = '500 18px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillStyle = "rgba(140,180,235,0.85)";
    ctx.fillText(label, x + 18, 136);

    ctx.strokeStyle = "rgba(90,170,255,0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 18, 168);
    ctx.lineTo(x + 18 + (60 + index * 34), 168);
    ctx.stroke();
  });

  // Bar visualisation
  ctx.fillStyle = "rgba(15,32,64,0.7)";
  ctx.fillRect(40, 224, 600, 240);
  ctx.strokeStyle = "rgba(56,225,255,0.28)";
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 224, 600, 240);

  for (let i = 0; i < 22; i += 1) {
    const barHeight = 28 + ((i * 61) % 150);
    const x = 62 + i * 26;
    const gradient = ctx.createLinearGradient(0, 444 - barHeight, 0, 444);
    gradient.addColorStop(0, "rgba(56,225,255,0.95)");
    gradient.addColorStop(1, "rgba(47,123,255,0.22)");
    ctx.fillStyle = gradient;
    ctx.fillRect(x, 444 - barHeight, 14, barHeight);
  }

  // Connection graph
  ctx.fillStyle = "rgba(15,32,64,0.7)";
  ctx.fillRect(668, 224, width - 708, 240);
  ctx.strokeStyle = "rgba(56,225,255,0.28)";
  ctx.strokeRect(668, 224, width - 708, 240);

  const nodes: [number, number][] = [
    [700, 280],
    [780, 340],
    [860, 262],
    [940, 372],
    [716, 400],
    [820, 430],
  ];
  ctx.strokeStyle = "rgba(90,170,255,0.5)";
  ctx.lineWidth = 1.4;
  nodes.forEach((from, i) => {
    nodes.forEach((to, j) => {
      if (i >= j) return;
      if (Math.hypot(from[0] - to[0], from[1] - to[1]) > 110) return;
      ctx.beginPath();
      ctx.moveTo(from[0], from[1]);
      ctx.lineTo(to[0], to[1]);
      ctx.stroke();
    });
  });
  nodes.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56,225,255,0.95)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56,225,255,0.14)";
    ctx.fill();
  });

  // Footlines
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = `rgba(120,170,230,${0.5 - i * 0.08})`;
    ctx.fillRect(40, 500 + i * 26, width - 80 - i * 90, 6);
  }

  // Scanline sheen
  const sheen = ctx.createLinearGradient(0, height * 0.25, 0, height * 0.55);
  sheen.addColorStop(0, "rgba(56,225,255,0)");
  sheen.addColorStop(0.5, "rgba(56,225,255,0.07)");
  sheen.addColorStop(1, "rgba(56,225,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, width, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
