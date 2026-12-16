/**
 * The punch card's content. Edit this array only: add, remove or
 * reword activities. Keep each emoji + label short; they sit inside a
 * small hole on the card.
 */
export interface Activity {
  id: string;
  emoji: string;
  label: string;
}

export const REWARD = "Free pick: one holiday wish, granted";

export const activities: Activity[] = [
  { id: "pasta", emoji: "🍝", label: "Try the new pasta recipe" },
  { id: "ornaments", emoji: "🎄", label: "Put ornaments on the tree" },
  { id: "meal", emoji: "🍲", label: "Special Christmas home-cooked meal" },
  { id: "stairs", emoji: "🎨", label: "Paint the stairs" },
  { id: "movie", emoji: "🍿", label: "Movie night" },
  { id: "dinner", emoji: "🍷", label: "Very nice dinner out" },
];
