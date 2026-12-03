import * as THREE from 'three';
import { app } from '../state.js';
import { CARD_HEIGHT, CARD_SPACING, CARD_THICKNESS, TABLE_WIDTH } from '../config.js';
import { cardBackTexture, createCardFaceTexture } from './textures.js';

function createFace(value, hidden) {
  const face = new THREE.Mesh(app.cardFaceGeometry, new THREE.MeshStandardMaterial({
    map: hidden ? cardBackTexture : createCardFaceTexture(value),
    roughness: .56,
  }));
  face.rotation.x = -Math.PI / 2;
  face.position.y = CARD_THICKNESS / 2 + .002;
  return face;
}

export function createCardMesh(card, playerIndex, cardIndex) {
  const group = new THREE.Group();
  const base = new THREE.Mesh(app.cardBodyGeometry, new THREE.MeshStandardMaterial({
    color: '#f2eee0', roughness: .43,
  }));
  base.castShadow = base.receiveShadow = true;
  group.add(base);
  const face = createFace(card.value, card.isHidden && !app.game.isOver);
  group.add(face);
  group.userData.face = face;
  const player = app.game.players[playerIndex];
  const count = player.cards.length;
  const spacing = count > 1 ? Math.min(CARD_SPACING, (TABLE_WIDTH - 1.75) / (count - 1)) : 0;
  const x = (cardIndex - (count - 1) / 2) * spacing;
  group.rotation.y = player.cardAngle;
  group.userData.targetPosition = new THREE.Vector3(x, CARD_HEIGHT, player.rowZ);
  return group;
}

export function addCardObject(group) {
  app.scene.add(group);
  app.cardObjects.push(group);
}
