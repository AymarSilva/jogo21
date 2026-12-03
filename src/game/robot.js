import { app } from '../state.js';
import { ROBOT_PLAYER_INDEX, ROBOT_THINK_DELAY, ui } from '../config.js';
import { getScore, getVisibleScore } from './score.js';
import { renderGame } from './ui.js';

export function chooseRobotAction() {
  const robot = app.game.players[ROBOT_PLAYER_INDEX];
  const opponent = getVisibleScore(app.game.players[0]);
  const score = getScore(robot);
  if (score >= 21 || !app.game.deck.length) return 'stay';
  const safe = app.game.deck.filter((value) => score + value <= 21).length;
  const probability = safe / app.game.deck.length;
  if (score <= opponent) return safe ? 'hit' : 'stay';
  if (score < 15 && probability >= .55) return 'hit';
  if (score < 18 && probability >= .8) return 'hit';
  return 'stay';
}

export function scheduleRobotTurn(message, onAction) {
  ui.message.textContent = `${message} O robô está analisando a mesa.`;
  renderGame();
  const round = app.roundCount;
  app.robotTurnTimeout = window.setTimeout(() => {
    app.robotTurnTimeout = null;
    if (!app.game || app.game.isOver || round !== app.roundCount) return;
    if (app.game.currentPlayerIndex !== ROBOT_PLAYER_INDEX) return;
    onAction(chooseRobotAction());
  }, ROBOT_THINK_DELAY);
}
