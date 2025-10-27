import { Match, LeagueStanding } from '../types';

export const mockMatches: Match[] = [
  {
    id: '1',
    league: 'Premier League',
    homeTeam: 'แมนเชสเตอร์ ซิตี้',
    awayTeam: 'ลิเวอร์พูล',
    homeScore: 2,
    awayScore: 2,
    status: 'live',
    time: '20:00',
    minute: 67
  },
  {
    id: '2',
    league: 'Premier League',
    homeTeam: 'อาร์เซนอล',
    awayTeam: 'เชลซี',
    homeScore: 3,
    awayScore: 1,
    status: 'finished',
    time: '22:30'
  },
  {
    id: '3',
    league: 'La Liga',
    homeTeam: 'บาร์เซโลน่า',
    awayTeam: 'เรอัล มาดริด',
    homeScore: 0,
    awayScore: 15,
    status: 'scheduled',
    time: '03:00'
  },
  {
    id: '4',
    league: 'Premier League',
    homeTeam: 'แมนเชสเตอร์ ยูไนเต็ด',
    awayTeam: 'ท็อตแน่ม',
    homeScore: 1,
    awayScore: 1,
    status: 'live',
    time: '20:00',
    minute: 72
  },
  {
    id: '5',
    league: 'Serie A',
    homeTeam: 'อินเตอร์ มิลาน',
    awayTeam: 'เอซี มิลาน',
    homeScore: 2,
    awayScore: 0,
    status: 'finished',
    time: '01:45'
  }
];

export const mockStandings: LeagueStanding[] = [
  { position: 1, team: 'แมนเชสเตอร์ ซิตี้', played: 10, won: 8, drawn: 1, lost: 1, points: 25, form: ['W', 'W', 'D', 'W', 'W'] },
  { position: 2, team: 'ลิเวอร์พูล', played: 10, won: 7, drawn: 2, lost: 1, points: 23, form: ['W', 'W', 'W', 'D', 'D'] },
  { position: 3, team: 'อาร์เซนอล', played: 10, won: 7, drawn: 1, lost: 2, points: 22, form: ['W', 'L', 'W', 'W', 'W'] },
  { position: 4, team: 'เชลซี', played: 10, won: 6, drawn: 2, lost: 2, points: 20, form: ['W', 'D', 'W', 'W', 'L'] },
  { position: 5, team: 'ท็อตแน่ม', played: 10, won: 5, drawn: 3, lost: 2, points: 18, form: ['D', 'W', 'D', 'W', 'D'] }
];