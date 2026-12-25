import React from 'react';
import TabIcon from '@mui/icons-material/Tab';
import ViewStreamIcon from '@mui/icons-material/ViewStream';
import ViewSidebarIcon from '@mui/icons-material/ViewSidebar';

export default function Header({ orientation, onChangeOrientation }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-icon">
          <TabIcon />
        </div>
        <div>
          <h1>Tabs Component</h1>
          <p>Accessible, responsive navigation powered by React</p>
        </div>
      </div>

      <div className="layout-toggle" role="group" aria-label="Tab Layout">
        <button
          type="button"
          className={`toggle-btn ${orientation === 'horizontal' ? 'active' : ''}`}
          onClick={() => onChangeOrientation('horizontal')}
        >
          <ViewStreamIcon fontSize="small" />
          Horizontal
        </button>
        <button
          type="button"
          className={`toggle-btn ${orientation === 'vertical' ? 'active' : ''}`}
          onClick={() => onChangeOrientation('vertical')}
        >
          <ViewSidebarIcon fontSize="small" />
          Vertical
        </button>
      </div>
    </header>
  );
}