import { app } from '../state.js';
import { ROBOT_PLAYER_INDEX, ui } from '../config.js';
import { getDisplayedScore } from './score.js';
import { getRoundResult } from './result.js';
import { createCardFaceTexture } from '../scene/textures.js';

export function renderGame() {
  if (!app.game) return;
  app.game.players.forEach((player, index) => {
    const status = ui.players[index].status;
    status.classList.toggle('is-active', !app.game.isOver && app.game.currentPlayerIndex === index);
    status.classList.toggle('is-stayed', player.hasStayed);
    status.classList.toggle('is-bust', player.isBust);
    status.querySelector('.turn-indicator').textContent = getStatus(player, index);
    ui.players[index].score.textContent = String(getDisplayedScore(player, index));
  });
  ui.hiddenScore.hidden = !app.game.players[ROBOT_PLAYER_INDEX].cards.some((card) => card.isHidden);
  ui.remaining.textContent = String(app.game.deck.length);
  const player = app.game.players[app.game.currentPlayerIndex];
  const humanTurn = !app.game.isOver && !app.game.isCameraReturnPending
    && app.game.currentPlayerIndex !== ROBOT_PLAYER_INDEX;
  ui.hit.disabled = !humanTurn || !player || player.isBust || !app.game.deck.length;
  ui.stay.disabled = !humanTurn;
}

function getStatus(player, index) {
  if (!app.game.isOver && app.game.currentPlayerIndex === index) {
    if (player.isBust) return 'ESTOUROU';
    if (app.game.isCameraReturnPending) return 'AGUARDE...';
    return index === ROBOT_PLAYER_INDEX ? 'ANALISANDO...' : 'SUA VEZ';
  }
  return player.isBust ? 'ESTOUROU' : player.hasStayed ? 'PASSOU' : '';
}

export function revealCards() {
  app.game.players.forEach((player) => player.cards.forEach((card) => {
    card.isHidden = false;
    if (!card.mesh) return;
    card.mesh.userData.face.material.map = createCardFaceTexture(card.value);
    card.mesh.userData.face.material.needsUpdate = true;
  }));
}

export function finishRound(message) {
  clearTimeout(app.robotTurnTimeout);
  clearTimeout(app.cameraReturnTimeout);
  app.robotTurnTimeout = app.cameraReturnTimeout = null;
  app.game.isOver = true;
  app.game.isCameraReturnPending = false;
  revealCards();
  ui.message.textContent = `${message} ${getRoundResult(app.game.players)}`;
  renderGame();
}
