import React from 'react';

export default function TabPanel({ id, tabId, isActive, children }) {
  if (!isActive) return null;

  return (
    <div
      id={id}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      className="tab-panel"
    >
      {children}
    </div>
  );
}