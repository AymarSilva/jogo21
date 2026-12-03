import * as THREE from 'three';
import { TABLE_TOP } from '../config.js';

export function addBox(scene, width, height, depth, material, position, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = options.receiveShadow !== false;
  scene.add(mesh);
  return mesh;
}

export function addPoolPocket(scene, x, z, radius = 0.34) {
  const pocket = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 0.92, 0.06, 32),
    new THREE.MeshStandardMaterial({ color: '#0a100c', roughness: 0.94 }),
  );
  pocket.position.set(x, TABLE_TOP + 0.018, z);
  pocket.receiveShadow = true;
  scene.add(pocket);
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.86, 0.035, 8, 32),
    new THREE.MeshStandardMaterial({ color: '#17221a', roughness: 0.8 }),
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.set(x, TABLE_TOP + 0.055, z);
  scene.add(rim);
}
