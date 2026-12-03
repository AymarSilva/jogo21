export function getScore(player) {
  return player.cards.reduce((total, card) => total + card.value, 0);
}

export function getVisibleScore(player) {
  return player.cards.reduce(
    (total, card) => total + (card.isHidden ? 0 : card.value),
    0,
  );
}

export function getDisplayedScore(player, playerIndex) {
  return playerIndex === 1 ? getVisibleScore(player) : getScore(player);
}
