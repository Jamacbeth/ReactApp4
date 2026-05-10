import type { VoteItem } from "../data/items";
import VoteItemComponent from "./VoteItem";

export default function VoteList({
  items,
  onVote
}: {
  items: VoteItem[];
  onVote: (id: number) => void;
}) {
  return (
    <ul>
      {items.map(item => (
        <VoteItemComponent key={item.id} item={item} onVote={onVote} />
      ))}
    </ul>
  );
}
