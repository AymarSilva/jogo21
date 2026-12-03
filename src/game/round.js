import { app } from '../state.js';
import { ui } from '../config.js';
import { clearCards, dealInitialCard } from '../scene/card-motion.js';
import { updateDeckStack } from '../scene/deck.js';
import { setCameraForPlayer } from '../scene/camera.js';
import { renderGame } from './ui.js';

export function startRound() {
  clearTimeout(app.robotTurnTimeout);
  clearTimeout(app.cameraReturnTimeout);
  app.robotTurnTimeout = app.cameraReturnTimeout = null;
  app.roundCount++;
  app.game = {
    deck: shuffle(Array.from({ length: 11 }, (_, i) => i + 1)),
    players: ui.players.map((player) => ({
      name: player.name, rowZ: player.rowZ, cardAngle: player.cardAngle,
      cards: [], hasStayed: false, isBust: false,
    })),
    currentPlayerIndex: 0,
    isOver: false,
    consecutivePasses: 0,
    isCameraReturnPending: false,
  };
  clearCards();
  app.game.players.forEach(dealInitialCard);
  updateDeckStack();
  ui.round.textContent = String(app.roundCount).padStart(2, '0');
  ui.message.textContent = 'Jogador 1 começa.';
  setCameraForPlayer(0);
  renderGame();
}

function shuffle(cards) {
  for (let i = cards.length - 1; i > 0; i--) {
    const swap = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[swap]] = [cards[swap], cards[i]];
  }
  return cards;
}
