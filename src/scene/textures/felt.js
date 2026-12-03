import * as THREE from 'three';

export function createFeltTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(512, 512, 70, 512, 512, 720);
  gradient.addColorStop(0, '#28573c');
  gradient.addColorStop(1, '#173b2a');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  let seed = 21;
  for (let i = 0; i < 8500; i++) {
    seed = (seed * 16807) % 2147483647;
    const x = (seed / 2147483647) * canvas.width;
    seed = (seed * 16807) % 2147483647;
    const y = (seed / 2147483647) * canvas.height;
    context.fillStyle = seed % 2 ? 'rgba(4,20,12,.055)' : 'rgba(207,220,187,.045)';
    context.fillRect(x, y, 2, 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1.25);
  return texture;
}
