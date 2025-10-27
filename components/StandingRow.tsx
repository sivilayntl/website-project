import React from 'react';
import { LeagueStanding } from '../types';
import TeamIcon from './TeamIcon';

interface StandingRowProps {
  standing: LeagueStanding;
}

const StandingRow: React.FC<StandingRowProps> = ({ standing }) => {
  const getFormIcon = (result: string) => {
    switch (result) {
      case 'W': return <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">W</div>;
      case 'D': return <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-bold">D</div>;
      case 'L': return <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">L</div>;
    }
  };

  const getPositionColor = () => {
    if (standing.position <= 4) return 'bg-blue-500 text-white';
    if (standing.position === 5) return 'bg-orange-500 text-white';
    return 'bg-gray-200 text-gray-700';
  };

  return (
    <div className="grid grid-cols-12 gap-4 items-center py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="col-span-1 flex justify-center">
        <div className={`w-8 h-8 ${getPositionColor()} rounded-full flex items-center justify-center font-bold text-sm`}>
          {standing.position}
        </div>
      </div>
      <div className="col-span-4 flex items-center gap-3">
        <TeamIcon teamName={standing.team} size="sm" />
        <span className="font-semibold text-gray-800">{standing.team}</span>
      </div>
      <div className="col-span-1 text-center text-gray-600">{standing.played}</div>
      <div className="col-span-1 text-center text-gray-600">{standing.won}</div>
      <div className="col-span-1 text-center text-gray-600">{standing.drawn}</div>
      <div className="col-span-1 text-center text-gray-600">{standing.lost}</div>
      <div className="col-span-2 flex gap-1 justify-center">
        {standing.form.map((result, idx) => (
          <div key={idx}>{getFormIcon(result)}</div>
        ))}
      </div>
      <div className="col-span-1 text-center">
        <span className="font-bold text-lg text-blue-600">{standing.points}</span>
      </div>
    </div>
  );
};

export default StandingRow;