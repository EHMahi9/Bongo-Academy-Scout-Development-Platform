import PlayerCard from "../components/PlayerCard";
import { Player } from "../types/player";

const playersList: Player[] = [
  {
    id: 9001,
    name: "Demo Player A",
    position: "Striker",
    age: 16,
    club: "Fictional Club North",
    nationality: "Fictional",
    preferredFoot: "Left",
  },
  {
    id: 9002,
    name: "Demo Player B",
    position: "Midfielder",
    age: 17,
    club: "Fictional Club South",
    nationality: "Fictional",
    preferredFoot: "Right",
  },
  {
    id: 9003,
    name: "Demo Player C",
    position: "Defender",
    age: 18,
    club: "Fictional Club East",
    nationality: "Fictional",
    preferredFoot: "Both",
  },
  {
    id: 9004,
    name: "Demo Player D",
    position: "Winger",
    age: 19,
    club: "Fictional Club West",
    nationality: "Fictional",
    preferredFoot: "Right",
  },
  {
    id: 9005,
    name: "Demo Player E",
    position: "Goalkeeper",
    age: 20,
    club: "Fictional Club Central",
    nationality: "Fictional",
    preferredFoot: "Left",
  },
  {
    id: 9006,
    name: "Demo Player F",
    position: "Forward",
    age: 21,
    club: "Fictional Club Coastal",
    nationality: "Fictional",
    preferredFoot: "Both",
  },
];

export default function Players() {
  return (
    <>
      <div className="max-w-md mx-auto mt-10 px-4">
        <h1 className="text-3xl font-bold text-center mb-6 text-green-700">
          Players List
        </h1>
        {playersList.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </>
  );
}