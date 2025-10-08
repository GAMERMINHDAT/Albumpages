import React from 'react';
import './Sidebar.css';

interface SidebarProps {
  collapsed: boolean;
  toggleCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, toggleCollapse }) => {
  const menuItems = [
    { id: 1, name: 'Discover', icon: '🏠' },
    { id: 2, name: 'Albums', icon: '📀' },
    { id: 3, name: 'Artists', icon: '👤' },
    { id: 4, name: 'Genres', icon: '🎵' },
    { id: 5, name: 'Top Tracks', icon: '🔥' },
    { id: 6, name: 'Downloads', icon: '⬇️' },
    { id: 7, name: 'Favourites', icon: '❤️' },
    { id: 8, name: 'History', icon: '🕒' },
  ];

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <button className="collapse-btn" onClick={toggleCollapse}>
          {collapsed ? '→' : '←'}
        </button>
        {!collapsed && <h2>Miraculous Music</h2>}
      </div>
      <ul className="sidebar-menu">
        {menuItems.map(item => (
          <li key={item.id} className="menu-item">
            <span className="menu-icon">{item.icon}</span>
            {!collapsed && <span className="menu-text">{item.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;