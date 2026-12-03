export type Position =
  | "Forward"
  | "Midfielder"
  | "Defender"
  | "Goalkeeper"
  | "Winger"
  | "Striker";

export type PreferredFoot = "Right" | "Left" | "Both";

export interface Player {
  id: number;
  name: string;
  position: Position;
  age: number;
  club: string;
  nationality: string;
  rating?: number; // Optional property for player rating
  preferredFoot: PreferredFoot; // Optional property for preferred foot
}