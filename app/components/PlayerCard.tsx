import type { Player } from "../types/player";

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
  return (
    <div className="shadow-sm hover:shadow-md transition-all rounded-xl p-5 mb-4 text-left border border-emerald-100 bg-linear-to-br from-emerald-50/60 via-white to-teal-50/40 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-emerald-950 tracking-tight">
        {player.name}
      </h2>

      <p className="text-sm font-medium text-emerald-700 mt-1">
        Position: {player.position}
      </p>

      <p className="text-sm text-slate-500">
        Age: {player.age}
      </p>

      <p className="text-sm text-slate-500">
        Club: {player.club}
      </p>

      <p className="text-sm text-slate-500">
        Nationality: {player.nationality}
      </p>

      {player.rating !== undefined && (
        <p className="text-sm text-slate-500">
          Rating: {player.rating}
        </p>
      )}

      <p className="text-sm text-slate-500">
        Preferred Foot: {player.preferredFoot}
      </p>
    </div>
  );
}