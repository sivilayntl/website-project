import React from 'react';
import { Clock } from 'lucide-react';
import { Match } from '../types';
import TeamIcon from './TeamIcon';

interface MatchCardProps {
  match: Match;
}

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const getStatusColor = () => {
    switch (match.status) {
      case 'live': return 'bg-red-500';
      case 'finished': return 'bg-gray-500';
      case 'scheduled': return 'bg-blue-500';
    }
  };

  const getStatusText = () => {
    switch (match.status) {
      case 'live': return `${match.minute}'`;
      case 'finished': return 'เต็มเวลา';
      case 'scheduled': return match.time;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-600">{match.league}</span>
        <div className={`${getStatusColor()} text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1`}>
          {match.status === 'live' && <Clock className="w-3 h-3" />}
          {getStatusText()}
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TeamIcon teamName={match.homeTeam} size="md" />
            <span className="text-lg font-semibold text-gray-800">{match.homeTeam}</span>
          </div>
          <span className="text-3xl font-bold text-gray-900">{match.homeScore}</span>
        </div>
        
        <div className="border-t border-gray-200"></div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TeamIcon teamName={match.awayTeam} size="md" />
            <span className="text-lg font-semibold text-gray-800">{match.awayTeam}</span>
          </div>
          <span className="text-3xl font-bold text-gray-900">{match.awayScore}</span>
        </div>
      </div>
    </div>
  );
};

export default MatchCard;