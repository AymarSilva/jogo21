import { app } from './state.js';
import { ui } from './config.js';
import { initializeScene } from './scene/renderer.js';
import { resizeScene } from './scene/camera.js';
import { handleHit, handleStay } from './game/actions.js';
import { startRound } from './game/round.js';

if (initializeScene()) window.addEventListener('resize', resizeScene);
else ui.message.textContent = 'Mesa 3D indisponível neste navegador.';

ui.hit.addEventListener('click', () => handleHit());
ui.stay.addEventListener('click', () => handleStay());
ui.newRound.addEventListener('click', startRound);
startRound();
