import { app } from '../state.js';
import { ROBOT_PLAYER_INDEX } from '../config.js';
import { drawCard } from '../scene/card-motion.js';
import { updateDeckStack } from '../scene/deck.js';
import { getScore } from './score.js';
import { advanceTurn } from './turns.js';
import { finishRound } from './ui.js';

export function handleHit(isRobotAction = false) {
  if (app.game.isOver || app.game.isCameraReturnPending) return;
  const index = app.game.currentPlayerIndex;
  if ((index === ROBOT_PLAYER_INDEX) !== isRobotAction) return;
  const player = app.game.players[index];
  if (!player || player.isBust || !app.game.deck.length) return;
  app.game.consecutivePasses = 0;
  app.game.players.forEach((item) => { item.hasStayed = false; });
  drawCard(player, index);
  updateDeckStack();
  if (getScore(player) > 21) player.isBust = true;
  if (!app.game.deck.length) {
    finishRound('O baralho acabou.');
    return;
  }
  const message = player.isBust
    ? `${player.name} estourou com ${getScore(player)}.`
    : `${player.name} comprou uma carta.`;
  advanceTurn(message, runRobotAction);
}

export function handleStay(isRobotAction = false) {
  if (app.game.isOver || app.game.isCameraReturnPending) return;
  if ((app.game.currentPlayerIndex === ROBOT_PLAYER_INDEX) !== isRobotAction) return;
  const player = app.game.players[app.game.currentPlayerIndex];
  if (!player) return;
  player.hasStayed = true;
  app.game.consecutivePasses++;
  if (app.game.consecutivePasses === 2) {
    finishRound('Ambos passaram em sequência.');
    return;
  }
  advanceTurn(`${player.name} passou.`, runRobotAction);
}

function runRobotAction(action) {
  if (action === 'hit') handleHit(true);
  else handleStay(true);
}
