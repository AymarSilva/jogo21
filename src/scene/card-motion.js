import * as THREE from 'three';
import { app } from '../state.js';
import { CARD_HEIGHT, CARD_SPACING, TABLE_WIDTH } from '../config.js';
import { cardBackTexture } from './textures.js';
import { addCardObject, createCardMesh } from './cards.js';

export function moveCardTo(card, target) {
  app.movingCards = app.movingCards.filter((item) => item.group !== card.mesh);
  app.movingCards.push({
    group: card.mesh, start: card.mesh.position.clone(), target, elapsed: 0,
  });
}

export function updateMovingCards(delta) {
  for (let i = app.movingCards.length - 1; i >= 0; i--) {
    const item = app.movingCards[i];
    item.elapsed += delta;
    const progress = Math.min(item.elapsed / .5, 1);
    const eased = 1 - (1 - progress) ** 3;
    item.group.position.lerpVectors(item.start, item.target, eased);
    item.group.position.y += Math.sin(progress * Math.PI) * .75;
    item.group.rotation.z = Math.sin(progress * Math.PI) * .09;
    if (progress === 1) app.movingCards.splice(i, 1);
  }
}

export function clearCards() {
  app.cardObjects.forEach((group) => {
    app.scene.remove(group);
    group.traverse((object) => {
      if (!object.isMesh) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (material.map && material.map !== cardBackTexture) material.map.dispose();
        material.dispose();
      });
    });
  });
  app.cardObjects.length = 0;
  app.movingCards.length = 0;
}

export function dealInitialCard(player, playerIndex) {
  const card = { value: app.game.deck.pop(), isHidden: true, mesh: null };
  player.cards.push(card);
  if (!app.scene) return;
  const group = createCardMesh(card, playerIndex, 0);
  const target = group.userData.targetPosition.clone();
  group.position.set(0, CARD_HEIGHT + 1.2, 0);
  card.mesh = group;
  addCardObject(group);
  moveCardTo(card, target);
}

export function drawCard(player, playerIndex) {
  const card = { value: app.game.deck.pop(), isHidden: false, mesh: null };
  player.cards.push(card);
  if (!app.scene) return;
  const group = createCardMesh(card, playerIndex, player.cards.length - 1);
  const target = group.userData.targetPosition.clone();
  group.position.set(app.deckGroup.position.x, CARD_HEIGHT + .2, app.deckGroup.position.z);
  card.mesh = group;
  addCardObject(group);
  moveCardTo(card, target);
  repositionCards(player, playerIndex);
}

function repositionCards(player, playerIndex) {
  const count = player.cards.length;
  const spacing = Math.min(CARD_SPACING, (TABLE_WIDTH - 1.75) / (count - 1));
  player.cards.slice(0, -1).forEach((card, index) => {
    const x = (index - (count - 1) / 2) * spacing;
    moveCardTo(card, new THREE.Vector3(x, CARD_HEIGHT, player.rowZ));
  });
}
