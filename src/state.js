import * as THREE from 'three';

export const app = {
  game: null,
  roundCount: 0,
  robotTurnTimeout: null,
  cameraReturnTimeout: null,
  renderer: null,
  scene: null,
  camera: null,
  tableTarget: null,
  cameraYaw: THREE.MathUtils.degToRad(320),
  targetCameraYaw: THREE.MathUtils.degToRad(320),
  cameraPlayerIndex: 0,
  deckGroup: null,
  cardBodyGeometry: null,
  cardFaceGeometry: null,
  cardObjects: [],
  movingCards: [],
};
