// utils/deck.js (como antes, pero sin imágenes)
export const suits = [
  { name: "oros", symbol: "🪙" },
  { name: "copas", symbol: "🍷" },
  { name: "espadas", symbol: "⚔️" },
  { name: "bastos", symbol: "🪵" }
];
export const values = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];

export function generateDeck() {
  return suits.flatMap(suit =>
    values.map(value => ({
      id: `${value}-${suit.name}`,
      value,
      suit: suit.name,
      symbol: suit.symbol
    }))
  );
}

export function shuffle(deck) {
  return [...deck]
    .map(card => ({ ...card, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ sort, ...card }) => card);
}
