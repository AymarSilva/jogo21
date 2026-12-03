import * as THREE from 'three';

export function createCardBackTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 720;
  const context = canvas.getContext('2d');
  context.fillStyle = '#1c3529';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = '#b89c60';
  context.lineWidth = 12;
  context.strokeRect(22, 22, 468, 676);
  context.lineWidth = 2;
  context.strokeRect(42, 42, 428, 636);
  context.save();
  context.beginPath();
  context.rect(48, 48, 416, 624);
  context.clip();
  context.strokeStyle = 'rgba(222,198,139,.22)';
  context.lineWidth = 3;
  for (let x = -720; x < 1232; x += 38) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x + 720, 720);
    context.stroke();
  }
  context.restore();
  context.fillStyle = '#e0ca91';
  context.font = '500 190px Georgia, serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('?', 256, 364);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
