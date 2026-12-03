import * as THREE from 'three';
import { TABLE_DEPTH, TABLE_TOP, TABLE_WIDTH } from '../config.js';
import { addBox } from './geometry.js';
import { createFeltTexture, createWoodTexture } from './textures.js';
import { initializeDeck } from './deck.js';
import { addTableDetails } from './table-details.js';

export function createTable(scene) {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: '#171c17', roughness: .97 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -.035;
  floor.receiveShadow = true;
  scene.add(floor);
  const woodTexture = createWoodTexture();
  const frame = new THREE.MeshStandardMaterial({ map: woodTexture, roughness: .42, metalness: .05 });
  const cushion = new THREE.MeshStandardMaterial({ color: '#244631', roughness: .78 });
  const felt = new THREE.MeshStandardMaterial({ map: createFeltTexture(), roughness: .94 });
  const trim = new THREE.MeshStandardMaterial({ color: '#b69659', roughness: .45, metalness: .35 });
  const legs = new THREE.MeshStandardMaterial({ map: woodTexture, roughness: .48 });
  addBox(scene, TABLE_WIDTH + .9, .58, TABLE_DEPTH + .9, frame, [0, .78, 0]);
  addBox(scene, TABLE_WIDTH, .08, TABLE_DEPTH, felt, [0, 1.11, 0], { castShadow: false });
  addTableDetails(scene, frame, cushion, trim, legs);
  initializeDeck(scene);
}
