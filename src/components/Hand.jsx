import Card from "./card";

export default function Hand({ cards }) {
  return (
    <div className="flex gap-2 overflow-x-auto p-2">
      {cards.map(c => (
        <Card key={c.id} value={c.value} suit={c.suit} symbol={c.symbol} />
      ))}
    </div>
  );
}
