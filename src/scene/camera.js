import * as THREE from 'three';
import { app } from '../state.js';
import { ui } from '../config.js';

export function setCameraForPlayer(index) {
  if (!ui.players[index] || index === app.cameraPlayerIndex) return;
  app.targetCameraYaw += THREE.MathUtils.degToRad(180);
  app.cameraPlayerIndex = index;
}

export function updateCamera(delta) {
  const small = window.innerWidth < 700;
  const ease = 1 - Math.exp(-delta * 2.8);
  app.cameraYaw += (app.targetCameraYaw - app.cameraYaw) * ease;
  const radius = small ? 8.8 : 8.4;
  const height = small ? 4.5 : 3.8;
  const position = new THREE.Vector3(
    Math.sin(app.cameraYaw) * radius, height, Math.cos(app.cameraYaw) * radius,
  );
  app.camera.position.lerp(position, ease);
  app.camera.lookAt(app.tableTarget);
}

export function resizeScene() {
  if (!app.renderer || !app.camera) return;
  const { clientWidth: width, clientHeight: height } = ui.scene;
  app.renderer.setSize(width, height, false);
  app.camera.aspect = width / height;
  app.camera.fov = width < 700 ? 64 : 52;
  app.camera.updateProjectionMatrix();
}

export function initializeCamera() {
  app.tableTarget = new THREE.Vector3(0, 1.12, 0);
  app.camera = new THREE.PerspectiveCamera(52, 1, .1, 100);
  app.camera.position.set(Math.sin(app.cameraYaw) * 8.4, 3.8, Math.cos(app.cameraYaw) * 8.4);
  app.camera.lookAt(app.tableTarget);
}
