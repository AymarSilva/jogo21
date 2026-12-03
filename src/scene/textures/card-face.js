import * as THREE from 'three';

export function createCardFaceTexture(value) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 720;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 512, 720);
  gradient.addColorStop(0, '#f7f4e9');
  gradient.addColorStop(1, '#e8e2d2');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 720);
  context.strokeStyle = '#d1c8b3';
  context.lineWidth = 5;
  context.strokeRect(14, 14, 484, 692);
  context.strokeStyle = '#31503c';
  context.lineWidth = 2;
  context.strokeRect(28, 28, 456, 664);
  context.fillStyle = '#18251b';
  context.textAlign = 'left';
  context.textBaseline = 'top';
  context.font = '600 74px Georgia, serif';
  context.fillText(String(value), 55, 46);
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = '600 330px Georgia, serif';
  context.fillText(String(value), 256, 363);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
