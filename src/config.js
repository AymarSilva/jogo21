export const TABLE_WIDTH = 13;
export const TABLE_DEPTH = 8.2;
export const TABLE_TOP = 1.15;
export const CARD_WIDTH = 0.94;
export const CARD_DEPTH = 1.32;
export const CARD_THICKNESS = 0.075;
export const CARD_HEIGHT = TABLE_TOP + CARD_THICKNESS / 2 + 0.018;
export const CARD_SPACING = 1.08;
export const ROBOT_PLAYER_INDEX = 1;
export const ROBOT_THINK_DELAY = 750;
export const CAMERA_RETURN_DELAY = 3000;

const element = (selector) => document.querySelector(selector);
export const ui = {
  scene: element('#scene'),
  sceneError: element('#scene-error'),
  hit: element('#hit-button'),
  stay: element('#stay-button'),
  newRound: element('#new-round-button'),
  message: element('#game-message'),
  remaining: element('#cards-remaining'),
  round: element('#round-number'),
  hiddenScore: element('#player-two-hidden-score'),
  players: [
    { name: 'Jogador 1', rowZ: 2.55, cardAngle: 0,
      status: element('#player-one-status'), score: element('#player-one-score') },
    { name: 'Robô', rowZ: -2.55, cardAngle: Math.PI,
      status: element('#player-two-status'), score: element('#player-two-score') },
  ],
};
