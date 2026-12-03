import { getScore } from './score.js';

export function getRoundResult(players) {
  const [first, second] = players;
  const firstScore = getScore(first);
  const secondScore = getScore(second);
  if (firstScore === secondScore) return `Empate: ${firstScore} pontos.`;
  if (first.isBust && second.isBust) {
    const winner = firstScore < secondScore ? first : second;
    return `${winner.name} vence com a menor pontuação.`;
  }
  if (first.isBust) return `${second.name} venceu; ${first.name} estourou.`;
  if (second.isBust) return `${first.name} venceu; ${second.name} estourou.`;
  const winner = firstScore > secondScore ? first : second;
  return `${winner.name} venceu com ${getScore(winner)} pontos.`;
}
