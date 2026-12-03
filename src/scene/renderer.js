import * as THREE from 'three';
import { app } from '../state.js';
import { ui } from '../config.js';
import { createTable } from './table.js';
import { initializeCamera, resizeScene, updateCamera } from './camera.js';
import { updateMovingCards } from './card-motion.js';

export function initializeScene() {
  if (!createRenderer()) return false;
  app.scene = new THREE.Scene();
  app.scene.background = new THREE.Color('#141b15');
  app.scene.fog = new THREE.Fog('#141b15', 21, 42);
  initializeCamera();
  addLights(app.scene);
  createTable(app.scene);
  resizeScene();
  animate();
  return true;
}

function createRenderer() {
  try {
    app.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (error) {
    console.error('Não foi possível iniciar o renderizador 3D.', error);
    ui.sceneError.textContent = 'Não foi possível iniciar a mesa 3D. Verifique se a aceleração de hardware está habilitada no navegador.';
    ui.sceneError.hidden = false;
    return false;
  }
  app.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  app.renderer.outputColorSpace = THREE.SRGBColorSpace;
  app.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  app.renderer.toneMappingExposure = 1.15;
  app.renderer.shadowMap.enabled = true;
  app.renderer.shadowMap.type = THREE.PCFShadowMap;
  ui.scene.append(app.renderer.domElement);
  return true;
}

function addLights(scene) {
  scene.add(new THREE.HemisphereLight('#d4dfca', '#17140f', 2.15));
  const key = new THREE.DirectionalLight('#f0dcb0', 3.25);
  key.position.set(-5, 15, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 });
  key.shadow.bias = -.00015;
  scene.add(key);
  const fill = new THREE.PointLight('#91ad86', 25, 30, 2);
  fill.position.set(4, 8, -5);
  scene.add(fill);
}

function animate() {
  const timer = new THREE.Timer();
  function frame() {
    requestAnimationFrame(frame);
    timer.update();
    const delta = Math.min(timer.getDelta(), .05);
    updateCamera(delta);
    updateMovingCards(delta);
    app.renderer.render(app.scene, app.camera);
  }
  frame();
}
