import * as THREE from 'three';

export function createWoodTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
  [['#54351f', 0], ['#805636', .35], ['#694327', .55], ['#352216', 1]]
    .forEach(([color, stop]) => gradient.addColorStop(stop, color));
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 32; i++) {
    const y = (i / 32) * canvas.height;
    context.strokeStyle = i % 4 ? 'rgba(225,181,120,.06)' : 'rgba(28,15,8,.22)';
    context.lineWidth = i % 4 ? 1 : 2;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(150, y - 9, 350, y + 9, canvas.width, y - 2);
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  return texture;
}
