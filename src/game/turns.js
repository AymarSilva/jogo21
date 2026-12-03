import { app } from '../state.js';
import { CAMERA_RETURN_DELAY, ROBOT_PLAYER_INDEX, ui } from '../config.js';
import { setCameraForPlayer } from '../scene/camera.js';
import { renderGame } from './ui.js';
import { scheduleRobotTurn } from './robot.js';

export function advanceTurn(message, onRobotAction) {
  const previous = app.game.currentPlayerIndex;
  const next = (previous + 1) % app.game.players.length;
  app.game.currentPlayerIndex = next;
  if (next === ROBOT_PLAYER_INDEX) {
    app.game.isCameraReturnPending = false;
    setCameraForPlayer(next);
    scheduleRobotTurn(message, onRobotAction);
    return;
  }
  if (previous === ROBOT_PLAYER_INDEX) {
    scheduleCameraReturn(message);
    return;
  }
  setCameraForPlayer(next);
  ui.message.textContent = `${message} Vez de ${app.game.players[next].name}.`;
  renderGame();
}

function scheduleCameraReturn(message) {
  app.game.isCameraReturnPending = true;
  ui.message.textContent = `${message} A câmera retorna em 3 segundos.`;
  renderGame();
  const round = app.roundCount;
  app.cameraReturnTimeout = window.setTimeout(() => {
    app.cameraReturnTimeout = null;
    if (!app.game || app.game.isOver || round !== app.roundCount) return;
    app.game.isCameraReturnPending = false;
    setCameraForPlayer(0);
    ui.message.textContent = `Vez de ${app.game.players[0].name}.`;
    renderGame();
  }, CAMERA_RETURN_DELAY);
}
