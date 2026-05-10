import { useState } from "react";
import { items as initialItems, type VoteItem } from "./data/items";
import VoteList from "./components/VoteList";

export default function App() {
  const [items, setItems] = useState<VoteItem[]>(initialItems);

  const handleVote = (id: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, votes: item.votes + 1 } : item
    ));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Voting App</h1>
      <VoteList items={items} onVote={handleVote} />
    </div>
  );
}
