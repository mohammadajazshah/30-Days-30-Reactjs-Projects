import React, { forwardRef } from 'react';

const Tab = forwardRef(function Tab(
  { id, panelId, label, icon, isActive, onClick, onKeyDown },
  ref
) {
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? 0 : -1}
      className={`tab-button ${isActive ? 'active' : ''}`}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      {icon && <span className="tab-icon">{icon}</span>}
      <span>{label}</span>
    </button>
  );
});

export default Tab;