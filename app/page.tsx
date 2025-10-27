'use client';

import React, { useState } from 'react';
import { Trophy, Users, Star } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Tabs from '../components/Tabs';
import MatchCard from '../components/MatchCard';
import StandingRow from '../components/StandingRow';
import StatCard from '../components/StatCard';
import { mockMatches, mockStandings } from '../lib/data';

export default function FootballScoreDashboard() {
  const [activeTab, setActiveTab] = useState<'matches' | 'standings'>('matches');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard 
            icon={<Trophy className="w-6 h-6" />}
            label="แมตช์วันนี้"
            value="15"
            trend="+3"
          />
          <StatCard 
            icon={<Users className="w-6 h-6" />}
            label="ลีกทั้งหมด"
            value="8"
          />
          <StatCard 
            icon={<Star className="w-6 h-6" />}
            label="แมตช์สด"
            value="3"
          />
        </div>

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {activeTab === 'matches' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-blue-600" />
              Premier League Standings
            </h2>
            
            <div className="grid grid-cols-12 gap-4 items-center py-3 border-b-2 border-gray-300 font-semibold text-gray-600 text-sm">
              <div className="col-span-1 text-center">#</div>
              <div className="col-span-4">ทีม</div>
              <div className="col-span-1 text-center">เล่น</div>
              <div className="col-span-1 text-center">ชนะ</div>
              <div className="col-span-1 text-center">เสมอ</div>
              <div className="col-span-1 text-center">แพ้</div>
              <div className="col-span-2 text-center">ฟอร์ม</div>
              <div className="col-span-1 text-center">คะแนน</div>
            </div>
            
            {mockStandings.map((standing) => (
              <StandingRow key={standing.position} standing={standing} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}