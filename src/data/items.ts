export interface VoteItem {
  id: number;
  name: string;
  votes: number;
}

export const items: VoteItem[] = [
  { id: 1, name: "Hockey", votes: 0 },
  { id: 2, name: "MMA", votes: 0 },
  { id: 3, name: "Football", votes: 0 }
];
