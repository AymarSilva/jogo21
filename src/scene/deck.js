import * as THREE from 'three';
import { app } from '../state.js';
import { CARD_DEPTH, CARD_THICKNESS, CARD_WIDTH, TABLE_TOP } from '../config.js';
import { cardBackTexture } from './textures.js';

export function initializeDeck(scene) {
  app.cardBodyGeometry = new THREE.BoxGeometry(CARD_WIDTH, CARD_THICKNESS, CARD_DEPTH);
  app.cardFaceGeometry = new THREE.PlaneGeometry(CARD_WIDTH - .085, CARD_DEPTH - .085);
  app.deckGroup = new THREE.Group();
  app.deckGroup.position.set(-1.6, TABLE_TOP, 0);
  scene.add(app.deckGroup);
}

export function updateDeckStack() {
  const deck = app.deckGroup;
  if (!deck || !app.game) return;
  deck.children.forEach((child) => {
    child.geometry !== app.cardFaceGeometry && child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => material.dispose());
  });
  deck.clear();
  if (!app.game.deck.length) return;
  const height = Math.max(.025, app.game.deck.length * .012);
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(CARD_WIDTH, height, CARD_DEPTH),
    new THREE.MeshStandardMaterial({ color: '#e4dfcf', roughness: .65 }),
  );
  body.position.y = height / 2;
  body.castShadow = body.receiveShadow = true;
  deck.add(body);
  const top = new THREE.Mesh(
    app.cardFaceGeometry,
    new THREE.MeshStandardMaterial({ map: cardBackTexture, roughness: .66 }),
  );
  top.rotation.x = -Math.PI / 2;
  top.position.y = height + .002;
  deck.add(top);
}
