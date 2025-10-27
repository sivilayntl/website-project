import React from 'react';
import { Trophy, Calendar } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="w-10 h-10" />
            <div>
              <h1 className="text-3xl font-bold">Football Live</h1>
              <p className="text-blue-100 text-sm">ผลบอลสดและตารางคะแนน</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
            <Calendar className="w-5 h-5" />
            <span className="font-medium">27 ต.ค. 2025</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
