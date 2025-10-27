import React from 'react';

interface TeamIconProps {
  teamName: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const TeamIcon: React.FC<TeamIconProps> = ({ teamName, size = 'md', className = '' }) => {
  // Team logo mapping with high-quality logo URLs
  const teamLogos: { [key: string]: string } = {
    'แมนเชสเตอร์ ซิตี้': 'https://logos-world.net/wp-content/uploads/2020/06/Manchester-City-Logo.png',
    'ลิเวอร์พูล': 'https://logos-world.net/wp-content/uploads/2020/06/Liverpool-Logo.png',
    'อาร์เซนอล': 'https://1000logos.net/wp-content/uploads/2016/10/Arsenal-Logo.png',
    'เชลซี': 'https://1000logos.net/wp-content/uploads/2016/11/Chelsea-Logo.png',
    'แมนเชสเตอร์ ยูไนเต็ด': 'https://media.designrush.com/inspiration_images/799537/conversions/1_8618ea0d2538-desktop.jpg',
    'ท็อตแน่ม': 'https://1000logos.net/wp-content/uploads/2018/06/Tottenham-Hotspur-Logo.png',
    'บาร์เซโลน่า': 'https://logos-world.net/wp-content/uploads/2020/06/Barcelona-Logo.png',
    'เรอัล มาดริด': 'https://logos-world.net/wp-content/uploads/2020/06/Real-Madrid-Logo.png',
    'อินเตอร์ มิลาน': 'https://logos-world.net/wp-content/uploads/2020/06/Inter-Milan-Logo.png',
    'เอซี มิลาน': 'https://logos-world.net/wp-content/uploads/2020/06/AC-Milan-Logo.png',
    // Additional high-quality logo sources
    'Inter Milan': 'https://logos-world.net/wp-content/uploads/2020/06/Inter-Milan-Logo.png',
    'AC Milan': 'https://logos-world.net/wp-content/uploads/2020/06/AC-Milan-Logo.png',
    'Arsenal': 'https://logos-world.net/wp-content/uploads/2020/06/Arsenal-Logo.png',
    'Chelsea': 'https://logos-world.net/wp-content/uploads/2020/06/Chelsea-Logo.png',
    'Manchester United': 'https://logos-world.net/wp-content/uploads/2020/06/Manchester-United-Logo.png',
    'Tottenham': 'https://logos-world.net/wp-content/uploads/2020/06/Tottenham-Logo.png',
    'Tottenham Hotspur': 'https://logos-world.net/wp-content/uploads/2020/06/Tottenham-Logo.png'
  };

  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  const logoUrl = teamLogos[teamName];

  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={`${teamName} logo`}
        className={`${sizeClasses[size]} object-contain ${className}`}
        onError={(e) => {
          // Fallback to default icon if image fails to load
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent) {
            const getTeamInitials = (teamName: string) => {
              const initialsMap: { [key: string]: string } = {
                'อินเตอร์ มิลาน': 'IM',
                'เอซี มิลาน': 'ACM',
                'อาร์เซนอล': 'AFC',
                'เชลซี': 'CFC',
                'แมนเชสเตอร์ ยูไนเต็ด': 'MU',
                'ท็อตแน่ม': 'TH',
                'แมนเชสเตอร์ ซิตี้': 'MCFC',
                'ลิเวอร์พูล': 'LFC',
                'บาร์เซโลน่า': 'FCB',
                'เรอัล มาดริด': 'RM'
              };
              return initialsMap[teamName] || teamName.charAt(0);
            };
            parent.innerHTML = `<div class="${sizeClasses[size]} bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs">${getTeamInitials(teamName)}</div>`;
          }
        }}
      />
    );
  }

  // Fallback: show team initials or first letter
  const getTeamInitials = (teamName: string) => {
    const initialsMap: { [key: string]: string } = {
      'อินเตอร์ มิลาน': 'IM',
      'เอซี มิลาน': 'ACM',
      'อาร์เซนอล': 'AFC',
      'เชลซี': 'CFC',
      'แมนเชสเตอร์ ยูไนเต็ด': 'MU',
      'ท็อตแน่ม': 'TH',
      'แมนเชสเตอร์ ซิตี้': 'MCFC',
      'ลิเวอร์พูล': 'LFC',
      'บาร์เซโลน่า': 'FCB',
      'เรอัล มาดริด': 'RM'
    };
    
    return initialsMap[teamName] || teamName.charAt(0);
  };

  return (
    <div className={`${sizeClasses[size]} bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs ${className}`}>
      {getTeamInitials(teamName)}
    </div>
  );
};

export default TeamIcon;
