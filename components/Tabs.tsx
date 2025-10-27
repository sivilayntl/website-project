import React from 'react';

interface TabsProps {
  activeTab: 'matches' | 'standings';
  setActiveTab: (tab: 'matches' | 'standings') => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-2 mb-6">
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab('matches')}
          className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
            activeTab === 'matches'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          ผลการแข่งขัน
        </button>
        <button
          onClick={() => setActiveTab('standings')}
          className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
            activeTab === 'standings'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          ตารางคะแนน
        </button>
      </div>
    </div>
  );
};

export default Tabs;