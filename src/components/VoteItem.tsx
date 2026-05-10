import type { VoteItem } from "../data/items";

export default function VoteItemComponent({
  item,
  onVote
}: {
  item: VoteItem;
  onVote: (id: number) => void;
}) {
  return (
    <li style={{ marginBottom: "1rem" }}>
      <strong>{item.name}</strong> — {item.votes} votes
      <button
        onClick={() => onVote(item.id)}
        style={{ marginLeft: "1rem" }}
      >
        Vote
      </button>
    </li>
  );
}
